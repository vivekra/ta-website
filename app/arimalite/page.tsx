import type { Metadata } from "next";
import { Bot, Cpu, Gauge, GitBranch, HardDrive, Layers, Network, ServerCog, ShieldCheck } from "lucide-react";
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
  { icon: Cpu, title: "Model serving", text: "Host open-weight and custom models on GPU or CPU with an OpenAI-compatible API your apps can call.", href: "/solutions/models" },
  { icon: Bot, title: "Agent deployment", text: "Run AI agents and voice or chat assistants as managed, always-on services.", href: "/solutions/agents" },
  { icon: Layers, title: "Apps with AI inside", text: "Deploy the application around the model too, on the same platform.", href: "/solutions/apps" },
  { icon: Gauge, title: "Autoscaling", text: "Scale replicas with demand and keep GPU spend under control.", href: "/platform/scale" },
  { icon: Network, title: "Bring your own compute", text: "Target DigitalQ, public clouds, your Kubernetes cluster or your own servers.", href: "/platform/connect" },
  { icon: ShieldCheck, title: "Private by design", text: "Keep models and data in the environment you choose, including your own.", href: "/solutions/private" },
  { icon: ServerCog, title: "One agent on your server", text: "Install one agent on a VPS or GPU machine you already own and it becomes a deployment target.", href: "/platform/connect" },
  { icon: GitBranch, title: "Git deploy, SSL, monitoring", text: "Deploy apps from Git with SSL, logs and backups out of the box.", href: "/platform/observe" },
  { icon: HardDrive, title: "Rent out idle GPUs", text: "Optional: list spare GPU capacity as a host and earn from hardware that would sit idle.", href: "/contact" },
];

const GPUS = [
  { tier: "80 GB and above", models: "H200, H100, A100", use: "Large models and long training jobs" },
  { tier: "48 GB", models: "L40S, RTX A6000", use: "Mid-size models and fine-tuning" },
  { tier: "24 GB", models: "RTX 4090, RTX 3090, L4", use: "Small models, image work and prototypes" },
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
      <Section eyebrow="GPU options" title="Choose the GPU that fits the job." intro="Indicative GPUs we plan to offer. Availability depends on supply, and rates are shared when you request access. Spot capacity can be reclaimed, so use dedicated capacity for production.">
        <div className="grid gap-5 md:grid-cols-3">
          {GPUS.map((g) => (
            <div key={g.tier} className="card">
              <p className="eyebrow">{g.tier}</p>
              <h3 className="mt-3 text-[22px] font-semibold tracking-tight">{g.models}</h3>
              <p className="mt-2 text-[15px] text-dim">{g.use}</p>
              <p className="mt-4 text-[13px] font-semibold uppercase tracking-wider text-dim">Spot and dedicated: on request</p>
            </div>
          ))}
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
