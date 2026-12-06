import type { Metadata } from "next";
import { Bot, Cpu, Gauge, Layers, Network, ShieldCheck } from "lucide-react";
import { CtaBand, Feature, PageHero, Section, Terminal } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "ArimaLite: AI Deployment Platform",
  description: "Deploy AI models, agents and apps to GPU or CPU compute from one control plane. On your cloud, a partner cloud or your own servers.",
  alternates: { canonical: "/arimalite" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "ArimaLite",
  applicationCategory: "DeveloperApplication",
  description: "AI deployment platform for models, agents and applications.",
  url: SITE.url + "/arimalite",
  publisher: { "@type": "Organization", name: "TechArima", url: SITE.url },
};

const F = [
  { icon: Cpu, title: "Model serving", text: "Host open-weight and custom models on GPU or CPU with an API your apps can call.", href: "" },
  { icon: Bot, title: "Agent deployment", text: "Run AI agents and voice or chat assistants as managed, always-on services.", href: "" },
  { icon: Layers, title: "Apps with AI inside", text: "Deploy the application around the model too, on the same platform.", href: "" },
  { icon: Gauge, title: "Autoscaling", text: "Scale replicas with demand and keep GPU spend under control.", href: "" },
  { icon: Network, title: "Bring your own compute", text: "Target DigitalQ, public clouds, your Kubernetes cluster or your own servers.", href: "" },
  { icon: ShieldCheck, title: "Private by design", text: "Keep models and data in the environment you choose, including your own.", href: "" },
];

export default function ArimaLite() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        deploy
        eyebrow="ArimaLite"
        badge="Early access"
        title={<>The <span className="grad-text">AI deployment</span> platform.</>}
        text="Take a model, an agent or an AI-powered app from your laptop to a production endpoint. Pick the compute, we handle serving, scaling and operations."
      >
        <Terminal
          title="arimalite"
          lines={[
            { t: "cmd", s: "arimalite serve --model llama-3-8b --gpu 1" },
            { t: "out", s: "Provisioning GPU on your chosen target ..." },
            { t: "out", s: "Loading weights, warming up ..." },
            { t: "ok", s: "OpenAI-compatible endpoint ready" },
            { t: "ok", s: "https://llm-acme.cloudobby.com/v1" },
          ]}
        />
      </PageHero>
      <Section eyebrow="Capabilities" title="Everything between it works and it is live.">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {F.map((f) => <Feature key={f.title} item={f} />)}
        </div>
      </Section>
      <Section eyebrow="How it works" title="Connect. Deploy. Operate.">
        <ol className="grid gap-5 md:grid-cols-3">
          {[
            ["1", "Connect compute", "Link a cloud account, a cluster or a server running the TechArima agent."],
            ["2", "Deploy", "Choose a model, agent or app, set resources, and release it to the target you picked."],
            ["3", "Operate", "Watch health and usage, roll out new versions and scale from one place."],
          ].map(([n, t, d]) => (
            <li key={t} className="card"><span className="text-[40px] font-semibold text-accent">{n}</span><h3 className="mt-2 text-[19px] font-semibold">{t}</h3><p className="mt-2 text-[15px] text-dim">{d}</p></li>
          ))}
        </ol>
      </Section>
      <CtaBand deploy title="Deploy your first model with ArimaLite." text="We are onboarding early users now. Tell us your model or use case." />
    </>
  );
}
