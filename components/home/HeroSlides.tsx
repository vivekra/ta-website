import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Building2, Code2, Cpu, Library, Network, ShieldCheck } from "lucide-react";
import { IconBox, PilotButton, Terminal } from "@/components/ui";
import { AgentArt } from "@/components/AgentArt";

/**
 * The original hero followed by the seven homepage-sample heroes, shown one at a time in the homepage carousel.
 * Only the first slide uses an <h1>; the others use <h2> with the same look, so the page keeps one main heading.
 * Anything not built yet is marked as illustrative or planned, never shown as running.
 */

function Slide({ first, eyebrow, title, text, aside, secondary }: {
  first: boolean; eyebrow: string; title: ReactNode; text: string; aside?: ReactNode; secondary?: ReactNode;
}) {
  const H = first ? "h1" : "h2";
  return (
    <div className={`container-x grid items-center gap-12 pb-16 pt-14 md:pt-20 ${aside ? "lg:grid-cols-[1.1fr_1fr]" : ""}`}>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <H className="mt-6 text-[44px] font-semibold leading-[1] tracking-[-0.035em] md:text-[68px]">{title}</H>
        <p className="mt-7 max-w-xl text-[20px] leading-snug text-dim">{text}</p>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <PilotButton />
          {secondary ?? <Link href="/platform" className="btn btn-ghost">See how it works <ArrowRight size={16} /></Link>}
        </div>
      </div>
      {/* Side panels show on large screens only, so every slide stays short on phones. */}
      {aside && <div className="hidden lg:block">{aside}</div>}
    </div>
  );
}

const FLOW = [
  { icon: Library, k: "1. Pick a model", v: "Hugging Face, private or gated models, or your own weights" },
  { icon: Cpu, k: "2. Pick a runtime", v: "vLLM, Ollama or your own model server image" },
  { icon: Network, k: "3. Pick where it runs", v: "Your servers, your cloud, or capacity we run" },
  { icon: Code2, k: "4. Call the endpoint", v: "OpenAI-compatible API, so existing SDKs just work" },
];

function FlowList() {
  return (
    <div>
      <ol className="grid gap-3">
        {FLOW.map((f) => (
          <li key={f.k} className="card flex items-start gap-4 !p-5">
            <IconBox icon={f.icon} />
            <span>
              <span className="block text-[16px] font-semibold">{f.k}</span>
              <span className="block text-[14px] text-dim">{f.v}</span>
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-[13px] text-dim">Model serving is planned and being built with our pilot teams.</p>
    </div>
  );
}

function MiniConsole() {
  const rows: [string, string, string][] = [
    ["web-shop", "App · your server", "Live"],
    ["orders-api", "App · managed", "Live"],
    ["chat-model", "Model · vLLM · GPU", "Live"],
    ["embeddings", "Model · Ollama", "Deploying"],
  ];
  return (
    <div className="overflow-hidden rounded-[4px] border border-line bg-bg">
      <div className="flex items-center gap-2 border-b border-line bg-panel px-4 py-3">
        <span className="h-2.5 w-2.5 bg-accent" />
        <span className="h-2.5 w-2.5 rounded-full bg-brand" />
        <span className="ml-2 text-[13px] font-semibold">ArimaLite console · acme / production</span>
        <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-dim">illustrative</span>
      </div>
      <div className="grid grid-cols-3 gap-px bg-line">
        {[["Services", "4"], ["Models", "2"], ["Targets", "3"]].map(([k, v]) => (
          <div key={k} className="bg-bg p-4"><p className="text-[11px] uppercase tracking-wider text-dim">{k}</p><p className="mt-1 text-[26px] font-semibold">{v}</p></div>
        ))}
      </div>
      <ul className="divide-y divide-line">
        {rows.map(([n, k, s]) => (
          <li key={n} className="flex items-center gap-3 px-4 py-3 text-[14px]">
            <span className={`h-2 w-2 rounded-full ${s === "Live" ? "bg-brand" : "bg-accent"}`} aria-hidden />
            <span className="font-mono">{n}</span>
            <span className="text-dim">{k}</span>
            <span className="ml-auto text-[12px] font-semibold uppercase tracking-wider text-dim">{s}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function TrustList() {
  const rows: [typeof Building2, string][] = [
    [Building2, "Your workloads stay on your infrastructure"],
    [Network, "Outbound-only connection from your servers"],
    [ShieldCheck, "Every capability labelled, nothing overstated"],
  ];
  return (
    <div className="grid gap-3">
      {rows.map(([Icon, t]) => <div key={t} className="card flex items-center gap-4 !p-5"><IconBox icon={Icon} /><span className="font-semibold">{t}</span></div>)}
    </div>
  );
}

function DevTerminals() {
  return (
    <div className="grid gap-3">
      <Terminal title="model serving · planned" lines={[
        { t: "cmd", s: "curl -fsSL https://get.example.com/agent | sh" },
        { t: "ok", s: "Server gpu-1 connected (outbound only)" },
        { t: "cmd", s: "arimalite deploy model meta-llama/Llama-3.1-8B-Instruct --runtime vllm --target gpu-1" },
        { t: "out", s: "Pulling weights · starting vLLM ..." },
        { t: "ok", s: "Endpoint ready: https://chat.acme.example.com/v1" },
      ]} />
      <Terminal title="call it like OpenAI" lines={[
        { t: "cmd", s: "curl https://chat.acme.example.com/v1/chat/completions \\" },
        { t: "out", s: "  -H \"Authorization: Bearer $API_KEY\" \\" },
        { t: "out", s: "  -d '{\"model\":\"llama-3.1-8b\",\"messages\":[{\"role\":\"user\",\"content\":\"Hi\"}]}'" },
      ]} />
    </div>
  );
}

export type HeroSlide = { name: string; render: (first: boolean) => ReactNode };

export const HERO_SLIDES: HeroSlide[] = [
  { name: "Deploy AI and applications anywhere", render: (first) => (
    <Slide first={first} eyebrow="AI-native deployment control plane"
      title={<>Deploy AI and <br />applications <span className="text-brand-text">anywhere.</span></>}
      text="ArimaLite brings application deployment, AI model serving and infrastructure operations into one self-service control plane, across Kubernetes, cloud and your own servers."
      aside={<AgentArt className="mx-auto h-auto w-full max-w-[560px] lg:justify-self-end" />}
      secondary={<Link href="/platform" className="btn btn-ghost">See the platform <ArrowRight size={16} /></Link>} />
  ) },
  { name: "Connect, deploy, operate, govern", render: (first) => (
    <Slide first={first} eyebrow="One control plane. Any infrastructure."
      title={<>Connect. Deploy. Operate. <span className="text-brand-text">Govern.</span></>}
      text="ArimaLite is the self-service control plane for applications and AI models. Connect your infrastructure once, then deploy, observe and govern everything from one place." />
  ) },
  { name: "One console for apps, models and GPUs", render: (first) => (
    <Slide first={first} eyebrow="AI and application deployment platform"
      title={<>One console for your apps, models <span className="text-brand-text">and GPUs.</span></>}
      text="Deploy applications and AI models on Kubernetes, cloud or your own servers, then watch them run from the same place. ArimaLite is the self-service control plane that ties it together."
      aside={<MiniConsole />} />
  ) },
  { name: "Deploy AI securely", render: (first) => (
    <Slide first={first} eyebrow="Built for teams that need control"
      title={<>Deploy AI. Anywhere. <span className="text-brand-text">Securely.</span></>}
      text="ArimaLite is a self-service control plane for applications and AI models that keeps workloads and data in the infrastructure you choose. Here is exactly how it works, and what is ready today."
      aside={<TrustList />} />
  ) },
  { name: "From model to endpoint", render: (first) => (
    <Slide first={first} eyebrow="For AI startups and software teams"
      title={<>From model to endpoint <span className="text-brand-text">in minutes.</span></>}
      text="Deploy AI models and applications on your own servers or ours, and get an OpenAI-compatible endpoint, without building the platform yourself."
      aside={<DevTerminals />} />
  ) },
  { name: "Ship AI to production", render: (first) => (
    <Slide first={first} eyebrow="For AI startups and software teams"
      title={<>Ship AI to production, <span className="text-brand-text">not just prototypes.</span></>}
      text="ArimaLite is the self-service control plane that deploys your AI models and applications on your own servers, your cloud or ours, with the endpoints, scaling and controls production needs." />
  ) },
  { name: "Your GPUs, your cloud, one platform", render: (first) => (
    <Slide first={first} eyebrow="The AI deployment platform for any infrastructure"
      title={<>Your GPUs. Your cloud. <span className="text-brand-text">One platform.</span></>}
      text="Experiment, deploy and scale AI models and the apps around them, on GPU servers you own, your cloud account or capacity we run. No lock-in to a single GPU provider." />
  ) },
  { name: "Pick a model, get an endpoint", render: (first) => (
    <Slide first={first} eyebrow="AI-native deployment control plane"
      title={<>Deploy AI and applications <span className="text-brand-text">anywhere.</span></>}
      text="ArimaLite brings application deployment, AI model serving and infrastructure operations into one self-service control plane, across Kubernetes, cloud and your own servers."
      aside={<FlowList />} />
  ) },
];
