import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { Badge, IconBox, PilotButton } from "@/components/ui";
import { HORIZON, type Item } from "@/lib/site";

/**
 * Homepage samples: alternative homepages built from the two website reviews.
 * Preview only (noindex, not in the sitemap). Delete the ones not chosen before launch.
 */
export const SAMPLES = [
  { n: 1, name: "AI first", note: "Leads with the model-to-endpoint flow and the AI capability table." },
  { n: 2, name: "User journey", note: "Organised around Connect, Deploy, Operate and Govern." },
  { n: 3, name: "Console tour", note: "Shows what the product looks like, screen by screen." },
  { n: 4, name: "Enterprise trust", note: "Leads with architecture, security, governance and a compatibility matrix." },
  { n: 5, name: "Developer pilot", note: "Code-first, aimed at AI startups and software teams joining the pilot." },
  { n: 6, name: "Problem-led story", note: "Follows Kissflow's story structure: promise, one scenario, the prototype trap, the better way, proof." },
  { n: 7, name: "Developer platform", note: "Follows RunPod's structure: lifecycle, one flow, use cases, workload fit, GPUs, FAQ. Positioned on your own infrastructure." },
];

/**
 * Capability status. Keep it honest: "Early access" only for what pilot users can use today,
 * "Planned" for everything else. These are best guesses and must be confirmed by the product team.
 */
export type Status = "Early access" | "Planned";

export function StatusTag({ s }: { s: Status }) {
  return s === "Early access" ? (
    <Badge>Early access</Badge>
  ) : (
    <span className="inline-flex items-center rounded-[2px] border border-line px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.12em] text-dim">Planned</span>
  );
}

export function SampleBar({ n }: { n: number }) {
  return (
    <div className="border-b border-line bg-panel">
      <div className="container-x flex flex-wrap items-center gap-x-4 gap-y-2 py-3 text-[13px]">
        <span className="font-semibold uppercase tracking-[0.14em] text-accent">Homepage sample {n} of {SAMPLES.length}</span>
        <span className="text-dim">{SAMPLES[n - 1].note}</span>
        <span className="ml-auto flex gap-1">
          {SAMPLES.map((s) => (
            <Link key={s.n} href={`/samples/${s.n}`} aria-current={s.n === n ? "page" : undefined}
              className={`inline-flex h-8 min-w-8 items-center justify-center rounded-[3px] border px-2 font-semibold ${s.n === n ? "border-brand bg-brand text-white" : "border-line hover:border-brand"}`}>
              {s.n}
            </Link>
          ))}
          <Link href="/samples" className="ml-2 inline-flex h-8 items-center px-2 font-semibold text-brand-text hover:underline">All</Link>
        </span>
      </div>
    </div>
  );
}

/** Secondary CTA: docs do not exist yet, so this goes to how it works on the platform page. */
export function HowItWorksLink({ href = "/platform" }: { href?: string }) {
  return <Link href={href} className="btn btn-ghost">See how it works <ArrowRight size={16} /></Link>;
}

export function HeroBlock({ eyebrow, title, text, aside }: { eyebrow: string; title: ReactNode; text: string; aside?: ReactNode }) {
  return (
    <section className="border-b border-line">
      <div className={`container-x grid items-center gap-12 pb-16 pt-14 md:pt-20 ${aside ? "lg:grid-cols-[1.1fr_1fr]" : ""}`}>
        <div className="animate-rise">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-6 text-[44px] font-semibold leading-[1] tracking-[-0.035em] md:text-[72px]">{title}</h1>
          <p className="mt-7 max-w-xl text-[20px] leading-snug text-dim">{text}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <PilotButton />
            <HowItWorksLink />
          </div>
        </div>
        {aside}
      </div>
    </section>
  );
}

/** Roadmap: clearly planned, never shown as shipped. */
export function RoadmapStrip() {
  return (
    <section className="container-x py-16">
      <p className="eyebrow">Roadmap</p>
      <h2 className="mt-3 max-w-3xl text-[28px] font-semibold tracking-[-0.025em] md:text-[36px]">What we are exploring next.</h2>
      <p className="mt-3 max-w-2xl text-[16px] text-dim">These are directions, not features you can use today. Dates are not committed.</p>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {HORIZON.map((h: Item) => (
          <div key={h.title} className="card border-dashed">
            <div className="flex items-center justify-between"><IconBox icon={h.icon} /><StatusTag s="Planned" /></div>
            <h3 className="mt-5 text-[19px] font-semibold tracking-tight">{h.title}</h3>
            <p className="mt-2 text-[15px] text-dim">{h.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/** A small, honest footnote used on every sample. */
export function HonestyNote() {
  return (
    <p className="container-x pb-4 text-[13px] text-dim">
      Status labels show what pilot users can use today (Early access) and what is not built yet (Planned). Terminal and console views are illustrative. We do not hold SOC 2, ISO 27001 or PCI DSS certification.
    </p>
  );
}
