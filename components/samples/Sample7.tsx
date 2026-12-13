import { Bot, Boxes, Check, Cpu, FlaskConical, Layers, Minus, Rocket, Sparkles, TrendingUp } from "lucide-react";
import { CtaBand, IconBox, Section } from "@/components/ui";
import { HeroBlock, HonestyNote, StatusTag, type Status } from "./shared";

/**
 * Sample 7: developer-platform style, following the structure of a GPU developer cloud homepage
 * (lifecycle promise, one flow from experiment to production, use cases, evaluate-by-fit, GPUs, FAQ),
 * but positioned on what sets ArimaLite apart: it runs on your infrastructure as well as ours, and
 * ships apps next to models. No user counts, regions, SLAs or certifications we do not have.
 */

const LIFECYCLE: { icon: typeof Rocket; stage: string; product: string; text: string; s: Status }[] = [
  { icon: FlaskConical, stage: "Experiment", product: "ArimaPods", text: "A GPU as a container you control, with SSH, Jupyter or an HTTP port.", s: "Planned" },
  { icon: Rocket, stage: "Deploy", product: "ArimaLite", text: "Ship a model or an app from Hugging Face, Git or an image to the target you choose.", s: "Early access" },
  { icon: TrendingUp, stage: "Scale", product: "ArimaRun", text: "Serverless containers that scale with traffic and down to zero.", s: "Early access" },
];

const FLOW: [string, string, Status][] = [
  ["Connect", "Add your own GPU server with one agent, or use capacity we run.", "Early access"],
  ["Build", "Bring a container image, a Git repo or a model ID. We build and package it.", "Early access"],
  ["Deploy", "Get an HTTPS, OpenAI-compatible endpoint with revisions and rollback.", "Early access"],
  ["Scale", "Autoscale under load, scale to zero when idle, watch logs as it runs.", "Early access"],
];

const USES: { icon: typeof Bot; t: string; d: string; via: string }[] = [
  { icon: Sparkles, t: "Inference", d: "Serve open or fine-tuned LLMs behind an API.", via: "ArimaLite + vLLM or Ollama" },
  { icon: Bot, t: "Agents and assistants", d: "Run chat and voice agents as always-on services.", via: "ArimaLite + ArimaRun" },
  { icon: Cpu, t: "Fine-tuning", d: "Train on a dedicated GPU, then deploy the result.", via: "ArimaPods (planned)" },
  { icon: Layers, t: "Apps around the model", d: "The web app, API and workers that call your model, in the same console.", via: "ArimaLite" },
];

/** Evaluate by workload fit. Categories, not named competitors. */
const FIT: [string, string, string, string][] = [
  ["Use GPUs you already own", "Limited", "No", "Yes"],
  ["Deploy apps and models together", "Models mainly", "Yes, many separate services", "Yes, one console"],
  ["Keep data and weights in your environment", "Their cloud", "Their cloud", "Your servers, your cloud or ours"],
  ["Move between providers later", "Hard", "Hard", "Redeploy to another target"],
  ["Setup effort", "Low", "High", "Low"],
];

const GPUS = [
  ["80 GB and above", "H200, H100, A100", "Large models, long training"],
  ["48 GB", "L40S, RTX A6000", "Mid-size models, fine-tuning"],
  ["24 GB", "RTX 4090, RTX 3090, L4", "Small models, prototypes"],
];

const FAQ = [
  ["Is ArimaLite a GPU cloud?", "No. It is a control plane. It deploys your apps and models onto GPUs and servers you choose, including your own. We also run capacity if you do not have any."],
  ["Can I use the GPU servers I already have?", "Yes. Install one agent on a Linux server with an NVIDIA GPU and Docker. It connects out to ArimaLite, so you do not open inbound ports."],
  ["What can I use today?", "Deploying apps and models to your own servers or our capacity, vLLM and Ollama runtimes, OpenAI-compatible endpoints and autoscaling are in early access. GPU monitoring, Kubernetes targets and ArimaPods are planned."],
  ["Is it production ready?", "We are in early access with pilot teams. We do not offer an SLA or hold SOC 2 or ISO 27001 yet, and we will say so plainly until we do."],
];

export function Hero7() {
  return (
    <HeroBlock
      eyebrow="The AI deployment platform for any infrastructure"
      title={<>Your GPUs. Your cloud. <span className="text-brand-text">One platform.</span></>}
      text="Experiment, deploy and scale AI models and the apps around them, on GPU servers you own, your cloud account or capacity we run. No lock-in to a single GPU provider."
    />
  );
}

export function Sample7() {
  return (
    <>
      <Hero7 />

      <Section eyebrow="One platform. Full lifecycle." title="From experiment to production, without switching tools.">
        <div className="grid gap-5 md:grid-cols-3">
          {LIFECYCLE.map((l) => (
            <div key={l.stage} className="card flex flex-col">
              <div className="flex items-center justify-between"><IconBox icon={l.icon} /><StatusTag s={l.s} /></div>
              <p className="mt-6 font-mono text-[13px] text-accent">{l.stage}</p>
              <h3 className="mt-1 text-[24px] font-semibold tracking-[-0.02em]">{l.product}</h3>
              <p className="mt-2 text-[15px] text-dim">{l.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="One flow" title="Connect. Build. Deploy. Scale.">
        <ol className="grid gap-px overflow-hidden rounded-[4px] border border-line bg-line md:grid-cols-4">
          {FLOW.map(([t, d, s], i) => (
            <li key={t} className="flex flex-col bg-bg p-6">
              <span className="font-mono text-[13px] text-accent">0{i + 1}</span>
              <h3 className="mt-2 text-[20px] font-semibold">{t}</h3>
              <p className="mt-2 flex-1 text-[14px] text-dim">{d}</p>
              <span className="mt-4"><StatusTag s={s} /></span>
            </li>
          ))}
        </ol>
      </Section>

      <Section eyebrow="Use cases" title="Built for the AI workloads teams actually run.">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {USES.map((u) => (
            <div key={u.t} className="card flex flex-col">
              <IconBox icon={u.icon} />
              <h3 className="mt-5 text-[18px] font-semibold">{u.t}</h3>
              <p className="mt-2 flex-1 text-[14px] text-dim">{u.d}</p>
              <p className="mt-4 flex items-center gap-2 text-[13px] font-semibold text-brand-text"><Boxes size={14} aria-hidden />{u.via}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Evaluate by workload fit" title="Where ArimaLite fits next to GPU clouds and hyperscalers." intro="GPU clouds are great when you want to rent their GPUs. Hyperscalers cover everything at the cost of complexity. ArimaLite is for teams that want one simple platform across their own and rented infrastructure.">
        <div className="overflow-x-auto rounded-[4px] border border-line">
          <table className="w-full min-w-[640px] text-left text-[15px]">
            <thead className="bg-panel text-[12px] uppercase tracking-wider text-dim">
              <tr><th className="p-4"> </th><th className="p-4">GPU cloud</th><th className="p-4">Hyperscaler</th><th className="p-4 text-brand-text">ArimaLite</th></tr>
            </thead>
            <tbody>
              {FIT.map(([k, a, b, c]) => (
                <tr key={k} className="border-t border-line">
                  <td className="p-4 font-medium">{k}</td>
                  <td className="p-4 text-dim"><span className="flex items-center gap-2"><Minus size={14} aria-hidden />{a}</span></td>
                  <td className="p-4 text-dim"><span className="flex items-center gap-2"><Minus size={14} aria-hidden />{b}</span></td>
                  <td className="p-4 font-medium"><span className="flex items-center gap-2"><Check size={14} className="text-brand-text" aria-hidden />{c}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[13px] text-dim">General comparison by category, not a benchmark of any named provider. Some GPU clouds now offer hybrid options too.</p>
      </Section>

      <Section eyebrow="GPUs" title="Bring yours, or pick from ours." intro="Any NVIDIA GPU server you own can be a target in early access. Capacity we run is offered on request while ArimaPods is being built.">
        <div className="grid gap-5 md:grid-cols-3">
          {GPUS.map(([tier, m, u]) => (
            <div key={tier} className="card">
              <div className="flex items-center justify-between"><span className="font-mono text-[13px] text-accent">{tier}</span><StatusTag s="Planned" /></div>
              <h3 className="mt-3 text-[20px] font-semibold">{m}</h3>
              <p className="mt-1 text-[14px] text-dim">{u}</p>
              <p className="mt-4 text-[13px] text-dim">Pricing on request</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="FAQ" title="Straight answers.">
        <dl className="grid gap-x-10 gap-y-6 md:grid-cols-2">
          {FAQ.map(([q, a]) => (
            <div key={q} className="border-t border-line pt-4">
              <dt className="text-[17px] font-semibold">{q}</dt>
              <dd className="mt-2 text-[15px] text-dim">{a}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <CtaBand pilot title="Run your first model on your own GPU." text="Book a 15-minute call. We connect one of your servers, deploy a model and show you the endpoint, then set up a pilot." />
      <HonestyNote />
    </>
  );
}
