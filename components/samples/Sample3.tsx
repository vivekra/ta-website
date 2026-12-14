import { Cloud, Network, ServerCog } from "lucide-react";
import { CtaBand, IconBox, Section } from "@/components/ui";
import { AI_CAPS } from "@/lib/site";
import { ConsoleTour } from "./ConsoleTour";
import { HeroBlock, HonestyNote, RoadmapStrip, StatusTag } from "./shared";

/** Sample 3: console tour. Shows the operating experience first, screen by screen. */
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

export function Hero3() {
  return (
    <HeroBlock
      eyebrow="AI and application deployment platform"
      title={<>One console for your apps, models <span className="text-brand-text">and GPUs.</span></>}
      text="Deploy applications and AI models on Kubernetes, cloud or your own servers, then watch them run from the same place. ArimaLite is the self-service control plane that ties it together."
      aside={<MiniConsole />}
    />
  );
}

export function Sample3() {
  return (
    <>
      <Hero3 />

      <Section eyebrow="Product tour" title="See what you will work with every day." intro="Six screens cover the whole lifecycle. Each one shows whether it is in early access or planned.">
        <ConsoleTour />
      </Section>

      <Section eyebrow="Under the hood" title="What the AI model center supports.">
        <div className="grid gap-x-10 md:grid-cols-2">
          {AI_CAPS.map((c) => (
            <div key={c.title} className="flex items-start gap-4 border-t border-line py-5">
              <c.icon size={20} className="mt-1 shrink-0 text-brand-text" aria-hidden />
              <div className="flex-1">
                <div className="flex items-center justify-between gap-3"><h3 className="text-[17px] font-semibold">{c.title}</h3><StatusTag s={c.status} /></div>
                <p className="mt-1 text-[14px] text-dim">{c.what}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Where it runs" title="Bring your infrastructure, or use ours.">
        <div className="grid gap-5 md:grid-cols-3">
          {([
            [ServerCog, "Your own servers", "Early access"],
            [Cloud, "Managed by us", "Early access"],
            [Network, "Your Kubernetes or cloud", "Planned"],
          ] as const).map(([I, t, s]) => (
            <div key={t} className="card flex items-center gap-4 !p-5"><IconBox icon={I} /><span className="flex-1 font-semibold">{t}</span><StatusTag s={s} /></div>
          ))}
        </div>
      </Section>

      <RoadmapStrip />
      <CtaBand pilot title="Get a live walkthrough." text="See the real console on a 15-minute call, then try it on your own workload in a pilot." />
      <HonestyNote />
    </>
  );
}
