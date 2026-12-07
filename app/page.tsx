import Link from "next/link";
import { ArrowRight, Bot, Globe, Workflow } from "lucide-react";
import { Hero } from "@/components/Hero";
import { Badge, CtaBand, Feature, IconBox, Section } from "@/components/ui";
import { HORIZON, PRODUCTS, SOLUTIONS, SUITE } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Hero />

      <section className="container-x py-20 md:py-28">
        <p className="eyebrow">Your own digital world</p>
        <h2 className="mt-4 max-w-3xl text-[36px] font-semibold leading-[1.05] tracking-[-0.03em] md:text-[56px]">
          Create your own <span className="grad-text">digital world.</span>
        </h2>
        <p className="mt-5 max-w-2xl text-[20px] leading-snug text-dim">
          Let automation do the repetitive work, let AI assist you along the way, and put what you build live on compute you choose.
        </p>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[
            [Workflow, "Automate", "Deploy, scale and roll back with one flow instead of manual steps."],
            [Bot, "AI assistance", "Models, agents and assistants run as managed services, and Arima AI helps you get started."],
            [Globe, "Your world, your compute", "Run on DigitalQ, public clouds, your Kubernetes cluster or your own servers."],
          ].map(([Icon, t, d]) => {
            const I = Icon as typeof Workflow;
            return (
              <div key={t as string} className="card">
                <IconBox icon={I} />
                <h3 className="mt-5 text-[19px] font-semibold tracking-tight">{t as string}</h3>
                <p className="mt-2 text-[15px] text-dim">{d as string}</p>
              </div>
            );
          })}
        </div>
      </section>

      <Section eyebrow="Products" title="Every AI workload. One platform." intro="ArimaLite is the platform. ArimaRun and ArimaPods are the ways to run on it: serverless containers and GPU pods. Choose what fits the workload.">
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

      <Section eyebrow="Built for tomorrow" title="Open by design, so the future fits." intro="Every target is an adapter: clouds, clusters, servers and accelerators plug in without changing how you deploy. New technology becomes a new adapter, not a rewrite.">
        <div className="grid gap-5 md:grid-cols-3">
          {HORIZON.map((h) => (
            <div key={h.title} className="card border-dashed">
              <div className="flex items-center justify-between">
                <IconBox icon={h.icon} />
                <span className="text-[11px] font-semibold uppercase tracking-wider text-dim">Exploring</span>
              </div>
              <h3 className="mt-5 text-[19px] font-semibold tracking-tight">{h.title}</h3>
              <p className="mt-2 text-[15px] text-dim">{h.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <CtaBand title="Build on what comes next." text="ArimaLite and ArimaRun are in early access and ArimaPods is coming soon. Tell us what you want to deploy and we will get you set up." />
    </>
  );
}
