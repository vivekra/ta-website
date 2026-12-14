import Link from "next/link";
import { ArrowRight, Cloud, Network, ServerCog } from "lucide-react";
import { ProductFacts } from "@/components/Hero";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { HERO_SLIDES } from "@/components/home/HeroSlides";
import { Badge, CtaBand, Feature, IconBox, Section } from "@/components/ui";
import { AI_CAPS, HORIZON, PRODUCTS, SOLUTIONS, SUITE } from "@/lib/site";

export default function Home() {
  return (
    <>
      <HeroCarousel slides={HERO_SLIDES.map((s, k) => ({ name: s.name, node: s.render(k === 0) }))} />
      <ProductFacts />

      <Section id="ai" eyebrow="AI deployment" title="From model to production endpoint." intro="Pick a model, pick a runtime, get an OpenAI-compatible endpoint. This is what we are building with our pilot teams, and every row shows its real status.">
        <div className="overflow-hidden rounded-[4px] border border-line">
          <table className="w-full text-left text-[15px]">
            <thead className="bg-panel text-[12px] uppercase tracking-wider text-dim">
              <tr><th className="p-4">Capability</th><th className="p-4">What you get</th><th className="hidden p-4 md:table-cell">Status</th></tr>
            </thead>
            <tbody>
              {AI_CAPS.map((c) => (
                <tr key={c.title} className="border-t border-line align-top">
                  <td className="p-4 font-semibold"><span className="flex items-center gap-3"><c.icon size={18} className="shrink-0 text-brand-text" aria-hidden />{c.title}</span></td>
                  <td className="p-4 text-dim">{c.what}<span className="mt-2 block md:hidden">{c.status === "Early access" ? <Badge>{c.status}</Badge> : <span className="text-[11px] font-semibold uppercase tracking-wider text-dim">{c.status}</span>}</span></td>
                  <td className="hidden whitespace-nowrap p-4 md:table-cell">{c.status === "Early access" ? <Badge>{c.status}</Badge> : <span className="text-[11px] font-semibold uppercase tracking-wider text-dim">{c.status}</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Link href="/solutions/models" className="link-arrow mt-8">AI model hosting <ArrowRight size={14} /></Link>
      </Section>

      <Section eyebrow="Run it where it belongs" title="Your GPUs, your cloud, or ours." intro="Most teams already have some infrastructure. ArimaLite deploys onto it instead of making you move.">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            [ServerCog, "Bring your own servers", "Install one lightweight agent on a VPS or GPU server you own. It connects out to ArimaLite, so you open no inbound ports.", "Early access"],
            [Cloud, "Managed by us", "No infrastructure yet? Run on capacity we operate and move to your own later without changing how you deploy.", "Early access"],
            [Network, "Your Kubernetes or cloud", "Deploy into an isolated namespace on your own cluster or cloud account, with networking you control.", "Planned"],
          ].map(([Icon, t, d, st]) => {
            const I = Icon as typeof Cloud;
            return (
              <div key={t as string} className="card">
                <div className="flex items-center justify-between">
                  <IconBox icon={I} />
                  {st === "Early access" ? <Badge>Early access</Badge> : <span className="text-[11px] font-semibold uppercase tracking-wider text-dim">{st as string}</span>}
                </div>
                <h3 className="mt-5 text-[19px] font-semibold tracking-tight">{t as string}</h3>
                <p className="mt-2 text-[15px] text-dim">{d as string}</p>
              </div>
            );
          })}
        </div>
      </Section>

      <Section eyebrow="Products" title="One control plane. Two ways to run." intro="ArimaLite is the control plane and developer portal. ArimaRun runs serverless containers and ArimaPods runs GPU workloads, both managed from the same console.">
        <div className="grid gap-5 md:grid-cols-3">
          {PRODUCTS.map((p) => (
            <Link key={p.href} href={p.href} className="card card-hover group flex flex-col !p-8">
              <div className="flex items-center justify-between">
                <IconBox icon={p.icon} />
                <Badge>{p.status}</Badge>
              </div>
              <h3 className="mt-8 text-[30px] font-semibold tracking-[-0.025em]">{p.title}</h3>
              <p className="mt-1 text-[15px] font-medium text-brand-text">{p.kind}</p>
              <p className="mt-4 flex-1 text-[17px] leading-snug text-dim">{p.text}</p>
              <span className="link-arrow mt-8">Learn more <ArrowRight size={14} className="transition group-hover:translate-x-1" /></span>
            </Link>
          ))}
        </div>
      </Section>

      <Section eyebrow="The platform" title="Everything an AI deployment needs." intro="A complete suite behind both products, so you do not stitch tools together.">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SUITE.map((s) => <Feature key={s.title} item={s} />)}
        </div>
        <Link href="/platform" className="link-arrow mt-8">Explore the platform <ArrowRight size={14} /></Link>
      </Section>

      <Section eyebrow="Solutions" title="Built for how teams actually work.">
        <div className="grid gap-x-10 gap-y-2 md:grid-cols-2">
          {SOLUTIONS.map((s) => (
            <Link key={s.title} href={s.href} className="group flex items-start gap-4 border-t border-line py-6">
              <IconBox icon={s.icon} />
              <span className="flex-1">
                <span className="block text-[19px] font-semibold tracking-tight">{s.title}</span>
                <span className="mt-1 block text-[15px] text-dim">{s.text}</span>
              </span>
              <ArrowRight size={18} className="mt-3 text-dim transition group-hover:translate-x-1 group-hover:text-brand-text" />
            </Link>
          ))}
        </div>
      </Section>

      <Section eyebrow="Roadmap" title="Open by design, so the future fits." intro="Every target is an adapter: clouds, clusters, servers and accelerators plug in without changing how you deploy. New technology becomes a new adapter, not a rewrite.">
        <div className="grid gap-5 md:grid-cols-3">
          {HORIZON.map((h) => (
            <div key={h.title} className="card border-dashed">
              <div className="flex items-center justify-between">
                <IconBox icon={h.icon} />
                <span className="text-[11px] font-semibold uppercase tracking-wider text-dim">Roadmap</span>
              </div>
              <h3 className="mt-5 text-[19px] font-semibold tracking-tight">{h.title}</h3>
              <p className="mt-2 text-[15px] text-dim">{h.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <CtaBand pilot title="See it on your workload." text="We are working closely with a small number of AI startups and software teams. Book a short call and a demo, and we will set up a technical pilot on your own deployment." />
    </>
  );
}
