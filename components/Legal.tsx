import type { ReactNode } from "react";

export type LegalSection = { h: string; body: ReactNode[] };

/** Shared layout for Privacy and Terms: heading, intro, then numbered text sections. */
export function LegalPage({ eyebrow, title, intro, sections, note }: { eyebrow: string; title: string; intro: string; sections: LegalSection[]; note?: string }) {
  return (
    <>
      <section className="container-x border-b border-line pb-12 pt-16 md:pt-24">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 text-[40px] font-semibold leading-[1.04] tracking-[-0.03em] md:text-[60px]">{title}</h1>
        <p className="mt-6 max-w-2xl text-[19px] leading-snug text-dim">{intro}</p>
      </section>
      <section className="container-x grid gap-12 py-14 lg:grid-cols-[220px_1fr]">
        <nav aria-label="On this page" className="hidden lg:block">
          <ul className="sticky top-24 space-y-2 border-l border-line pl-4 text-[14px]">
            {sections.map((s, i) => (
              <li key={s.h}><a href={`#s${i + 1}`} className="text-dim hover:text-ink">{s.h}</a></li>
            ))}
          </ul>
        </nav>
        <div className="max-w-2xl">
          {sections.map((s, i) => (
            <section key={s.h} id={`s${i + 1}`} className="scroll-mt-24 border-b border-line py-8 first:pt-0 last:border-0">
              <h2 className="text-[24px] font-semibold tracking-tight"><span className="mr-3 text-brand-text">{String(i + 1).padStart(2, "0")}</span>{s.h}</h2>
              {s.body.map((p, j) => <p key={j} className="mt-4 text-[16px] leading-relaxed text-dim">{p}</p>)}
            </section>
          ))}
          {note && <p className="mt-6 text-[13px] text-dim">{note}</p>}
        </div>
      </section>
    </>
  );
}
