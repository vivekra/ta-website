import type { Metadata } from "next";
import { Boxes, Cpu, GitBranch, HardDrive, Container, Gauge, Network, ServerCog, ShieldCheck } from "lucide-react";
import { CtaBand, Feature, PageHero, Section, Terminal } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "ArimaLite: AI and application deployment control plane",
  description: "Deploy apps, APIs and AI services from Git source or a Docker image on our cloud or your own server. ArimaLite is the platform that ArimaRun and ArimaPods run on.",
  alternates: { canonical: "/arimalite" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "ArimaLite",
  applicationCategory: "DeveloperApplication",
  description: "Deployment platform for apps, APIs and AI services, from Git source or Docker images.",
  url: SITE.url + "/arimalite",
  publisher: { "@type": "Organization", name: "TechArima", url: SITE.url },
};

const F = [
  { icon: GitBranch, title: "Deploy from source", text: "Connect a Git repo with a Node.js, Express or Python app and ship on every push, with SSL, logs and backups.", href: "/platform/deploy" },
  { icon: Container, title: "Deploy from a Docker image", text: "Bring an image from your registry or ours and release it with one command.", href: "/platform/deploy" },
  { icon: ServerCog, title: "Bring your own server", text: "Install one agent on a VPS or GPU machine you already own and it becomes a deployment target.", href: "/platform/connect" },
  { icon: Boxes, title: "Serverless containers", text: "Run workloads as scale-to-zero containers with ArimaRun.", href: "/arimarun" },
  { icon: Cpu, title: "GPU pods", text: "Rent GPU capacity as a container you control with ArimaPods.", href: "/arimapods" },
  { icon: Gauge, title: "Autoscaling", text: "Scale with demand and keep spend under control.", href: "/platform/scale" },
  { icon: Network, title: "Your choice of compute", text: "Target public clouds such as AWS and Google Cloud, partner clouds such as DigitalQ, your Kubernetes cluster or your own servers.", href: "/platform/connect" },
  { icon: ShieldCheck, title: "Private by design", text: "Keep apps, models and data in the environment you choose, including your own.", href: "/solutions/private" },
  { icon: HardDrive, title: "Rent out idle GPUs", text: "Optional: list spare GPU capacity as a host and earn from hardware that would sit idle.", href: "/contact" },
];

export default function ArimaLite() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        deploy
        eyebrow="ArimaLite"
        badge="Early access"
        title={<>One control plane for <span className="grad-text">AI and applications.</span></>}
        text="Deploy web apps, APIs, AI models and inference services from Git source or a Docker image, on our cloud or your own servers, and manage them all from one developer portal. ArimaRun and ArimaPods run on it."
      >
        <Terminal
          title="arimalite"
          lines={[
            { t: "cmd", s: "arimalite deploy --git github.com/acme/api" },
            { t: "out", s: "Detected Node.js (Express). Building ..." },
            { t: "out", s: "Provisioning on your chosen target ..." },
            { t: "ok", s: "Live with SSL" },
            { t: "ok", s: "https://api.acme.example.com" },
          ]}
        />
      </PageHero>
      <Section eyebrow="Capabilities" title="Everything between it works and it is live.">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {F.map((f) => <Feature key={f.title} item={f} />)}
        </div>
      </Section>
      <Section eyebrow="One platform" title="Pick how each workload runs." intro="ArimaLite is the control plane. The same console deploys to either runtime.">
        <div className="grid gap-5 md:grid-cols-2">
          <a href="/arimarun" className="card card-hover"><p className="eyebrow">ArimaRun</p><h3 className="mt-3 text-[22px] font-semibold tracking-tight">Serverless containers</h3><p className="mt-2 text-[15px] text-dim">Image or registry in, HTTPS service out. Scales to zero when idle.</p></a>
          <a href="/arimapods" className="card card-hover"><p className="eyebrow">ArimaPods</p><h3 className="mt-3 text-[22px] font-semibold tracking-tight">GPU pods</h3><p className="mt-2 text-[15px] text-dim">A GPU container you control for training, fine-tuning and always-on work. Coming soon.</p></a>
        </div>
      </Section>
      <Section eyebrow="How it works" title="Connect. Deploy. Operate.">
        <ol className="grid gap-5 md:grid-cols-3">
          {[
            ["1", "Connect compute", "Use our cloud, or link a cloud account, a cluster or a server running the TechArima agent."],
            ["2", "Deploy", "Point to a Git repo or a Docker image, set resources, and release it to the target you picked."],
            ["3", "Operate", "Watch health and usage, roll out new versions and scale from one place."],
          ].map(([n, t, d]) => (
            <li key={t} className="card"><span className="text-[40px] font-semibold text-accent">{n}</span><h3 className="mt-2 text-[19px] font-semibold">{t}</h3><p className="mt-2 text-[15px] text-dim">{d}</p></li>
          ))}
        </ol>
      </Section>
      <CtaBand deploy title="Deploy your first app with ArimaLite." text="We are onboarding early users now. Tell us what you want to run." />
    </>
  );
}
