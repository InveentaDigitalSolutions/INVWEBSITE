import { useEffect, useRef, useState } from "react";
import { useC } from "../i18n/LocaleContext";
import FilmBackdrop from "./FilmBackdrop";
import "./Integration.css";
import { useScenePlay, clamp } from "../useScenePlay";
import { useInView } from "../useInView";
import { asset } from "../asset";

/** the real economy from above: sea freight, the container yard, rail, the field, the plant */
const HERO_PHOTOS = ["ship", "yard", "rail", "field", "plant"];

/**
 * The opening.
 *
 * This used to pin and take the scroll away for three viewport-heights.
 * People scrolled, the page refused to move, and a fair number concluded it
 * was broken — the affordance never gets found, because the confusion lands
 * first. The scenes are ordinary full-height sections now: the page scrolls
 * the way every page scrolls, and each scene animates when the reader
 * actually reaches it.
 *
 * The drawn backdrop stays behind all three via a sticky layer, so the
 * sequence keeps its continuity without owning anyone's scroll.
 */
export default function Hero() {
  const { hero, film } = useC();
  const rootRef = useRef<HTMLElement>(null);
  const [drift, setDrift] = useState(0);

  /* Parallax only — the page still scrolls normally; the ground just moves
     a little slower than the type in front of it. */
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const el = rootRef.current;
        if (!el) return;
        const travel = el.offsetHeight - window.innerHeight;
        if (travel <= 0) return;
        setDrift(clamp(-el.getBoundingClientRect().top / travel));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="film" id="top" ref={rootRef}>
      {/* the wrapper spans exactly this section; a sticky element cannot be
          carried outside its containing block, which keeps the backdrop from
          painting over whatever follows */}
      <div className="film__bgwrap" aria-hidden="true">
        <div className="film__bg" style={{ "--film-p": drift } as React.CSSProperties}>
          <FilmBackdrop />
        </div>
      </div>

      <div className="film__scenes">
        <TitleScene hero={hero} />

        {/* The problem and its resolution are one idea: the sentence states
            it, the diagram answers it. Splitting them across two screens
            made the reader hold the first half in their head. */}
        <Scene name="thesis">
          {(on) => (
            <>
              <p className="film__eyebrow">{film.thesis.eyebrow}</p>
              <p className="film__thesis">
                {film.thesis.line} <em>{film.thesis.emphasis}</em>
              </p>
              <Integration data={film.integration} on={on} />
            </>
          )}
        </Scene>
      </div>
    </section>
  );
}

/** A scene animates once it is genuinely on screen. */
function Scene({
  name,
  children,
}: {
  name: string;
  children: (on: boolean) => React.ReactNode;
}) {
  const [ref, inView] = useInView<HTMLDivElement>(0.4);
  return (
    <div className={`film__scene film__scene--${name}${inView ? " is-on" : ""}`} ref={ref}>
      <div className="film__inner">{children(inView)}</div>
    </div>
  );
}

/* ---- The hero film: a 21-second aerial loop (sea freight, the container yard,
   rail, the field) in the same navy grade as the photographs. Only fetched on
   wide screens with motion allowed and no data-saving; everyone else keeps the
   crossfading stills underneath. ---- */
function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const ok =
      window.matchMedia("(min-width: 861px)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      !saveData;
    if (!ok) return;
    v.src = asset("video/hero-aerial.mp4");
    v.play().catch(() => {});
  }, []);
  return (
    <span className={`photo film__video${ready ? " is-ready" : ""}`}>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        poster={asset("img/hero-aerial-poster.jpg")}
        onPlaying={() => setReady(true)}
      />
    </span>
  );
}

/* ---- Scene 1: the title card. Always drawn — it is above the fold. ---- */
function TitleScene({ hero }: { hero: ReturnType<typeof useC>["hero"] }) {
  return (
    <div className="film__scene film__scene--title is-on">
      {/* Four photographs of the work itself, in the same navy grade as the
          industry images, crossfading slowly behind the title. */}
      <div className="film__photos" aria-hidden="true">
        <HeroVideo />
        {HERO_PHOTOS.map((name, i) => (
          <span className="photo film__photo" key={name} style={{ "--i": i } as React.CSSProperties}>
            <img src={asset(`img/hero-${name}.jpg`)} alt="" fetchPriority={i === 0 ? "high" : "low"} loading={i === 0 ? "eager" : "lazy"} />
          </span>
        ))}
      </div>
      <div className="film__inner">
        <p className="film__eyebrow">{hero.kicker}</p>
        <h1 className="film__title">{hero.titleLines.join(" ")}</h1>
        <p className="film__lead">{hero.lead}</p>
        <div className="film__actions">
          <a className="btn btn-primary" href="#contact">
            {hero.primary}
          </a>
          <a className="btn btn-ghost" href="#solutions">
            {hero.ghost}
          </a>
        </div>
      </div>
    </div>
  );
}

/* ---- Scene 2: what you run today → one governed record → three steps ----
   Read left to right: every system feeds a line into one governed record, the
   record is the foundation, and the three steps build on it from the ground up
   (01 → 03). AI agents span all three. Plays once on arrival; afterwards small
   data points keep travelling from the systems into the record. */
const SYSTEM_ICONS = [
  "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z", // ERP: modules
  "M3 5h18v14H3zM3 10h18M3 15h18M9 5v14M15 5v14", // spreadsheets
  "M3 6h7l2 2h9v11H3z", // file shares
  "M5 6c0-1.7 3.1-3 7-3s7 1.3 7 3v12c0 1.7-3.1 3-7 3s-7-1.3-7-3zM5 6c0 1.7 3.1 3 7 3s7-1.3 7-3M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3", // databases
  "M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4zM10 7v10", // tickets
  "M3 6h18v12H3zM3 6l9 7 9-7", // email
  "M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h7", // paper forms
];
const ROW = 40; // px per system row — the lines are drawn to the same grid

function Integration({
  data,
  on,
}: {
  data: ReturnType<typeof useC>["film"]["integration"];
  on: boolean;
}) {
  const p = useScenePlay(on, 1800);
  const n = data.fragmented.length;
  const H = n * ROW;
  const join = H - 24; // the foundation's centre line
  const paths = data.fragmented.map((_, i) => {
    const y = i * ROW + ROW / 2;
    return `M0 ${y} C 120 ${y}, 110 ${join}, 220 ${join}`;
  });
  const count = data.layers.length;

  return (
    <div className="flow" style={{ "--p": p } as React.CSSProperties}>
      <p className="film__eyebrow flow__label">{data.eyebrow}</p>
      <div className="flow__body">
        <div className="flow__from">
          <p className="flow__head">{data.fromLabel}</p>
          <ul className="flow__tags" style={{ gridAutoRows: `${ROW}px` }}>
            {data.fragmented.map((f, i) => (
              <li key={f} style={{ "--i": i } as React.CSSProperties}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d={SYSTEM_ICONS[i % SYSTEM_ICONS.length]} />
                </svg>
                {f}
              </li>
            ))}
          </ul>
        </div>

        <svg className="flow__lines" viewBox={`0 0 220 ${H}`} preserveAspectRatio="none" style={{ height: H }} aria-hidden="true">
          <g style={{ clipPath: `inset(0 ${(1 - clamp(p * 1.6)) * 100}% 0 0)` }}>
            {paths.map((d, i) => (
              <path key={i} id={`flow-path-${i}`} d={d} className="flow__line" />
            ))}
          </g>
          {on &&
            paths.map((d, i) => (
              <circle key={i} r="2.6" className="flow__packet">
                <animateMotion dur="3.2s" begin={`${1.6 + i * 0.45}s`} repeatCount="indefinite" path={d} />
              </circle>
            ))}
        </svg>

        <div className="flow__to">
          <div className="flow__stack">
            <ol className="flow__steps">
              {data.layers.map((l, i) => (
                <li className="flow__step" key={l.label} style={{ "--i": count - 1 - i } as React.CSSProperties}>
                  <span className="flow__n">{String(count - i).padStart(2, "0")}</span>
                  <div>
                    <p className="flow__step-title">{l.label}</p>
                    <p className="flow__step-note">{l.note}</p>
                    <p className="flow__verbs">{l.items.join(" · ")}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="flow__agents">
              <span>{data.agents}</span>
            </p>
          </div>
          <p className="flow__record">
            <i aria-hidden="true" />
            {data.record}
          </p>
        </div>
      </div>
      <div className="flow__foot">
        <p className="flow__note">{data.fromNote}</p>
        <p className="flow__caption">{data.caption}</p>
      </div>
    </div>
  );
}
