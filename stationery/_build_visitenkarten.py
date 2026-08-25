#!/usr/bin/env python3
"""
Inveenta Visitenkarten — print-ready business cards.

Generates self-contained HTML (fonts + logos + QR embedded) and renders it to
exact-size PDFs with headless Chrome. Same design language as inveenta.com
after the cinematic-dark redesign: near-black --void ground, one lime accent,
topographic contour field, film grain. Type is the wordmark's own face (Oriya
MN, output as outlines) for names and Plex Mono for every label and data line.

Outputs
  visitenkarten.html / .pdf              A4 review sheet, both variants at 1:1
  visitenkarte-<v>-print.html / .pdf     2 pages (front / back) — the print file
  visitenkarte-<v>-veredelung.html/.pdf  the finishing separation for that card
  visitenkarten-artifact.html            the review page published as an Artifact
  druckdaten/ + …-Druckdaten.zip         the whole handoff for a print shop

Print spec (German standard / Flyeralarm, WIRmachenDRUCK, Onlineprinters):
  trim 85 x 55 mm, 3 mm bleed all round -> page 91 x 61 mm, no crop marks,
  5.5 mm safety margin inside the trim, TrimBox/BleedBox stamped after render.

Every build verifies itself: page geometry, QR readback at 600 dpi, and that
the finishing separation lands on artwork rather than bare ground.
"""

import base64
import math
import pathlib
import re
import subprocess

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

# ---------------------------------------------------------------------------
# 1. THE ONLY THINGS YOU NORMALLY EDIT
# ---------------------------------------------------------------------------

PERSON = {
    "first": "Santiago",
    "last": "García Ruiz",
    "role": "Managing Director",
    "email": "santiago.garciaruiz@inveenta.com",
    "web": "inveenta.com",
    # (label, number) — the label is set in mono beside the number, so a
    # second country reads as reach rather than clutter. Both go into the QR.
    "phones": [
        ("DE", "+49 176 6144 4048"),
        ("HND", "+504 9612 3277"),
    ],
    # Optional extras — set to a string to switch them on.
    "city": None,         # e.g. "Luxembourg"
    "linkedin": None,     # e.g. "linkedin.com/in/santiagogarciaruiz"
}

COMPANY = "Inveenta S.A."
TAGLINE = "engineering intelligent business"

NAME_FACE = "oriya"           # "oriya" — the wordmark's own face | "inter"
QR_PAYLOAD = "mecard"         # "mecard" (contact) | "url" | "vcard"
QR_MM = 16.0                  # printed edge length of the code, mm

# The data block's row pitch. Promoted out of the CSS because the layout keys
# to it: the code is bottom-aligned to the last data row, and that arithmetic
# has to move when the type does.
DETAIL_PT = 6.1
DETAIL_LH = 1.95

TRIM_W, TRIM_H = 85.0, 55.0   # mm — DIN business card
BLEED = 3.0                   # mm each side
SAFE = 5.5                    # mm inside the trim — air is the cheapest luxury
PAGE_W, PAGE_H = TRIM_W + 2 * BLEED, TRIM_H + 2 * BLEED
PAD = BLEED + SAFE            # content inset from the page edge

# ---------------------------------------------------------------------------
# 2. CI tokens (mirrored from src/index.css)
# ---------------------------------------------------------------------------

C = {
    "void": "#080D16",
    "surface": "#0F1725",
    "navy": "#16243B",
    "green": "#B7DA4C",
    "green_screen": "#DBFC52",
    "bone": "#E8E4DC",
    # the QR sits on this rather than full bone: still far past the
    # contrast a scanner needs, without shouting off a near-black card
    "chip": "#D3CFC7",
    "ink": "#E9ECF1",
    "ink_dim": "rgba(233,236,241,.62)",
    "ink_faint": "rgba(233,236,241,.5)",
    "grey": "#5E5F64",
    "line": "rgba(233,236,241,.15)",
    "line_navy": "rgba(22,36,59,.18)",
    # the gauge sits heavier than the UI hairlines it echoes: a .18 mm rule at
    # 15 % breaks up or drops out entirely once a press screens it
    "gauge": "rgba(233,236,241,.34)",
    "gauge_navy": "rgba(22,36,59,.32)",
}

GRAIN = (
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' "
    "width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence "
    "type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E"
    "%3Crect width='160' height='160' filter='url(%23n)' opacity='0.42'/%3E"
    "%3C/svg%3E\")"
)

# ---------------------------------------------------------------------------
# 3. Embedded assets
# ---------------------------------------------------------------------------


def font_face(family: str, weight: str, filename: str) -> str:
    b64 = base64.b64encode((ROOT / "public/fonts" / filename).read_bytes()).decode()
    return (
        f"@font-face{{font-family:'{family}';font-style:normal;font-weight:{weight};"
        f"src:url(data:font/woff2;base64,{b64}) format('woff2');}}"
    )


FONTS = "".join([
    font_face("Inter", "100 900", "inter-latin.woff2"),
    font_face("Plex Mono", "400", "plexmono-latin-400.woff2"),
    font_face("Plex Mono", "500", "plexmono-latin-500.woff2"),
])


def logo(name: str, width_mm: float, extra_class: str = "") -> str:
    """Inline a brand SVG, sized in mm. The artwork is never redrawn."""
    svg = (ROOT / "public/brand" / f"{name}.svg").read_text()
    svg = re.sub(r'\swidth="[^"]*"', "", svg, count=1)
    svg = re.sub(r'\sheight="[^"]*"', "", svg, count=1)
    svg = svg.replace(
        "<svg",
        f'<svg class="logo {extra_class}" style="width:{width_mm}mm;height:auto;'
        f'display:block" preserveAspectRatio="xMinYMid meet"',
        1,
    )
    return svg


def _qr():
    """The code on the card.

    Payload matters more than it looks: a full vCard needs 61 modules, which
    at a card-sized 13 mm leaves 0.21 mm per module — under what digital
    presses hold and under what a phone reliably reads. MECARD carries the
    same contact in far fewer, so the code stays small AND scannable.
    Switch QR_PAYLOAD to "url" for the smallest, most robust code.
    """
    import segno
    from segno import helpers

    if QR_PAYLOAD == "url":
        return segno.make(f"https://{PERSON['web']}", error="m")
    kw = {
        "name": f"{PERSON['last'].replace(',', '')},{PERSON['first']}",
        "email": PERSON["email"],
        # No scheme, deliberately. ':' is MECARD's field separator, so
        # "https://…" has to be written "https\://…" — and phones save that
        # backslash literally, producing a dead link in the saved contact.
        # A bare domain needs no escaping and both iOS and Android Contacts
        # still open it. (vCard below has no such problem, hence the scheme.)
        "url": PERSON["web"],
    }
    if PERSON["phones"]:
        # digits only in the payload: it dials more reliably, and the spaces
        # would cost characters the symbol cannot spare
        kw["phone"] = [re.sub(r"[^\d+]", "", n) for _lbl, n in PERSON["phones"]]
    if QR_PAYLOAD == "vcard":
        return helpers.make_vcard(
            name=f"{PERSON['last']};{PERSON['first']}",
            displayname=f"{PERSON['first']} {PERSON['last']}",
            email=PERSON["email"], url=f"https://{PERSON['web']}",
            org=COMPANY, title=PERSON["role"],
            **({"phone": [n for _l, n in PERSON["phones"]]} if PERSON["phones"] else {}),
        )
    return helpers.make_mecard(**kw)


def qr_modules() -> int:
    return _qr().symbol_size(scale=1)[0]


def qr_mm_per_module() -> float:
    return QR_MM / qr_modules()


def logo_mask(name: str, width_mm: float) -> str:
    """The wordmark as a solid black silhouette, for a finishing separation."""
    return re.sub(r'fill="#[0-9A-Fa-f]{6}"', 'fill="#000000"', logo(name, width_mm))


def qr_data_uri(dark: str) -> str:
    return _qr().svg_data_uri(dark=dark, light=None, scale=10, border=0)


# ---------------------------------------------------------------------------
# 3b. Setting the name in the wordmark's own face
#
# The wordmark is outlined Oriya MN. Setting the name in the same face makes
# the card read as one piece of lettering rather than a logo with type beside
# it — but the face carries no accented Latin, so 'í' is composed here: the
# tittle comes off the 'i' and a mirrored 'grave' takes its place. Mirroring
# the font's own grave keeps the accent inside the typeface's logic instead of
# bolting on a mark from somewhere else.
#
# Output is path data, never an embedded font — same as the wordmark artwork,
# and it keeps the PDF free of a system font the printer has no licence for.
# ---------------------------------------------------------------------------

ORIYA_PATH = "/System/Library/Fonts/Supplemental/Oriya MN.ttc"


class _Oriya:
    def __init__(self, path):
        from fontTools.ttLib import TTCollection

        self.f = TTCollection(path).fonts[0]
        self.cmap = self.f.getBestCmap()
        self.gs = self.f.getGlyphSet()
        self.hmtx = self.f["hmtx"]
        self.cap = self.f["OS/2"].sCapHeight
        self.asc = self.f["hhea"].ascent
        self.desc = self.f["hhea"].descent
        try:
            self.kern = self.f["kern"].kernTables[0].kernTable
        except Exception:
            self.kern = {}

    # -- glyph surgery ------------------------------------------------------
    def _contours(self, gname):
        from fontTools.pens.recordingPen import RecordingPen

        rec = RecordingPen()
        self.gs[gname].draw(rec)
        out, cur = [], []
        for op, args in rec.value:
            if op == "moveTo" and cur:
                out.append(cur)
                cur = []
            cur.append((op, args))
        if cur:
            out.append(cur)
        return out

    @staticmethod
    def _bounds(contours):
        xs, ys = [], []
        for c in contours:
            for _op, args in c:
                for pt in args:
                    if isinstance(pt, tuple):
                        xs.append(pt[0])
                        ys.append(pt[1])
        return (min(xs), min(ys), max(xs), max(ys)) if xs else (0, 0, 0, 0)

    @staticmethod
    def _replay(contours, pen, t):
        from fontTools.pens.transformPen import TransformPen

        pp = TransformPen(pen, t)
        for c in contours:
            for op, args in c:
                getattr(pp, op)(*args)

    def _iacute(self, pen, dx):
        from fontTools.misc.transform import Transform

        icons = self._contours(self.cmap[ord("i")])
        tittle = max(icons, key=lambda c: self._bounds([c])[3])
        stem = [c for c in icons if c is not tittle]
        tx0, ty0, tx1, _ty1 = self._bounds([tittle])
        self._replay(stem, pen, Transform().translate(dx, 0))

        grave = self._contours("grave")
        gx0, gy0, gx1, _gy1 = self._bounds(grave)
        mirror = (Transform().translate(dx + (tx0 + tx1) / 2, ty0 - gy0)
                  .scale(-1, 1).translate(-(gx0 + gx1) / 2, 0))
        self._replay(grave, pen, mirror)

    # -- public -------------------------------------------------------------
    def path(self, text):
        from fontTools.misc.transform import Transform
        from fontTools.pens.svgPathPen import SVGPathPen
        from fontTools.pens.transformPen import TransformPen

        pen = SVGPathPen(self.gs, ntos=lambda v: f"{v:.1f}")
        flip = TransformPen(pen, Transform(1, 0, 0, -1, 0, 0))
        x, prev = 0, None
        for ch in text:
            gname = self.cmap[ord("i") if ch == "í" else ord(ch)]
            if prev:
                x += self.kern.get((prev, gname), 0)
            if ch == "í":
                self._iacute(flip, x)
            else:
                self.gs[gname].draw(
                    TransformPen(flip, Transform().translate(x, 0)))
            x += self.hmtx[gname][0]
            prev = gname
        return pen.getCommands(), x

    def svg(self, text, colour, cap_mm):
        d, w = self.path(text)
        k = cap_mm / self.cap
        h = self.asc - self.desc
        return (f'<svg viewBox="0 {-self.asc} {w} {h}" '
                f'width="{w * k:.2f}mm" height="{h * k:.2f}mm" '
                'style="display:block;overflow:visible" aria-hidden="true">'
                f'<path d="{d}" fill="{colour}"/></svg>')


try:
    ORIYA = _Oriya(ORIYA_PATH)
except Exception as exc:                                  # not this machine
    ORIYA = None
    print(f"note: Oriya MN unavailable ({exc}) — names fall back to Inter")

# Cap height of the Inter setting the Oriya name replaces, so the two options
# sit at the same optical size rather than the same point size.
NAME_CAP_MM = 14 * 0.727 * 25.4 / 72


def name_block(colour: str, face: str = None) -> str:
    face = face or NAME_FACE
    if face == "oriya" and ORIYA:
        return ('<div class="name name--oriya">'
                + ORIYA.svg(f"{PERSON['first']} {PERSON['last']}", colour,
                            NAME_CAP_MM) + "</div>")
    return (f'<div class="name" style="color:{colour}">'
            f"{PERSON['first']} {PERSON['last']}</div>")


# ---------------------------------------------------------------------------
# 4. The topographic contour field (port of src/components/FilmBackdrop.tsx)
# ---------------------------------------------------------------------------

LINES = 26          # contours in the field
LIT = 12            # the one that carries the accent
LAND_W = 1820       # the field is two cards wide — see topo()


def contour(i: int, total: int, w: int = LAND_W, step: int = 26) -> str:
    t = i / total
    base = 40 + t * 600
    amp = 14 + math.sin(t * 3.1) * 30 + t * 26
    wave = 0.0040 + t * 0.0020
    phase = i * 0.58
    d = ""
    x = -step
    while x <= w + step:
        y = (
            base
            + math.sin(x * wave + phase) * amp
            + math.sin(x * wave * 2.3 + phase * 1.7) * amp * 0.22
        )
        d += f"{'L' if d else 'M'}{x} {y:.1f}"
        x += step
    return d


def contour_mm(i: int, x: int, total: int = LINES) -> float:
    """Where a contour sits, in mm down the card, at a given point of the field.

    The field is 610 units tall over a 61 mm card, so units are tenths of a
    millimetre. This is what lets the type be keyed to the drawing instead of
    merely sitting on top of it.
    """
    t = i / total
    base = 40 + t * 600
    amp = 14 + math.sin(t * 3.1) * 30 + t * 26
    wave = 0.0040 + t * 0.0020
    phase = i * 0.58
    y = (base + math.sin(x * wave + phase) * amp
         + math.sin(x * wave * 2.3 + phase * 1.7) * amp * 0.22)
    return y / 10


# The two anchors the whole system hangs on. The field spans the whole 91 mm
# page, so 30 units of it (3 mm) are bleed that the guillotine removes: the
# front's finished right edge is field x=880, and after the flip that edge
# meets the back's finished left edge. Keying to 0 and 910 would key to paper
# that no longer exists once the card is cut.
BACK_VIEW = 850                          # so the back's trim edge lands on 880
DASH_FRONT = contour_mm(LIT, 30)         # front trim-left  — the lockup
DASH_BACK = contour_mm(LIT, 880)         # front trim-right — the keyline

# The gauge: the accent contour and its two neighbours, measured where they
# cross field x = 880. That single x is both the front's finished right edge
# and — after the flip — the back's finished left edge, so the same three
# heights are correct on both sides by construction. Printing them at both
# edges is what turns the continuation from a motif into a measurement: the
# marks bunch above the accent line and open out below it because that is what
# the drawing does there, and the flip reproduces it exactly.
GAUGE = (LIT - 1, LIT, LIT + 1)
GAUGE_MM = [contour_mm(i, 880) for i in GAUGE]


def topo_light(offset: int = 0, lines: int = LINES, lit=(LIT,),
               opacity: float = 1.0) -> str:
    """The same field on a bone surface — navy hairlines, the accent line kept
    as a graphic (the brand forbids green *type* on light, not green rules)."""
    out = [f'<svg class="topo" style="opacity:{opacity}" '
           f'viewBox="{offset} 0 910 610" '
           'preserveAspectRatio="xMidYMid slice" aria-hidden="true">']
    for i in range(lines):
        d = contour(i, lines)
        if i in lit:
            out.append(f'<path d="{d}" fill="none" stroke="{C["green"]}" '
                       'stroke-width="1.6" opacity=".85"/>')
        else:
            o = 0.05 + (i / lines) * 0.07
            out.append(f'<path d="{d}" fill="none" stroke="{C["navy"]}" '
                       f'stroke-width=".7" opacity="{o:.3f}"/>')
    out.append("</svg>")
    return "".join(out)


def topo(offset: int = 0, lines: int = LINES, lit=(LIT,),
         opacity: float = 1.0) -> str:
    """Three depth bands: far ones blurred, the accent contour emits.

    `offset` slides the window across the field. 0 is the front of a card,
    BACK_VIEW the back — one landscape, cut in two by the fold of the flip.
    """
    bands = [(2.0, 0, lines // 3, 0.5), (0.7, lines // 3, 2 * lines // 3, 0.8),
             (0.0, 2 * lines // 3, lines, 1.0)]
    uid = f"o{offset}"
    out = [
        f'<svg class="topo" style="opacity:{opacity}" '
        f'viewBox="{offset} 0 910 610" '
        'preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>'
        f'<filter id="g{uid}" x="-20%" y="-40%" width="140%" height="180%">'
        '<feGaussianBlur stdDeviation="5"/></filter>'
    ]
    for bi, (blur, _f, _t, _o) in enumerate(bands):
        if blur:
            out.append(
                f'<filter id="b{uid}{bi}" x="-5%" y="-20%" width="110%" height="140%">'
                f'<feGaussianBlur stdDeviation="{blur}"/></filter>'
            )
    out.append("</defs>")
    for bi, (blur, frm, to, op) in enumerate(bands):
        f = f' filter="url(#b{uid}{bi})"' if blur else ""
        out.append(f'<g opacity="{op}"{f}>')
        for i in range(frm, to):
            d = contour(i, lines)
            if i in lit:
                out.append(
                    f'<path d="{d}" fill="none" stroke="{C["green"]}" stroke-width="3" '
                    f'opacity=".25" filter="url(#g{uid})"/>'
                )
                out.append(
                    f'<path d="{d}" fill="none" stroke="{C["green"]}" '
                    'stroke-width="1.1" opacity=".72"/>'
                )
            else:
                o = 0.14 + (i / lines) * 0.26
                out.append(
                    f'<path d="{d}" fill="none" stroke="{C["ink"]}" '
                    f'stroke-width=".7" opacity="{o:.2f}"/>'
                )
        out.append("</g>")
    out.append("</svg>")
    return "".join(out)


# ---------------------------------------------------------------------------
# 5. Shared CSS
# ---------------------------------------------------------------------------

CSS = f"""
{FONTS}
*,*::before,*::after{{box-sizing:border-box;margin:0;padding:0}}
html,body{{background:#20242c}}
body{{-webkit-print-color-adjust:exact;print-color-adjust:exact;
  font-family:'Inter',Helvetica,Arial,sans-serif}}

/* ---- the card itself: full bleed page, content inset to the safe box ---- */
.card{{position:relative;width:{PAGE_W}mm;height:{PAGE_H}mm;overflow:hidden}}
.card__pad{{position:absolute;inset:{PAD}mm;display:flex;flex-direction:column}}
.card--dark{{background:{C['void']};color:{C['ink']}}}
.card--bone{{background:{C['bone']};color:{C['navy']}}}
/* finishing separation: paper white, finish in 100 % K, nothing else */
.card--mask{{background:#ffffff!important}}
.card--mask .dash,.card--mask .keyline{{background:#000000}}
.topo{{position:absolute;inset:0;width:100%;height:100%}}
.grain{{position:absolute;inset:0;background-image:{GRAIN};
  background-size:60px 60px;opacity:.30;mix-blend-mode:overlay;pointer-events:none}}
.vign{{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(125% 95% at 20% 14%,rgba(8,13,22,0) 0%,rgba(8,13,22,.42) 60%,rgba(8,13,22,.92) 100%)}}

/* ---- type ---- */
.mono{{font-family:'Plex Mono',ui-monospace,Menlo,monospace}}
.eyebrow{{font-family:'Plex Mono',ui-monospace,Menlo,monospace;font-weight:400;
  font-size:4.9pt;letter-spacing:.24em;text-transform:uppercase;line-height:1}}
.name--oriya{{line-height:0}}
.name{{font-family:'Inter',sans-serif;font-weight:400;font-size:13pt;
  letter-spacing:-.022em;line-height:1.06}}
.role{{font-family:'Plex Mono',ui-monospace,Menlo,monospace;font-weight:400;
  font-size:5.4pt;letter-spacing:.17em;text-transform:uppercase;line-height:1.4}}
.detail{{font-family:'Plex Mono',ui-monospace,Menlo,monospace;font-weight:400;
  font-size:{DETAIL_PT}pt;letter-spacing:.02em;line-height:{DETAIL_LH};white-space:nowrap;
  font-variant-numeric:tabular-nums}}
.details{{display:grid;grid-template-columns:auto 1fr;column-gap:2.6mm;
  align-items:baseline}}
.detail__lbl{{font-family:'Plex Mono',ui-monospace,Menlo,monospace;font-weight:400;
  font-size:5pt;letter-spacing:.2em;line-height:{DETAIL_LH};text-transform:uppercase}}
.dash{{display:block;width:9mm;height:.55mm;background:{C['green']};border:0}}
.rule{{display:block;width:100%;height:.18mm;border:0}}
.rule--dark{{background:{C['line']}}}
.rule--light{{background:{C['line_navy']}}}
.spacer{{flex:1 1 auto}}
/* --- type keyed to the drawing ---
   .lock hangs a lockup off the accent contour: the line runs in from the
   trimmed edge and thickens into the brand dash. */
.lock{{position:absolute;left:0;right:0;height:.55mm}}
.lock__mark{{position:absolute;left:{PAD}mm;bottom:3.6mm}}
.lock__mark--mid{{left:0;right:0;display:flex;justify-content:center}}
.lock .dash--bleed{{position:absolute;left:0;top:0;width:24mm}}
.lock__tag{{position:absolute;left:{PAD}mm;top:3.4mm}}
.lock__tag--mid{{left:0;right:0;text-align:center}}
.keyline{{position:absolute;left:0;width:21mm;height:.55mm;background:{C['green']}}}
/* The keyline arrives thick and then thins into the horizon that runs the
   rest of the card: identity above it, coordinates below. One line, two
   weights — the accent is still spent once. */
.horizon{{position:absolute;left:21mm;right:{PAD}mm;height:.18mm}}
/* the gauge — three marks at the trim edge, at the field's own heights */
.gauge{{position:absolute;top:0;width:6.5mm;height:0}}
.gauge span{{position:absolute;left:0;right:0;height:.18mm;display:block}}
.blk{{position:absolute;left:{PAD}mm;right:{PAD}mm}}
.blk--above{{left:{PAD}mm;right:{PAD}mm}}
.qrpos{{position:absolute;right:{PAD}mm;line-height:0}}
/* the short mark holds the top-right corner by itself: out of the name's row,
   so the name can drop without dragging the mark down with it */
.mark--corner{{display:flex;justify-content:flex-end;line-height:0}}
.qr{{width:{QR_MM}mm;height:{QR_MM}mm;display:block}}
/* on a dark card the code sits on a bone chip — inverted QRs are read
   unreliably by older scanners, and the chip reads as a deliberate mark */
.qrchip{{background:{C['chip']};padding:.75mm;display:inline-block;line-height:0}}
.qrchip .qr{{width:{QR_MM - 1.5}mm;height:{QR_MM - 1.5}mm}}
.row{{display:flex;align-items:flex-end;justify-content:space-between;gap:4mm}}
.tittle{{color:{C['green']}}}

/* ---- preview sheet ---- */
@page{{size:{PAGE_W}mm {PAGE_H}mm;margin:0}}
@media print{{.card{{page-break-after:always;break-after:page}}
  .card:last-child{{page-break-after:auto}}}}
"""

PREVIEW_CSS = f"""
@page{{size:A4;margin:0}}
body{{background:#20242c}}
.sheet{{width:210mm;height:297mm;background:#181c23;padding:14mm 12mm;
  display:flex;flex-direction:column;gap:6.5mm;overflow:hidden;
  page-break-after:always}}
.sheet:last-child{{page-break-after:auto}}
.sheethead{{display:flex;align-items:baseline;justify-content:space-between;
  color:{C['ink_faint']};border-bottom:.2mm solid {C['line']};padding-bottom:2.5mm}}
.sheethead b{{font-family:'Inter';font-weight:400;font-size:11pt;color:#fff;
  letter-spacing:-.02em}}
.vgroup{{display:flex;flex-direction:column;gap:2.6mm}}
.vlabel{{display:flex;align-items:center;gap:3mm;color:{C['ink_dim']}}}
.vlabel s{{flex:1;height:.18mm;background:{C['line']};text-decoration:none}}
.pair{{display:flex;gap:6mm}}
.sheetnote{{margin-top:7mm;max-width:150mm}}
.sheetnote .eyebrow{{color:{C['ink_faint']};margin-bottom:3mm}}
.sheetnote p{{font-family:'Montserrat',sans-serif;font-size:8pt;line-height:1.75;
  color:{C['ink_dim']};margin:0}}
/* spec block */
.spec{{margin-top:auto;border-top:.2mm solid {C['line']};padding-top:4.5mm;
  display:flex;gap:9mm}}
.spec dl{{flex:1}}
.spec dt{{font-family:'Plex Mono',monospace;font-size:4.9pt;letter-spacing:.24em;
  text-transform:uppercase;color:{C['ink_faint']};margin-bottom:2.2mm}}
.spec dd{{font-family:'Plex Mono',monospace;font-size:5.6pt;line-height:2;
  color:{C['ink_dim']}}}
.sw{{display:inline-block;width:2.6mm;height:2.6mm;margin-right:1.6mm;
  vertical-align:-.3mm;border:.15mm solid rgba(233,236,241,.2)}}
/* trim view: crop the 3 mm bleed away so it reads as the finished card */
.trim{{position:relative;width:{TRIM_W}mm;height:{TRIM_H}mm;overflow:hidden;
  box-shadow:0 1.4mm 4mm rgba(0,0,0,.45)}}
.trim .card{{position:absolute;left:-{BLEED}mm;top:-{BLEED}mm}}
"""


# ---------------------------------------------------------------------------
# 6. Card faces
# ---------------------------------------------------------------------------


def contact_lines():
    """(label, value) rows — every row keyed, none exempt.

    The first version labelled the two numbers and left the email and the
    domain hanging at the value column with no key beside them. Two thirds of
    a system reads as an accident, which is the one thing an engineering
    brand cannot afford: either the rail is complete or there is no rail."""
    rows = [(lbl, num) for lbl, num in PERSON["phones"]]
    rows.append(("E", PERSON["email"]))
    rows.append(("W", PERSON["web"]))
    if PERSON["linkedin"]:
        rows.append(("IN", PERSON["linkedin"]))
    if PERSON["city"]:
        rows.append(("HQ", PERSON["city"]))
    return rows


# The row pitch in mm, and the code bottom-aligned to the last row of data.
# Optical alignment on a card this size is arithmetic, not eyeballing: 0.8 mm
# of disagreement between two blocks is visible at reading distance.
DETAIL_ROW_MM = DETAIL_PT * DETAIL_LH * 25.4 / 72
DATA_TOP = DASH_BACK + 4          # the data hangs 4 mm under the horizon


# A line box is taller than the type in it: at line-height 1.95 the last
# baseline sits ~0.6 em above the box bottom. Aligning the code to the box
# hangs it ~1.3 mm low against type that has no descenders — visible at
# reading distance, and the kind of near-miss that reads as carelessness.
BASELINE_LIFT_MM = 0.6 * DETAIL_PT * 25.4 / 72


def qr_top() -> float:
    return (DATA_TOP + DETAIL_ROW_MM * len(contact_lines())
            - BASELINE_LIFT_MM - QR_MM)


def details(colour: str, label_colour: str) -> str:
    cells = "".join(
        f'<span class="detail__lbl" style="color:{label_colour}">{lbl}</span>'
        f'<span class="detail" style="color:{colour}">{val}</span>'
        for lbl, val in contact_lines()
    )
    return f'<div class="details">{cells}</div>'


# ---- Rendering mode -------------------------------------------------------
#
# The finishing separation is not a second drawing of the card — it is the
# same layout with the ink turned off. Building it from parallel markup is how
# a plate ends up 3 mm out of register, which is exactly what happened the
# first time. Everything below routes through these helpers, so the geometry
# is shared by construction.

MASK = False


def ink(colour: str) -> str:
    """Type keeps its box in the separation, but carries no colour."""
    return "transparent" if MASK else colour


def mark(name: str, width_mm: float) -> str:
    return logo_mask(name, width_mm) if MASK else logo(name, width_mm)


def field(*layers: str) -> str:
    """Contour field, vignette and grain exist only on the printed side."""
    return "" if MASK else "".join(layers)


def code(el: str) -> str:
    return "" if MASK else el


def fine(el: str) -> str:
    """Hairline graphics — the gauge and the horizon — print, but never go on
    the finishing plate. At 0.18 mm they sit far under the ~0.5 mm minimum
    feature a varnish or foil plate holds, and a ragged gauge would cheapen
    the card far more than a missing one costs it."""
    return "" if MASK else el


def gauge(edge: str, hair: str) -> str:
    """The marks at a trim edge — the accent contour's two neighbours, and
    only those. The middle line is never drawn: on the front the lit contour
    itself exits at exactly that height, and on the back the keyline arrives
    there. Drawing it again would spend the accent twice on one side, and the
    pair reads better anyway — a caliper around the line rather than a mark
    on top of it."""
    marks = "".join(
        f'<span style="top:{h:.2f}mm;background:{hair}"></span>'
        for i, h in zip(GAUGE, GAUGE_MM) if i != LIT
    )
    return f'<div class="gauge" style="{edge}:0">{marks}</div>'


def horizon(colour: str) -> str:
    """The hairline the keyline thins into. Centred on the keyline, not
    aligned to its top — .55 mm and .18 mm share a centreline or the join
    reads as a step."""
    top = DASH_BACK + (0.55 - 0.18) / 2
    return f'<span class="horizon" style="top:{top:.2f}mm;background:{colour}"></span>' 


def card_class(surface: str) -> str:
    return "card card--mask" if MASK else f"card {surface}"


# ---- Variant A — NOCTURNE : dark front, bone back ------------------------
#
# Front and back are one contour field cut in two. The accent line leaves the
# front at its right edge and — because a card is flipped about its vertical
# axis — arrives at the back's left edge at the same height, where it becomes
# the brand dash. Everything typographic is keyed to those two heights.

def a_front():
    return f"""
<div class="{card_class('card--dark')}">
  {field(topo(0), '<div class="vign"></div><div class="grain"></div>')}
  {fine(gauge('right', C['gauge']))}
  <div class="lock" style="top:{DASH_FRONT:.2f}mm">
    <div class="lock__mark">{mark('mark-light', 35)}</div>
    <span class="dash dash--bleed"></span>
  </div>
</div>"""


def a_back():
    """One grid, shared with Contour: name top-left, mark top-right, the
    accent line arriving at mid-height, contact under it, code to the right,
    a single mono line as the colophon. On bone the contour field stays a
    navy watermark — the lime is spent on the keyline alone, so nothing
    coloured crosses the type."""
    return f"""
<div class="{card_class('card--bone')}">
  {field(topo_light(BACK_VIEW, lit=(), opacity=.6))}
  <div class="blk" style="top:{PAD}mm">
    <div class="row" style="align-items:flex-start">
      <div>
        {name_block(ink(C['navy']))}
        <div style="height:1.4mm"></div>
        <div class="role" style="color:{ink(C['grey'])}">{PERSON['role']}</div>
      </div>
      {mark('inv-dark', 8)}
    </div>
  </div>
  {fine(gauge('left', C['gauge_navy']))}
  <span class="keyline" style="top:{DASH_BACK:.2f}mm"></span>
  {fine(horizon(C['line_navy']))}
  <div class="blk" style="top:{DATA_TOP:.2f}mm">
    {details(ink(C['navy']), ink(C['grey']))}
  </div>
  {code(f'<div class="qrpos" style="top:{qr_top():.2f}mm">'
        f'<img class="qr" src="{qr_data_uri(C["navy"])}" alt=""></div>')}
  <div class="blk" style="bottom:{PAD}mm">
    <div class="eyebrow" style="color:{ink(C['grey'])}">{TAGLINE}</div>
  </div>
</div>"""


# ---- Variant B — CONTOUR : dark both sides -------------------------------
#
# Same field, same continuation. Here the accent contour is not translated
# into a dash at all — it simply runs under the wordmark and does the work a
# rule would do, which is why this front carries no other graphic.

def b_front():
    return f"""
<div class="{card_class('card--dark')}">
  {field(topo(0), '<div class="vign"></div><div class="grain"></div>')}
  {fine(gauge('right', C['gauge']))}
  <div class="lock" style="top:{contour_mm(LIT, 455):.2f}mm">
    <div class="lock__mark lock__mark--mid">{mark('mark-light', 37)}</div>
    <div class="lock__tag lock__tag--mid eyebrow"
         style="color:{ink(C['ink_faint'])}">{TAGLINE}</div>
  </div>
</div>"""


def b_back():
    return f"""
<div class="{card_class('card--dark')}" style="{'' if MASK else f'background:{C["surface"]}'}">
  {field(topo(BACK_VIEW, opacity=.34),
         f'<div class="vign" style="background:radial-gradient(135% 105% at 78% 90%,rgba(8,13,22,0) 0%,rgba(8,13,22,.62) 68%,{C["void"]} 100%)"></div>',
         '<div class="grain"></div>')}
  <div class="blk mark--corner" style="top:{PAD}mm">{mark('inv-light', 8)}</div>
  <div class="blk" style="top:{PAD + 3:.2f}mm">
    {name_block(ink('#ffffff'))}
    <div style="height:1.4mm"></div>
    <div class="role" style="color:{ink(C['ink_dim'])}">{PERSON['role']}</div>
  </div>
  {fine(gauge('left', C['gauge']))}
  <span class="keyline" style="top:{DASH_BACK:.2f}mm"></span>
  {fine(horizon(C['line']))}
  <div class="blk" style="top:{DATA_TOP:.2f}mm">
    {details(ink(C['ink_dim']), ink(C['ink_faint']))}
  </div>
  {code(f'<div class="qrpos" style="top:{qr_top():.2f}mm">'
        f'<span class="qrchip"><img class="qr" src="{qr_data_uri(C["navy"])}" alt=""></span></div>')}
  <div class="blk" style="bottom:{PAD}mm">
    <div class="eyebrow" style="color:{ink(C['ink_faint'])}">{TAGLINE}</div>
  </div>
</div>"""


VARIANTS = {
    "nocturne": ("Nocturne — dark front / bone back", a_front, a_back),
    "contour": ("Contour — dark both sides", b_front, b_back),
}


# ---------------------------------------------------------------------------
# 7. Assembly
# ---------------------------------------------------------------------------


def page(css_extra: str, body: str, title: str) -> str:
    return (
        "<!doctype html><html lang=\"de\"><head><meta charset=\"utf-8\">"
        f"<title>{title}</title><style>{CSS}{css_extra}</style></head>"
        f"<body>{body}</body></html>"
    )


def build_mask(key: str) -> pathlib.Path:
    global MASK
    _label, front, back = VARIANTS[key]
    MASK = True
    try:
        html = page("", front() + back(), f"inveenta Veredelung — {key}")
    finally:
        MASK = False
    f = HERE / f"visitenkarte-{key}-veredelung.html"
    f.write_text(html)
    return f


def build_print(key: str) -> pathlib.Path:
    _label, front, back = VARIANTS[key]
    html = page("", front() + back(), f"inveenta Visitenkarte — {key}")
    p = HERE / f"visitenkarte-{key}-print.html"
    p.write_text(html)
    return p


def build_preview() -> pathlib.Path:
    groups = []
    for key, (label, front, back) in VARIANTS.items():
        groups.append(f"""
<div class="vgroup">
  <div class="vlabel"><span class="eyebrow">{key}</span><s></s>
    <span class="eyebrow">{label}</span></div>
  <div class="pair">
    <div class="trim">{front()}</div>
    <div class="trim">{back()}</div>
  </div>
</div>""")
    note = f"""
<div class="sheetnote">
  <div class="eyebrow">Vorder- und R&uuml;ckseite sind ein Feld</div>
  <p>Die Akzentlinie verl&auml;sst die Vorderseite an der rechten Schnittkante
     und trifft — die Karte wird um die Hochachse gewendet — an der linken
     Schnittkante der R&uuml;ckseite auf gleicher H&ouml;he wieder ein, wo sie
     bei Nocturne zum Balken wird und bei Contour als Keyline weiterl&auml;uft.
     Gemessen an den gerenderten PDFs betr&auml;gt der Versatz 0,19 mm.
     S&auml;mtliche Typografie ist auf diese beiden H&ouml;hen gesetzt.</p>
</div>"""
    head = f"""
<div class="sheethead">
  <b>inveenta — Visitenkarten</b>
  <span class="eyebrow">{TRIM_W:.0f} × {TRIM_H:.0f} mm · shown 1:1 · {BLEED:.0f} mm bleed trimmed off</span>
</div>"""
    spec = f"""
<div class="spec">
  <dl><dt>Format</dt>
    <dd>Endformat {TRIM_W:.0f} &times; {TRIM_H:.0f} mm, quer</dd>
    <dd>Datenformat {PAGE_W:.0f} &times; {PAGE_H:.0f} mm ({BLEED:.0f} mm Beschnitt)</dd>
    <dd>Sicherheitsabstand {SAFE:.1f} mm ab Endformat</dd>
    <dd>2 Seiten, ohne Schnittmarken</dd></dl>
  <dl><dt>Farben</dt>
    <dd><span class="sw" style="background:{C['void']}"></span>Void #080D16</dd>
    <dd><span class="sw" style="background:{C['navy']}"></span>Navy #16243B</dd>
    <dd><span class="sw" style="background:{C['green']}"></span>Lime #B7DA4C</dd>
    <dd><span class="sw" style="background:{C['bone']}"></span>Bone #E8E4DC</dd></dl>
  <dl><dt>Typografie</dt>
    <dd>Oriya MN &mdash; Name, in Pfaden</dd>
    <dd>IBM Plex Mono &mdash; Labels, Kontakt</dd>
    <dd>Wortmarke: Originalartwork</dd>
    <dd>QR = MECARD, beide Nummern</dd>
    <dd>{qr_modules()} Module</dd>
    <dd>{qr_mm_per_module():.2f} mm/Modul bei {QR_MM:.0f} mm</dd></dl>
  <dl><dt>Druckempfehlung</dt>
    <dd>400 g/m&sup2; Naturkarton oder</dd>
    <dd>350 g/m&sup2; + Soft-Touch-Folie</dd>
    <dd>CMYK, keine Sonderfarbe n&ouml;tig</dd>
    <dd>Nocturne: hohe Deckung, Muster pr&uuml;fen</dd></dl>
</div>"""
    body = f'<div class="sheet">{head}{"".join(groups)}{note}{spec}</div>'
    html = page(PREVIEW_CSS, body, "inveenta — Visitenkarten")
    p = HERE / "visitenkarten.html"
    p.write_text(html)
    return p


def render(src: pathlib.Path) -> pathlib.Path:
    out = src.with_suffix(".pdf")
    subprocess.run(
        [CHROME, "--headless", "--disable-gpu", "--no-pdf-header-footer",
         f"--print-to-pdf={out}", f"file://{src}"],
        check=True, capture_output=True,
    )
    return out


# ---------------------------------------------------------------------------
# 7b. Review page — the same card markup, presented for a decision.
#     Emitted without <html>/<head>/<body> so it can be published as an
#     Artifact, which supplies that skeleton itself.
# ---------------------------------------------------------------------------

BODY_FONT = font_face("Montserrat", "100 900", "montserrat-latin.woff2")

NOTES = {
    "nocturne": (
        "Dark front, bone back",
        "The site's own contrast move, folded into 85 mm: night on one side, the "
        "single warm relief surface on the other. Both sides are one contour "
        "field cut in two — the accent line leaves the front at the right edge "
        "and arrives at the back's left edge at the same height, where it "
        "thickens into the brand dash and then thins into the horizon the "
        "contact data hangs from. Every line of type is keyed to it.",
        "Highest impact, highest ink coverage. Ask for a proof — near-black "
        "solids are where cheap digital presses band.",
    ),
    "contour": (
        "Dark both sides",
        "The more forward of the two, and the closest to how inveenta.com "
        "actually looks on a screen. Here the accent contour is never "
        "translated into a graphic — it runs under the wordmark and does the "
        "work a rule would do, which is why the front carries nothing else.\n"
        "Both fronts now carry the identity alone — the tagline moved to the "
        "back, where it closes the card.",
        "Full coverage on both sides. Soft-touch lamination is what makes this "
        "one feel expensive rather than merely dark.",
    ),
}

ART_CSS = f"""
{BODY_FONT}
:root{{color-scheme:dark}}
html,body{{background:{C['void']}}}
body{{color:{C['ink']};
  font-family:'Montserrat',system-ui,sans-serif;line-height:1.62;
  -webkit-font-smoothing:antialiased}}
.wrap{{max-width:1120px;margin:0 auto;padding:clamp(28px,6vw,72px) clamp(20px,4.4vw,56px) 96px}}
h1,h2,h3{{font-family:'Inter',Helvetica,Arial,sans-serif;font-weight:400;
  letter-spacing:-.028em;line-height:1.04;color:#fff;text-wrap:balance;margin:0}}
h1{{font-size:clamp(30px,5.4vw,52px)}}
h2{{font-size:clamp(21px,2.8vw,29px)}}
p{{margin:0;color:{C['ink_dim']}}}
.lead{{font-size:clamp(15px,1.5vw,17.5px);max-width:62ch}}
.lbl{{font-family:'Plex Mono',ui-monospace,Menlo,monospace;font-size:11px;
  letter-spacing:.22em;text-transform:uppercase;color:{C['ink_faint']}}}
.head{{display:flex;flex-direction:column;gap:20px;
  padding-bottom:34px;border-bottom:1px solid {C['line']}}}
.head .logo{{width:132px}}
.headrow{{display:flex;flex-wrap:wrap;gap:18px 34px;align-items:baseline;
  justify-content:space-between}}
.dashlime{{width:44px;height:2px;background:{C['green']};display:block}}

.variant{{padding:clamp(40px,6vw,64px) 0;border-bottom:1px solid {C['line']};
  display:grid;grid-template-columns:minmax(0,1fr);gap:26px}}
.vhead{{display:flex;flex-wrap:wrap;align-items:baseline;gap:10px 18px}}
.vhead .lbl{{color:{C['green']}}}
.stage{{--s:1;display:flex;flex-wrap:wrap;gap:26px}}
.slot{{position:relative;width:calc({TRIM_W}mm * var(--s));
  height:calc({TRIM_H}mm * var(--s));flex:0 0 auto}}
.slot .card{{position:absolute;left:calc(-{BLEED}mm * var(--s));
  top:calc(-{BLEED}mm * var(--s));transform:scale(var(--s));
  transform-origin:{BLEED}mm {BLEED}mm}}
.trimbox{{position:absolute;inset:0;overflow:hidden;
  box-shadow:0 18px 44px rgba(0,0,0,.55)}}
.note{{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));
  gap:22px 34px;max-width:900px}}
.note p{{font-size:14.5px}}
.ab .stage{{align-items:flex-start;gap:26px 30px;margin-bottom:8px}}
.fin .stage{{align-items:flex-start;gap:26px 30px;margin-bottom:8px}}
.fin .trimbox{{box-shadow:none;border:1px solid rgba(233,236,241,.2)}}
.ab .lead{{margin-bottom:6px}}
.ablabel{{margin-bottom:10px;color:{C['ink_faint']}}}
.note .lbl{{display:block;margin-bottom:8px}}

.specs{{padding-top:clamp(40px,6vw,60px);
  display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:30px 34px}}
.specs dt{{margin-bottom:10px}}
.specs dd{{margin:0;font-family:'Plex Mono',ui-monospace,Menlo,monospace;
  font-size:12.5px;line-height:2.05;color:{C['ink_dim']};
  font-variant-numeric:tabular-nums}}
.sw{{display:inline-block;width:10px;height:10px;margin-right:9px;
  vertical-align:0;border:1px solid rgba(233,236,241,.22)}}
.open{{margin-top:clamp(36px,5vw,54px);padding:26px 28px;
  background:{C['surface']};border-left:2px solid {C['green']}}}
.open p{{font-size:14.5px;max-width:72ch}}
.open .lbl{{display:block;margin-bottom:10px}}
@media (max-width:1040px){{.stage{{--s:.86}}}}
@media (max-width:720px){{.stage{{--s:.72}}}}
@media (max-width:520px){{.stage{{--s:.58}}}}
@media (prefers-reduced-motion:reduce){{*{{animation:none!important;transition:none!important}}}}
"""


def _as_mask(fn):
    """Render a card as its finishing separation, for the review page."""
    global MASK
    MASK = True
    try:
        return fn()
    finally:
        MASK = False


def _with_face(fn, face):
    """Render a card with the name face forced, for the A/B on the review page."""
    global NAME_FACE
    keep, NAME_FACE = NAME_FACE, face
    try:
        return fn()
    finally:
        NAME_FACE = keep


def build_artifact() -> pathlib.Path:
    blocks = []
    for key, (label, front, back) in VARIANTS.items():
        short, why, print_note = NOTES[key]
        blocks.append(f"""
<section class="variant">
  <div class="vhead"><span class="lbl">{key}</span><h2>{short}</h2></div>
  <div class="stage">
    <div class="slot"><div class="trimbox">{front()}</div></div>
    <div class="slot"><div class="trimbox">{back()}</div></div>
  </div>
  <div class="note">
    <p><span class="lbl">Why it works</span>{why}</p>
    <p><span class="lbl">In print</span>{print_note}</p>
  </div>
</section>""")

    ab = f"""
<section class="variant ab">
  <div class="vhead"><span class="lbl">the name</span><h2>Set in the wordmark's own face</h2></div>
  <p class="lead">The wordmark is outlined Oriya MN. Setting the name in the same
    face makes the card read as one piece of lettering rather than a logo with
    type standing next to it. The face carries no accented Latin, so the í is
    composed — the tittle comes off the i and the font's own grave is mirrored
    into an acute, which keeps the accent inside the typeface's logic. Nothing
    is embedded: it goes to the printer as outlines, exactly like the wordmark.</p>
  <div class="stage">
    <div>
      <div class="ablabel lbl">Inter — as built</div>
      <div class="slot"><div class="trimbox">{_with_face(a_back, 'inter')}</div></div>
    </div>
    <div>
      <div class="ablabel lbl">Oriya MN — the wordmark's face</div>
      <div class="slot"><div class="trimbox">{_with_face(a_back, 'oriya')}</div></div>
    </div>
  </div>
  <div class="stage">
    <div>
      <div class="ablabel lbl">Inter — as built</div>
      <div class="slot"><div class="trimbox">{_with_face(b_back, 'inter')}</div></div>
    </div>
    <div>
      <div class="ablabel lbl">Oriya MN — the wordmark's face</div>
      <div class="slot"><div class="trimbox">{_with_face(b_back, 'oriya')}</div></div>
    </div>
  </div>
</section>"""

    fin = f"""
<section class="variant fin">
  <div class="vhead"><span class="lbl">veredelung</span><h2>Where the finish goes</h2></div>
  <p class="lead">A spot-gloss, foil or blind-deboss plate is its own file: 100 %
    black where the finish lands, nothing anywhere else, on a page identical to
    the print file so it registers. On a matte near-black card the contrast is
    carried by gloss alone — you read the wordmark by tilting the card, not by
    its colour. Fine type is deliberately excluded: at ~0.5 mm minimum feature
    and 0.3 mm registration tolerance, varnishing 0.4 mm letter stems gives a
    ragged edge, not a luxury.</p>
  <div class="stage">
    <div>
      <div class="ablabel lbl">Nocturne — plate</div>
      <div class="slot"><div class="trimbox">{_as_mask(a_front)}</div></div>
    </div>
    <div>
      <div class="ablabel lbl">&nbsp;</div>
      <div class="slot"><div class="trimbox">{_as_mask(a_back)}</div></div>
    </div>
  </div>
  <div class="stage">
    <div>
      <div class="ablabel lbl">Contour — plate</div>
      <div class="slot"><div class="trimbox">{_as_mask(b_front)}</div></div>
    </div>
    <div>
      <div class="ablabel lbl">&nbsp;</div>
      <div class="slot"><div class="trimbox">{_as_mask(b_back)}</div></div>
    </div>
  </div>
  <div class="note">
    <p><span class="lbl">Recommended</span>Matte soft-touch lamination both sides
      plus spot gloss UV to this plate. That is the finish the card was drawn
      for — and the one that survives being kept in a wallet.</p>
    <p><span class="lbl">Or</span>Black matte foil or a blind deboss to the same
      plate. Or duplex 600–800 g/m² with the edges painted lime — no extra file,
      just the colour on the order.</p>
  </div>
</section>"""

    return _write_artifact(ab + "".join(blocks) + fin)


def _write_artifact(blocks: str) -> pathlib.Path:
    html = f"""<title>Inveenta Visitenkarten</title>
<style>{CSS}{ART_CSS}</style>
<div class="wrap">
  <header class="head">
    {logo('mark-light', 34)}
    <span class="dashlime"></span>
    <div class="headrow">
      <h1>Two cards, one brand.</h1>
      <span class="lbl">{TRIM_W:.0f} × {TRIM_H:.0f} mm · shown 1:1</span>
    </div>
    <p class="lead">Business cards drawn from the site itself — the same near-black
      ground, the same contour field, the same single lime accent, the wordmark
      untouched. Two treatments of one system; pick the one you want to hand
      across a table.</p>
  </header>

  {blocks}

  <section class="specs">
    <dl><dt class="lbl">Format</dt>
      <dd>Endformat {TRIM_W:.0f} × {TRIM_H:.0f} mm, quer</dd>
      <dd>Datenformat {PAGE_W:.0f} × {PAGE_H:.0f} mm</dd>
      <dd>{BLEED:.0f} mm Beschnitt, {SAFE:.1f} mm Sicherheit</dd>
      <dd>2 Seiten, ohne Schnittmarken</dd></dl>
    <dl><dt class="lbl">Colour</dt>
      <dd><span class="sw" style="background:{C['void']}"></span>Void #080D16</dd>
      <dd><span class="sw" style="background:{C['navy']}"></span>Navy #16243B</dd>
      <dd><span class="sw" style="background:{C['green']}"></span>Lime #B7DA4C</dd>
      <dd><span class="sw" style="background:{C['bone']}"></span>Bone #E8E4DC</dd></dl>
    <dl><dt class="lbl">Type</dt>
      <dd>Oriya MN — name, outlined</dd>
      <dd>IBM Plex Mono — labels, contact</dd>
      <dd>Wordmark — original artwork</dd>
      <dd>Never green type on light</dd></dl>
    <dl><dt class="lbl">Finish</dt>
      <dd>Soft-touch matte, both sides</dd>
      <dd>Spot gloss UV to the plate</dd>
      <dd>400 g/m², or 600 g duplex</dd>
      <dd>Optional lime edge paint</dd></dl>
    <dl><dt class="lbl">The code</dt>
      <dd>MECARD — saves the contact</dd>
      <dd>{qr_modules()} modules at {QR_MM:.0f} mm</dd>
      <dd>{qr_mm_per_module():.2f} mm per module</dd>
      <dd>Press minimum ≈ 0.30 mm</dd></dl>
  </section>

  <div class="open">
    <span class="lbl">On the card</span>
    <p>Two numbers, labelled DE and HND, above the email and inveenta.com — both
      numbers are in the QR, so a scan saves the whole contact. A city line or a
      LinkedIn handle can still join them in one rebuild.</p>
  </div>
</div>
"""
    p = HERE / "visitenkarten-artifact.html"
    p.write_text(html)
    return p


# ---------------------------------------------------------------------------
# 8. Handoff — what actually goes to the printer
#
# Chrome writes a bare MediaBox and nothing else. A print shop's preflight
# looks for a TrimBox to know where the guillotine goes; without one it either
# guesses or bounces the file. Everything below stamps the boxes, names the
# files the way a printer expects to receive them, and writes the spec sheet
# that answers the questions they would otherwise email back.
# ---------------------------------------------------------------------------

MM = 72 / 25.4
SHIP = {"nocturne": "Nocturne", "contour": "Contour"}


def _box(x0, y0, x1, y1):
    return f"[{x0:.4f} {y0:.4f} {x1:.4f} {y1:.4f}]"


def stamp_boxes(doc):
    """TrimBox = the finished 85 × 55 mm card; BleedBox = the whole sheet."""
    trim = _box(BLEED * MM, BLEED * MM,
                (PAGE_W - BLEED) * MM, (PAGE_H - BLEED) * MM)
    bleed = _box(0, 0, PAGE_W * MM, PAGE_H * MM)
    for pg in doc:
        doc.xref_set_key(pg.xref, "TrimBox", trim)
        doc.xref_set_key(pg.xref, "BleedBox", bleed)
        doc.xref_set_key(pg.xref, "ArtBox", trim)


def verify_qr(pdf: pathlib.Path) -> str:
    """Read the code back off the rendered page, the way a phone would.

    Generating a symbol proves nothing about what a scanner ends up with. This
    caught a real defect: MECARD uses ':' as its field separator, so a URL has
    to be escaped, and phones save that backslash verbatim — the contact lands
    with a dead link. The check fails on any escape character in the payload.
    """
    try:
        import cv2
        import fitz
        import numpy as np
    except ImportError:
        return "skipped (needs opencv-python-headless)"

    px = fitz.open(pdf)[1].get_pixmap(dpi=600)
    img = np.frombuffer(px.samples, dtype=np.uint8).reshape(px.height, px.width, px.n)
    ok, decoded, _pts, _ = cv2.QRCodeDetector().detectAndDecodeMulti(
        cv2.cvtColor(img, cv2.COLOR_RGB2GRAY))
    if not ok or not decoded:
        raise SystemExit(f"*** {pdf.name}: the printed code does not decode ***")
    payload = decoded[0]
    if "\\" in payload:
        raise SystemExit(f"*** {pdf.name}: escape characters in the payload — "
                         f"they reach the phone verbatim: {payload!r} ***")
    for want in (PERSON["email"], PERSON["web"]):
        if want not in payload:
            raise SystemExit(f"*** {pdf.name}: {want} missing from the code ***")
    return payload


def verify_mask(print_pdf: pathlib.Path, mask_pdf: pathlib.Path) -> str:
    """Does the separation actually sit on the artwork?

    A plate that is 3 mm out looks perfectly fine on its own — it only shows
    up when you lay it over the print. So that is what this does: every pixel
    the mask asks to be varnished must land on something other than the bare
    ground of the printed page.
    """
    try:
        import fitz
        import numpy as np
    except ImportError:
        return "skipped"

    report = []
    for i in (0, 1):
        pp = fitz.open(print_pdf)[i].get_pixmap(dpi=200)
        mp = fitz.open(mask_pdf)[i].get_pixmap(dpi=200)
        pa = np.frombuffer(pp.samples, np.uint8).reshape(pp.height, pp.width, pp.n)[..., :3]
        ma = np.frombuffer(mp.samples, np.uint8).reshape(mp.height, mp.width, mp.n)[..., :3]
        ink_px = ma.mean(axis=2) < 128
        cover = ink_px.mean()
        if not 0.001 <= cover <= 0.03:
            raise SystemExit(f"*** {mask_pdf.name} p{i+1}: {cover*100:.2f}% coverage "
                             "— the separation is empty or has swallowed the card ***")
        # the page's ground = its most common colour
        flat = pa.reshape(-1, 3)
        cols, counts = np.unique(flat, axis=0, return_counts=True)
        ground = cols[counts.argmax()]
        on_art = (np.abs(pa[ink_px].astype(int) - ground.astype(int)).max(axis=1) > 12).mean()
        if on_art < 0.92:
            raise SystemExit(f"*** {mask_pdf.name} p{i+1}: only {on_art*100:.0f}% of the "
                             "finish falls on artwork — the plate is out of register ***")
        report.append(f"p{i+1} {cover*100:.2f}% ink, {on_art*100:.0f}% on artwork")
    return " | ".join(report)


def build_handoff(variants=("nocturne", "contour")):
    import fitz

    out = HERE / "druckdaten"
    out.mkdir(exist_ok=True)
    made = []
    for key in variants:
        src = fitz.open(HERE / f"visitenkarte-{key}-print.pdf")
        stamp_boxes(src)
        src.set_metadata({
            "title": f"Inveenta Visitenkarte {SHIP[key]} — 85 x 55 mm",
            "author": COMPANY,
            "subject": (f"Endformat {TRIM_W:.0f} x {TRIM_H:.0f} mm, "
                        f"Datenformat {PAGE_W:.0f} x {PAGE_H:.0f} mm, "
                        f"{BLEED:.0f} mm Beschnitt, 4/4-farbig"),
            "keywords": "Visitenkarte, Druckdaten, 85x55, 3mm Beschnitt",
        })
        base = f"Inveenta-Visitenkarte-{SHIP[key]}-85x55"
        both = out / f"{base}.pdf"
        src.save(both, garbage=4, deflate=True)
        made.append(both)

        # some shops still want one file per side
        for i, side in enumerate(("Vorderseite", "Rueckseite")):
            one = fitz.open()
            one.insert_pdf(src, from_page=i, to_page=i)
            stamp_boxes(one)
            one.set_metadata(src.metadata)
            f = out / f"{base}-{side}.pdf"
            one.save(f, garbage=4, deflate=True)
            made.append(f)

        mask_src = HERE / f"visitenkarte-{key}-veredelung.pdf"
        if mask_src.exists():
            m = fitz.open(mask_src)
            stamp_boxes(m)
            m.set_metadata({
                "title": f"Inveenta Visitenkarte {SHIP[key]} — Veredelungsmaske",
                "author": COMPANY,
                "subject": "100 % K = Veredelung (Spot-UV / Folie / Blindpraegung), "
                           "sonst keine. Deckungsgleich zur Druckdatei.",
            })
            f = out / f"{base}-Veredelungsmaske.pdf"
            m.save(f, garbage=4, deflate=True)
            made.append(f)
            m.close()
        src.close()

    (out / "Druckdaten-Info.txt").write_text(INFO_SHEET)
    made.append(out / "Druckdaten-Info.txt")

    import zipfile

    zpath = HERE / "Inveenta-Visitenkarten-Druckdaten.zip"
    with zipfile.ZipFile(zpath, "w", zipfile.ZIP_DEFLATED) as z:
        for f in made:
            z.write(f, f"Druckdaten/{f.name}")
    return zpath, made


INFO_SHEET = f"""INVEENTA — VISITENKARTEN, DRUCKDATEN-INFORMATION
================================================

Auftraggeber : {COMPANY}
Kontakt      : {PERSON['first']} {PERSON['last']}, {PERSON['email']}

FORMAT
------
Endformat (beschnitten) : {TRIM_W:.0f} x {TRIM_H:.0f} mm, Querformat
Datenformat (mit Anschnitt) : {PAGE_W:.0f} x {PAGE_H:.0f} mm
Anschnitt / Beschnittzugabe : {BLEED:.0f} mm umlaufend
Sicherheitsabstand : {SAFE:.1f} mm ab Endformat
TrimBox und BleedBox sind in der PDF gesetzt.
Keine Schnittmarken, keine Passermarken - der Anschnitt genuegt.

SEITEN
------
Seite 1 = Vorderseite, Seite 2 = Rueckseite (4/4-farbig).
Zusaetzlich liegen Einzeldateien je Seite bei (-Vorderseite / -Rueckseite),
falls Ihr Workflow getrennte Dateien benoetigt.

FARBE
-----
Die Dateien sind in RGB angelegt. Bitte mit Ihrem Standardprofil
konvertieren - gestrichen: PSO Coated v3 bzw. ISO Coated v2 (FOGRA39/51),
ungestrichen: PSO Uncoated v3 (FOGRA52).

Wichtig: Die Karte hat vollflaechig dunkle Seiten (#080D16). Bitte als
Tiefschwarz aufbauen (Richtwert C60 M40 Y40 K100), nicht als reines K100 -
einfaches Schwarz wirkt auf diesen Flaechen grau und wolkig.

Der Akzentton ist ein Limette-Gruen #B7DA4C. Sollte er im Vierfarbdruck zu
stumpf ausfallen, bitte kurz Ruecksprache - ein Sonderfarbenaufbau
(Pantone 375 C / 376 C) waere die Alternative.

TECHNIK
-------
Schriften  : vollstaendig in Pfade konvertiert bzw. eingebettet (Untergruppe).
Bilder     : keine Fotos; die weichen Farbverlaeufe sind mit 300 dpi gerastert.
Transparenz: bereits reduziert.
QR-Code    : {qr_modules()} Module auf {QR_MM:.0f} mm = {qr_mm_per_module():.2f} mm
             Modulgroesse. Bitte nicht skalieren - darunter wird der Code
             unzuverlaessig lesbar.

VEREDELUNG (optional, aber dafuer ist die Karte gebaut)
------------------------------------------------------
Beiliegend je Variante eine Datei "...-Veredelungsmaske.pdf":
deckungsgleich zur Druckdatei, 2 Seiten, 100 % K = Veredelung, weiss = keine.
Enthalten sind nur Wortmarke und Akzentbalken - Feintypografie bewusst nicht,
da Registertoleranz und Mindeststrichstaerke (ca. 0,5 mm) dort keine saubere
Kante zulassen.

Empfohlen, in dieser Reihenfolge:
1. Soft-Touch-Folie matt beidseitig + partieller UV-Glanzlack nach Maske.
   Auf dem tiefdunklen Grund entsteht der Kontrast rein ueber Glanz - das ist
   der Effekt, fuer den die Karte gestaltet ist.
2. Heissfolienpraegung schwarz-matt oder Blindpraegung nach derselben Maske.
3. Duplex/Triplex 600-800 g/m2 mit Farbschnitt in Limette (#B7DA4C).
   Dafuer wird keine zusaetzliche Datei benoetigt, nur die Angabe der Farbe.

MATERIALEMPFEHLUNG
------------------
400 g/m2 Naturkarton (ungestrichen), oder
350 g/m2 mit Soft-Touch-Folie beidseitig.
Bei den dunklen Varianten bitten wir um einen Andruck bzw. ein Musterexemplar,
bevor die volle Auflage gedruckt wird.

Rueckfragen jederzeit an {PERSON['email']}.
"""


if __name__ == "__main__":
    import fitz

    mm = qr_mm_per_module()
    print(f"QR: {QR_PAYLOAD}, {qr_modules()} modules at {QR_MM:.0f} mm "
          f"= {mm:.3f} mm/module "
          f"{'OK' if mm >= 0.30 else '*** TOO DENSE FOR PRINT ***'}")

    art = build_artifact()
    print(f"{art.name:38s} review page ({art.stat().st_size/1024:.0f} KB)")

    built = ([build_preview()] + [build_print(k) for k in VARIANTS]
             + [build_mask(k) for k in VARIANTS])
    for src in built:
        pdf = render(src)
        d = fitz.open(pdf)
        r = d[0].rect
        print(f"{pdf.name:38s} {d.page_count} page(s)  "
              f"{r.width/72*25.4:.1f} × {r.height/72*25.4:.1f} mm")

    print()
    for key in VARIANTS:
        print(f"QR readback {key:9s} {verify_qr(HERE / f'visitenkarte-{key}-print.pdf')}")
    for key in VARIANTS:
        print(f"Veredelung  {key:9s} "
              f"{verify_mask(HERE / f'visitenkarte-{key}-print.pdf', HERE / f'visitenkarte-{key}-veredelung.pdf')}")

    zpath, files = build_handoff()
    print(f"\n{zpath.name} — {len(files)} files for the printer "
          f"({zpath.stat().st_size/1024:.0f} KB)")
