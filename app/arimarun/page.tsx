import type { Metadata } from "next";
import { Container, Globe, KeyRound, LayoutTemplate, PackageOpen, RefreshCw, Receipt, Scale, Split, Cpu } from "lucide-react";
import { CtaBand, Feature, PageHero, Section, Terminal } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "ArimaRun: Serverless Containers",
  description: "Bring your own container image, pull from a Docker registry or use our template registry. Runs as a standalone container that scales with traffic, including to zero.",
  alternates: { canonical: "/arimarun" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "ArimaRun",
  applicationCategory: "DeveloperApplication",
  description: "Serverless container service: run your own image, a registry image or a template.",
  url: SITE.url + "/arimarun",
  publisher: { "@type": "Organization", name: "TechArima", url: SITE.url },
};

const F = [
  { icon: Container, title: "Bring your own image", text: "Deploy any container that listens on a port. No YAML required.", href: "/platform/deploy" },
  { icon: PackageOpen, title: "Pull from a Docker registry", text: "Point to an image in your registry and release it.", href: "/platform/deploy" },
  { icon: LayoutTemplate, title: "Template registry", text: "Start from ready-made templates for common apps and AI model servers.", href: "/platform/deploy" },
  { icon: Scale, title: "Scale to zero", text: "Pay only while serving traffic, and scale up when it spikes.", href: "/platform/scale" },
  { icon: Split, title: "Revisions and rollouts", text: "Roll back instantly and split traffic for safe releases.", href: "/platform/deploy" },
  { icon: Globe, title: "HTTPS and domains", text: "Automatic certificates and your own custom domains.", href: "/platform/secure" },
  { icon: KeyRound, title: "Secrets and config", text: "Manage environment variables and secrets per service.", href: "/platform/secure" },
  { icon: Cpu, title: "Models and containers", text: "Run a model server in a container and get an OpenAI-compatible endpoint.", href: "/solutions/models" },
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
        title={<>Serverless containers, <span className="grad-text">bring any image.</span></>}
        text="Bring your own container image, pull one from a Docker registry or start from our template registry. ArimaRun runs it as a standalone container with a secure URL that scales with traffic, including to zero."
      >
        <Terminal
          title="arimarun"
          lines={[
            { t: "cmd", s: "arimarun deploy --image registry.example.com/acme/shop:1.0" },
            { t: "out", s: "Pulling image from your registry ..." },
            { t: "out", s: "Rolling out revision shop-00012 ..." },
            { t: "ok", s: "https://shop-acme.cloudobby.com  (min 0, max 10)" },
          ]}
        />
      </PageHero>
      <Section eyebrow="Capabilities" title="The Cloud Run workflow, as a service.">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {F.map((f) => <Feature key={f.title} item={f} />)}
        </div>
      </Section>
      <Section eyebrow="Familiar" title="If you know Cloud Run, you know ArimaRun." intro="Same mental model: a container in, an autoscaling URL out. ArimaRun is part of the ArimaLite platform.">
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
      <CtaBand title="Ship your container with ArimaRun." text="We are onboarding early users now. Tell us what you want to run." />
    </>
  );
}
