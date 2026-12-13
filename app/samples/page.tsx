import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SAMPLES } from "@/components/samples/shared";

export const metadata: Metadata = { title: "Homepage samples", robots: { index: false, follow: false } };

/** Index of the five homepage samples, for internal review only. */
export default function Samples() {
  return (
    <section className="container-x py-20">
      <p className="eyebrow">Internal review</p>
      <h1 className="mt-4 text-[40px] font-semibold tracking-[-0.03em] md:text-[56px]">Five homepage samples</h1>
      <p className="mt-4 max-w-2xl text-[18px] text-dim">
        Each sample takes the review feedback from a different angle. All of them use the new headline direction, honest status labels, a Request a demo call to action and a clearly marked roadmap.
      </p>
      <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SAMPLES.map((s) => (
          <li key={s.n}>
            <Link href={`/samples/${s.n}`} className="card card-hover group flex h-full flex-col">
              <span className="font-mono text-[13px] text-accent">Sample {s.n}</span>
              <span className="mt-2 text-[22px] font-semibold tracking-tight">{s.name}</span>
              <span className="mt-2 flex-1 text-[15px] text-dim">{s.note}</span>
              <span className="link-arrow mt-6">Open <ArrowRight size={14} className="transition group-hover:translate-x-1" /></span>
            </Link>
          </li>
        ))}
        <li>
          <Link href="/" className="card card-hover group flex h-full flex-col border-dashed">
            <span className="font-mono text-[13px] text-dim">Current</span>
            <span className="mt-2 text-[22px] font-semibold tracking-tight">Homepage in PR 1</span>
            <span className="mt-2 flex-1 text-[15px] text-dim">The version already updated from the first round of feedback.</span>
            <span className="link-arrow mt-6">Open <ArrowRight size={14} /></span>
          </Link>
        </li>
      </ol>
    </section>
  );
}
