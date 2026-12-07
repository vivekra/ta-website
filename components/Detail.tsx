import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { CtaBand, DeployButton, IconBox, PageHero, Section, TalkButton } from "./ui";
import { PRODUCTS, type Item } from "@/lib/site";
import type { Detail } from "@/lib/content";
import { SolutionArt, SOLUTION_ART_SLUGS } from "./SolutionArt";
import { ModelSources } from "./ModelSources";

/** Lower-case the first letter for use mid-sentence, but keep acronyms such as "AI" intact. */
const lowerFirst = (t: string) => t.replace(/^[A-Z](?![A-Z])/, (c) => c.toLowerCase());

/** Shared template for solution and platform detail pages. */
export function DetailPage({ kind, detail, item, siblings }: { kind: "Solution" | "Platform"; detail: Detail; item: Item; siblings: Item[] }) {
  const base = kind === "Solution" ? "/solutions" : "/platform";
  const products = PRODUCTS.filter((p) => detail.products.includes(p.href.slice(1) as "arimalite" | "arimarun" | "arimapods"));
  return (
    <>
      <div className="container-x pt-8">
        <Link href={base} className="link-arrow !text-[14px]"><ArrowLeft size={14} /> All {kind === "Solution" ? "solutions" : "platform capabilities"}</Link>
      </div>
      <PageHero eyebrow={kind} title={detail.title} text={detail.lead}>
        {kind === "Solution" && SOLUTION_ART_SLUGS.includes(detail.slug) ? <SolutionArt slug={detail.slug} className="h-auto w-full max-w-[520px] justify-self-end" /> : undefined}
      </PageHero>

      <Section eyebrow="What you get" title="Built for this job.">
        <div className="grid gap-5 md:grid-cols-2">
          {detail.get.map(([h, t]) => (
            <div key={h} className="card flex gap-4">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-[3px] bg-brand/10 text-brand-text"><Check size={16} /></span>
              <div>
                <h3 className="text-[19px] font-semibold tracking-tight">{h}</h3>
                <p className="mt-1 text-[15px] text-dim">{t}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {kind === "Solution" && detail.slug === "models" && <ModelSources />}
      <Section eyebrow="How it works" title="Three steps.">
        <ol className="grid gap-5 md:grid-cols-3">
          {detail.steps.map(([h, t], i) => (
            <li key={h} className="card">
              <span className="grad-text text-[44px] font-semibold leading-none">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-[19px] font-semibold">{h}</h3>
              <p className="mt-2 text-[15px] text-dim">{t}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section eyebrow="Works with" title="Delivered through our products.">
        <div className="grid gap-5 md:grid-cols-2">
          {products.map((p) => (
            <Link key={p.href} href={p.href} className="card card-hover group flex items-start gap-4">
              <IconBox icon={p.icon} />
              <span className="flex-1">
                <span className="block text-[19px] font-semibold">{p.title}</span>
                <span className="block text-[14px] text-brand-text">{p.kind}</span>
                <span className="mt-2 block text-[15px] text-dim">{p.text}</span>
              </span>
              <ArrowRight size={18} className="mt-1 text-dim transition group-hover:translate-x-1 group-hover:text-brand-text" />
            </Link>
          ))}
        </div>
      </Section>

      <section className="container-x pb-4">
        <p className="eyebrow">More {kind === "Solution" ? "solutions" : "capabilities"}</p>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {siblings.filter((s) => s.title !== item.title).map((s) => (
            <Link key={s.href} href={s.href} className="inline-flex min-h-[40px] items-center gap-2 rounded-[3px] border border-line px-4 text-[14px] hover:bg-panel">
              <s.icon size={14} className="text-brand-text" /> {s.title}
            </Link>
          ))}
        </div>
      </section>

      <CtaBand title={`Talk to us about ${lowerFirst(detail.title)}.`} text="Describe your workload and ArimaAI or our team will suggest a setup." />
    </>
  );
}

export { DeployButton, TalkButton };
