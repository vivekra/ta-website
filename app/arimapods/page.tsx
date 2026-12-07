import type { Metadata } from "next";
import { Container, Cpu, Database, Gauge, LayoutTemplate, Receipt, TerminalSquare } from "lucide-react";
import { CtaBand, Feature, PageHero, Section, Terminal } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "ArimaPods: GPU Pods",
  description: "Rent a GPU as a container you control, with SSH, Jupyter or an HTTP endpoint. Spot or dedicated, billed by usage. Coming soon.",
  alternates: { canonical: "/arimapods" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "ArimaPods",
  applicationCategory: "DeveloperApplication",
  description: "GPU pods: rent a GPU as a container with SSH, Jupyter or an HTTP endpoint.",
  url: SITE.url + "/arimapods",
  publisher: { "@type": "Organization", name: "TechArima", url: SITE.url },
};

const F = [
  { icon: Cpu, title: "Pick a GPU", text: "Choose the GPU that fits the job, from 24 GB cards to 80 GB and above.", href: "" },
  { icon: Container, title: "Bring your own Docker image", text: "Run your own image, or start from a template.", href: "/arimarun" },
  { icon: LayoutTemplate, title: "Templates", text: "Start from common AI setups such as PyTorch, Jupyter or a model server.", href: "" },
  { icon: TerminalSquare, title: "SSH, Jupyter or HTTP", text: "Reach your pod the way your workflow needs.", href: "" },
  { icon: Database, title: "Persistent volumes", text: "Keep datasets and checkpoints between runs.", href: "" },
  { icon: Gauge, title: "Spot or dedicated", text: "Spot is cheaper but can be reclaimed. Dedicated is for production.", href: "" },
  { icon: Receipt, title: "Billed by usage", text: "No long-term commitment. Early access is open with no minimums.", href: "/contact" },
];

const GPUS = [
  { tier: "80 GB and above", models: "H200, H100, A100", use: "Large models and long training jobs" },
  { tier: "48 GB", models: "L40S, RTX A6000", use: "Mid-size models and fine-tuning" },
  { tier: "24 GB", models: "RTX 4090, RTX 3090, L4", use: "Small models, image work and prototypes" },
];

export default function ArimaPods() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        eyebrow="ArimaPods"
        badge="Coming soon"
        title={<>GPUs as containers, <span className="grad-text">on demand.</span></>}
        text="Pick a GPU and a container image and get a running pod with SSH, Jupyter or an HTTP endpoint. For training, fine-tuning and workloads that need a GPU all the time. Part of the ArimaLite platform."
      >
        <Terminal
          title="arimapods"
          lines={[
            { t: "cmd", s: "arimapods create --gpu rtx-4090 --image pytorch" },
            { t: "out", s: "Finding capacity ..." },
            { t: "out", s: "Starting pod ..." },
            { t: "ok", s: "Pod ready: ssh and Jupyter enabled" },
          ]}
        />
      </PageHero>
      <Section eyebrow="Capabilities" title="A GPU you control.">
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
      <Section eyebrow="Pods or serverless" title="Which one do I need?">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="card"><h3 className="text-[19px] font-semibold">Use ArimaPods when</h3><p className="mt-2 text-[15px] text-dim">You train or fine-tune, work in a notebook, or serve a model that is busy all day and should never cold-start.</p></div>
          <a href="/arimarun" className="card card-hover"><h3 className="text-[19px] font-semibold">Use ArimaRun when</h3><p className="mt-2 text-[15px] text-dim">Traffic is spiky and you want to pay only while serving. The container scales to zero when idle.</p></a>
        </div>
      </Section>
      <CtaBand title="Start with the GPU you need." text="ArimaPods is coming soon. Tell us the GPU and workload and we will get you early access." />
    </>
  );
}
