"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";

/** Seconds each hero slide stays on screen before the next one. */
const INTERVAL_MS = 6000;

/**
 * Homepage hero carousel. Changes slide every few seconds; pauses while the visitor hovers or focuses it,
 * has a pause button (WCAG 2.2.2), and does not auto-advance for visitors who prefer reduced motion.
 * All slides share one grid cell, so the section keeps the height of the tallest one and nothing jumps.
 */
export function HeroCarousel({ slides }: { slides: { name: string; node: ReactNode }[] }) {
  const n = slides.length;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [reduced, setReduced] = useState(false);
  const go = useCallback((d: number) => setI((x) => (x + d + n) % n), [n]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    if (paused || hover || reduced) return;
    const t = window.setTimeout(() => go(1), INTERVAL_MS);
    return () => window.clearTimeout(t);
  }, [i, paused, hover, reduced, go]);

  const stopped = paused || reduced;
  return (
    <section aria-roledescription="carousel" aria-label="ArimaLite highlights" className="relative border-b border-line"
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      onFocusCapture={() => setHover(true)} onBlurCapture={() => setHover(false)}>
      <div className="grid" aria-live={stopped ? "polite" : "off"}>
        {slides.map((s, k) => (
          <div key={s.name} role="group" aria-roledescription="slide" aria-label={`${k + 1} of ${n}: ${s.name}`}
            aria-hidden={k !== i} inert={k !== i}
            className={`col-start-1 row-start-1 transition-opacity duration-700 ${k === i ? "opacity-100" : "pointer-events-none opacity-0"}`}>
            {s.node}
          </div>
        ))}
      </div>

      <div className="container-x flex items-center gap-3 pb-8">
        <button onClick={() => go(-1)} aria-label="Previous slide" className="inline-flex h-9 w-9 items-center justify-center rounded-[3px] border border-line hover:border-brand"><ArrowLeft size={16} /></button>
        <div className="flex items-center gap-2">
          {slides.map((s, k) => (
            <button key={s.name} onClick={() => setI(k)} aria-label={`Show slide ${k + 1}: ${s.name}`} aria-current={k === i}
              className={`h-2.5 rounded-full transition-all ${k === i ? "w-8 bg-brand" : "w-2.5 bg-line hover:bg-dim"}`} />
          ))}
        </div>
        <button onClick={() => go(1)} aria-label="Next slide" className="inline-flex h-9 w-9 items-center justify-center rounded-[3px] border border-line hover:border-brand"><ArrowRight size={16} /></button>
        {!reduced && (
          <button onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play slides" : "Pause slides"}
            className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-[3px] border border-line hover:border-brand">
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </button>
        )}
      </div>
    </section>
  );
}
