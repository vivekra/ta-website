import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { SAMPLES } from "@/components/samples/shared";
import { HeroSlider } from "@/components/samples/HeroSlider";
import { Hero1 } from "@/components/samples/Sample1";
import { Hero2 } from "@/components/samples/Sample2";
import { Hero3 } from "@/components/samples/Sample3";
import { Hero4 } from "@/components/samples/Sample4";
import { Hero5 } from "@/components/samples/Sample5";
import { Hero6 } from "@/components/samples/Sample6";
import { Hero7 } from "@/components/samples/Sample7";

export const metadata: Metadata = { title: "Homepage samples", robots: { index: false, follow: false } };

const HEROES: Record<number, () => React.JSX.Element> = { 1: Hero1, 2: Hero2, 3: Hero3, 4: Hero4, 5: Hero5, 6: Hero6, 7: Hero7 };

/** A desktop-width hero shrunk to fit a card, so all first sections can be compared at a glance. */
function Thumb({ children }: { children: ReactNode }) {
  return (
    <div aria-hidden className="pointer-events-none relative h-[190px] overflow-hidden border-b border-line bg-bg" inert>
      <div className="absolute left-0 top-0 w-[1280px] origin-top-left scale-[0.29]">{children}</div>
    </div>
  );
}

/** Index of the five homepage samples, for internal review only. */
export default function Samples() {
  return (
    <>
      <section className="container-x pb-10 pt-16">
        <p className="eyebrow">Internal review</p>
        <h1 className="mt-4 text-[40px] font-semibold tracking-[-0.03em] md:text-[56px]">Homepage samples</h1>
        <p className="mt-4 max-w-2xl text-[18px] text-dim">
          Flip through the first section of each sample below, or use the arrow keys. Every sample uses honest status labels, a Request a demo call to action and a clearly marked roadmap.
        </p>
      </section>

      <HeroSlider slides={SAMPLES.map((s) => { const H = HEROES[s.n]; return { ...s, hero: <H /> }; })} />

      <section className="container-x py-16">
        <h2 className="text-[28px] font-semibold tracking-[-0.025em]">All first sections at a glance</h2>
        <ol className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SAMPLES.map((s) => {
            const H = HEROES[s.n];
            return (
              <li key={s.n} className="group relative flex flex-col overflow-hidden rounded-[4px] border border-line bg-panel transition-colors hover:border-brand">
                <Thumb><H /></Thumb>
                <div className="flex flex-1 flex-col p-5">
                  <span className="font-mono text-[13px] text-accent">Sample {s.n}</span>
                  <span className="mt-1 text-[20px] font-semibold tracking-tight">{s.name}</span>
                  <span className="mt-1 flex-1 text-[14px] text-dim">{s.note}</span>
                  {/* The link stretches over the whole card; the thumbnail stays outside it so links never nest. */}
                  <Link href={`/samples/${s.n}`} className="link-arrow mt-4 after:absolute after:inset-0 after:content-['']">
                    Open full page <ArrowRight size={14} className="transition group-hover:translate-x-1" />
                  </Link>
                </div>
              </li>
            );
          })}
          <li>
            <Link href="/" className="card card-hover group flex h-full flex-col border-dashed">
              <span className="font-mono text-[13px] text-dim">Current</span>
              <span className="mt-2 text-[20px] font-semibold tracking-tight">Homepage in PR 1</span>
              <span className="mt-2 flex-1 text-[14px] text-dim">The version already updated from the first round of feedback.</span>
              <span className="link-arrow mt-6">Open <ArrowRight size={14} /></span>
            </Link>
          </li>
        </ol>
      </section>
    </>
  );
}
