import type { Metadata } from "next";
import { Container, GitBranch, Globe, KeyRound, RefreshCw, Receipt, Scale, Split, Cpu } from "lucide-react";
import { CtaBand, Feature, PageHero, Section, Terminal } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "ArimaRun: Managed Kubernetes and Container Deployment",
  description: "Deploy a container image or Git repo and get an autoscaling HTTPS service. Cloud Run simplicity on managed Kubernetes.",
  alternates: { canonical: "/arimarun" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "ArimaRun",
  applicationCategory: "DeveloperApplication",
  description: "Managed Kubernetes and container deployment service.",
  url: SITE.url + "/arimarun",
  publisher: { "@type": "Organization", name: "TechArima", url: SITE.url },
};

const F = [
  { icon: Container, title: "Docker in, service out", text: "Deploy any container that listens on a port. No YAML required.", href: "/platform/deploy" },
  { icon: GitBranch, title: "Deploy from Git", text: "Connect a repository and ship on every push.", href: "/platform/deploy" },
  { icon: Scale, title: "Autoscaling to zero", text: "Pay only while serving traffic, and scale up when it spikes.", href: "/platform/scale" },
  { icon: Split, title: "Revisions and rollouts", text: "Roll back instantly and split traffic for safe releases.", href: "/platform/deploy" },
  { icon: Globe, title: "HTTPS and domains", text: "Automatic certificates and your own custom domains.", href: "/platform/secure" },
  { icon: KeyRound, title: "Secrets and config", text: "Manage environment variables and secrets per service.", href: "/platform/secure" },
  { icon: Cpu, title: "Models or containers", text: "Deploy an LLM or your own container and get an OpenAI-compatible endpoint.", href: "/solutions/models" },
  { icon: RefreshCw, title: "Automatic restart", text: "If a node fails, the workload restarts on another node, so you ship the app, not the infrastructure.", href: "/platform/scale" },
  { icon: Receipt, title: "Pay for what is delivered", text: "Billed by usage, with no long-term commitment. Early access is open with no minimums.", href: "/contact" },
];

const MAP = [
  ["Service", "A container that serves HTTP requests"],
  ["Revision", "An immutable snapshot of each deploy"],
  ["Traffic split", "Send a percentage of requests to a revision"],
  ["Scale to zero", "No traffic, no running instances"],
  ["Secrets and env", "Configuration injected at runtime"],
];

export default function ArimaRun() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        eyebrow="ArimaRun"
        badge="Early access"
        title={<>Containers in production, <span className="grad-text">without the cluster work.</span></>}
        text="Give ArimaRun a container image or a Git repo. Get a secure URL that scales with traffic. Underneath is managed Kubernetes that you can own."
      >
        <Terminal
          title="arimarun"
          lines={[
            { t: "cmd", s: "arimarun deploy --git github.com/acme/shop" },
            { t: "out", s: "Building image from Dockerfile ..." },
            { t: "out", s: "Rolling out revision shop-00012 ..." },
            { t: "ok", s: "https://shop-acme.cloudobby.com  (min 0, max 10)" },
          ]}
        />
      </PageHero>
      <Section eyebrow="Capabilities" title="The Cloud Run workflow, on Kubernetes.">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {F.map((f) => <Feature key={f.title} item={f} />)}
        </div>
      </Section>
      <Section eyebrow="Familiar" title="If you know Cloud Run, you know ArimaRun." intro="Same mental model. The engine is Kubernetes, and you choose where it runs.">
        <div className="overflow-hidden rounded-2xl border border-line">
          <table className="w-full text-left text-[15px]">
            <thead className="bg-panel text-[12px] uppercase tracking-wider text-dim">
              <tr><th className="p-4">Concept</th><th className="p-4">In ArimaRun</th></tr>
            </thead>
            <tbody>
              {MAP.map(([a, b]) => (
                <tr key={a} className="border-t border-line"><td className="p-4 font-medium">{a}</td><td className="p-4 text-dim">{b}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <Section eyebrow="Managed Kubernetes" title="Need more than a single service?" intro="Run a full managed Kubernetes cluster when you outgrow simple services, or attach your own cluster and let ArimaRun manage deployments on it." />
      <CtaBand title="Ship your container with ArimaRun." text="We are onboarding early users now. Tell us what you want to run." />
    </>
  );
}
