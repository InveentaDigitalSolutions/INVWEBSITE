import { useEffect, useRef, useState } from "react";
import { useC } from "../i18n/LocaleContext";
import { useScenePlay, clamp, media } from "../useScenePlay";
import { useInView } from "../useInView";
import type { SiteContent } from "../i18n/types";
import { asset } from "../asset";

type PanelData = SiteContent["shiftSection"]["panels"][number];

/**
 * Where the market is going, and why most of it fails.
 *
 * Three beats: the wave is arriving on a date, almost everyone attempting it
 * gets nothing back, and the prize is enormous. That sequence sets up the
 * section after it — the failure is in implementation, which is precisely
 * what we sell.
 *
 * A carousel the reader drives: swipe, drag, keyboard or the buttons. It used
 * to pin the page and move sideways on scroll, which stopped scrolling from
 * doing what scrolling does.
 */
const DWELL_MS = 6500;

export default function TheShift() {
  const { shiftSection } = useC();
  const trackRef = useRef<HTMLDivElement>(null);
  const [sectionRef, inView] = useInView<HTMLElement>(0.3);
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const count = shiftSection.panels.length;

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        setIndex(Math.round(el.scrollLeft / (el.clientWidth || 1)));
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const go = (to: number) => {
    const el = trackRef.current;
    if (!el) return;
    /* wraps, so the run keeps cycling while it plays itself */
    const target = (to + count) % count;
    el.scrollTo({ left: target * el.clientWidth, behavior: "smooth" });
  };

  /* Advances itself while on screen, and stops the moment the reader takes
     over — hover, focus or a control. Never runs under reduced motion. */
  useEffect(() => {
    if (!inView || held || media("(prefers-reduced-motion: reduce)")) return;
    const el = trackRef.current;
    if (!el) return;
    const id = window.setInterval(() => {
      const at = Math.round(el.scrollLeft / (el.clientWidth || 1));
      el.scrollTo({ left: ((at + 1) % count) * el.clientWidth, behavior: "smooth" });
    }, DWELL_MS);
    return () => window.clearInterval(id);
  }, [inView, held, count]);

  return (
    <section
      className="shiftsec"
      id="shift"
      ref={sectionRef}
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocusCapture={() => setHeld(true)}
      onBlurCapture={() => setHeld(false)}
    >
      <div className="container shiftsec__head">
        <span className="eyebrow">{shiftSection.eyebrow}</span>
        <h2>{shiftSection.h2}</h2>
      </div>

      <div className="shiftsec__scroller" ref={trackRef} tabIndex={0} aria-label={shiftSection.h2}>
        {shiftSection.panels.map((panel, i) => (
          <div className={`shiftsec__panel${i === index ? " is-on" : ""}`} key={panel.id}>
            <div className="shiftsec__inner">
              <Stat panel={panel} on={i === index} />
              {/* one aerial per fact, in the industry-image grade */}
              <span className="photo shiftsec__photo" aria-hidden="true">
                <img src={asset(`img/shift-${panel.id}.jpg`)} alt="" loading="lazy" />
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="container shiftsec__controls">
        <span className="shiftsec__dots">
          {shiftSection.panels.map((panel, i) => (
            <button
              key={panel.id}
              type="button"
              className={i === index ? "is-on" : undefined}
              aria-label={`${i + 1} / ${count}`}
              aria-current={i === index}
              onClick={() => go(i)}
            />
          ))}
        </span>
        <span className="shiftsec__arrows">
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label={shiftSection.prev}
          >
            &#8592;
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label={shiftSection.next}
          >
            &#8594;
          </button>
        </span>
      </div>
    </section>
  );
}

function Stat({ panel, on }: { panel: PanelData; on: boolean }) {
  const p = useScenePlay(on, 1200);
  const shown = (panel.value * p).toFixed(panel.decimals);

  return (
    <div className={`stat stat--${panel.id}`}>
      <p className="film__eyebrow">{panel.eyebrow}</p>

      <Visual id={panel.id} value={panel.value} p={p} />

      <p className="stat__figure">
        {panel.prefix}
        {shown}
        {panel.suffix}
      </p>
      <p className="stat__statement">{panel.statement}</p>
      <p className="stat__note">{panel.note}</p>
    </div>
  );
}

/** A different reading of the same idea per panel — repeating the grid three
    times would make three distinct facts look like one chart. */
/* Sources (2026) — verify against the originals before publishing:
   wave  IDC FutureScape 2027 (Oct 2026): 60% of enterprises run most business processes
         AI-first by 2029, up from 13% in 2026.
   pace  METR Q4 2026 capability update (20 Nov 2026): 50% time horizon doubles every
         ~3.6 months (~110 days).
   scale Gartner Strategic Predictions (Sept 2026): >10 billion autonomous agents by 2030.
   risk  Gartner (May 2026): 40% of enterprises will demote or decommission AI agents
         over governance gaps found after production incidents. */
function Visual({ id, value, p }: { id: string; value: number; p: number }) {
  if (id === "wave") {
    const lit = Math.round(Math.min(100, value) * p);
    return (
      <div className="stat__grid" aria-hidden="true">
        {Array.from({ length: 100 }, (_, i) => (
          <span key={i} className={i < lit ? "is-on" : undefined} />
        ))}
      </div>
    );
  }

  if (id === "pace") {
    /* each bar twice the one before: the doubling, drawn */
    return (
      <div className="stat__doubling" aria-hidden="true">
        {[1, 2, 4, 8, 16, 32].map((h, i) => (
          <span key={h} style={{ height: `${(h / 32) * 100}%`, transform: `scaleY(${clamp(p * 1.4 - i * 0.08)})` }} />
        ))}
      </div>
    );
  }

  if (id === "risk") {
    /* the share that pulls its agents back, as lit cells out of twenty */
    const lit = Math.max(value > 0 ? 1 : 0, Math.round(value / 5));
    return (
      <div className="stat__ratio" aria-hidden="true">
        {Array.from({ length: 20 }, (_, i) => (
          <span key={i} className={i < lit && p > 0.5 ? "is-on" : undefined} />
        ))}
      </div>
    );
  }

  return (
    <div className="stat__bar" aria-hidden="true">
      <span style={{ transform: `scaleX(${clamp(p)})` }} />
    </div>
  );
}
