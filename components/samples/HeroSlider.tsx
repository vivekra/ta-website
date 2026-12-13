"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

type Slide = { n: number; name: string; note: string; hero: ReactNode };

/** Slider of the five sample heroes, for comparing first impressions side by side. Arrow keys work too. */
export function HeroSlider({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  const go = useCallback((d: number) => setI((x) => (x + d + slides.length) % slides.length), [slides.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  const s = slides[i];
  return (
    <section aria-roledescription="carousel" aria-label="Homepage sample heroes" className="border-y border-line">
      <div className="container-x flex flex-wrap items-center gap-4 py-4">
        <span className="font-mono text-[13px] text-accent">Sample {s.n} of {slides.length}</span>
        <span className="text-[18px] font-semibold">{s.name}</span>
        <span className="hidden text-[14px] text-dim md:inline">{s.note}</span>
        <span className="ml-auto flex items-center gap-2">
          <button onClick={() => go(-1)} aria-label="Previous sample" className="inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-line hover:border-brand"><ArrowLeft size={18} /></button>
          <button onClick={() => go(1)} aria-label="Next sample" className="inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-line hover:border-brand"><ArrowRight size={18} /></button>
          <Link href={`/samples/${s.n}`} className="btn btn-primary !min-h-[40px] !px-4 !text-[14px]">Open full page <ArrowRight size={14} /></Link>
        </span>
      </div>

      {/* Every hero stays mounted so switching is instant; only the active one is shown. */}
      <div className="relative bg-bg">
        {slides.map((x, k) => (
          <div key={x.n} role="group" aria-roledescription="slide" aria-label={`Sample ${x.n}: ${x.name}`} hidden={k !== i}>
            {x.hero}
          </div>
        ))}
      </div>

      <div className="container-x flex justify-center gap-2 py-5">
        {slides.map((x, k) => (
          <button key={x.n} onClick={() => setI(k)} aria-label={`Show sample ${x.n}`} aria-current={k === i}
            className={`h-2.5 rounded-full transition-all ${k === i ? "w-8 bg-brand" : "w-2.5 bg-line hover:bg-dim"}`} />
        ))}
      </div>
    </section>
  );
}
