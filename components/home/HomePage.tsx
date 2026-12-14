import Link from "next/link";
import { ArrowRight, Cloud, Code2, Cpu, Library, Network, ServerCog } from "lucide-react";
import { CtaBand, IconBox, Section } from "@/components/ui";
import { AI_CAPS, PRODUCTS } from "@/lib/site";
import { HeroBlock, HonestyNote, RoadmapStrip, StatusTag } from "./shared";

/** Homepage (chosen from sample 1, "AI first"): the model-to-endpoint flow in the hero, then the AI capability table. */
const FLOW = [
  { icon: Library, k: "1. Pick a model", v: "Hugging Face, private or gated models, or your own weights" },
  { icon: Cpu, k: "2. Pick a runtime", v: "vLLM, Ollama or your own model server image" },
  { icon: Network, k: "3. Pick where it runs", v: "Your servers, your cloud, or capacity we run" },
  { icon: Code2, k: "4. Call the endpoint", v: "OpenAI-compatible API, so existing SDKs just work" },
];

export function HomeHero() {
  return (
    <HeroBlock
      eyebrow="AI-native deployment control plane"
      title={<>Deploy AI and applications <span className="text-brand-text">anywhere.</span></>}
      text="ArimaLite brings application deployment, AI model serving and infrastructure operations into one self-service control plane, across Kubernetes, cloud and your own servers."
      aside={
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
        <p className="mt-4 flex items-center gap-3 text-[14px] text-dim"><StatusTag s="Planned" /> AI model serving is in development with our pilot teams.</p>
        </div>
      }
    />
  );
}

export function HomePage() {
  return (
    <>
      <HomeHero />

      <Section eyebrow="AI deployment" title="Everything between a model and a production endpoint." intro="Each capability is marked with what you can use today and what is planned.">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {AI_CAPS.map((c) => (
            <div key={c.title} className="card flex flex-col">
              <div className="flex items-center justify-between"><IconBox icon={c.icon} /><StatusTag s={c.status} /></div>
              <h3 className="mt-5 text-[18px] font-semibold tracking-tight">{c.title}</h3>
              <p className="mt-2 text-[14px] text-dim">{c.what}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Applications too" title="The same console ships your apps." intro="Web apps, APIs and workers deploy from a Git repo or a container image, with TLS, logs, revisions and rollback, next to the models they call.">
        <div className="grid gap-5 md:grid-cols-3">
          {PRODUCTS.map((p) => (
            <Link key={p.href} href={p.href} className="card card-hover group flex flex-col">
              <div className="flex items-center justify-between"><IconBox icon={p.icon} /><span className="text-[12px] font-semibold uppercase tracking-wider text-dim">{p.status}</span></div>
              <h3 className="mt-6 text-[24px] font-semibold tracking-[-0.02em]">{p.title}</h3>
              <p className="text-[14px] font-medium text-brand-text">{p.kind}</p>
              <p className="mt-3 flex-1 text-[15px] text-dim">{p.text}</p>
              <span className="link-arrow mt-6">Learn more <ArrowRight size={14} /></span>
            </Link>
          ))}
        </div>
      </Section>

      <Section eyebrow="Any infrastructure" title="Your GPUs, your cloud, or ours.">
        <div className="grid gap-5 md:grid-cols-3">
          {([
            [ServerCog, "Your own servers", "One lightweight agent connects out to ArimaLite. No inbound ports.", "Early access"],
            [Cloud, "Managed by us", "Start on capacity we run, move to your own later.", "Early access"],
            [Network, "Your Kubernetes or cloud", "Isolated namespaces on your cluster or cloud account.", "Planned"],
          ] as const).map(([I, t, d, s]) => (
            <div key={t} className="card">
              <div className="flex items-center justify-between"><IconBox icon={I} /><StatusTag s={s} /></div>
              <h3 className="mt-5 text-[19px] font-semibold tracking-tight">{t}</h3>
              <p className="mt-2 text-[15px] text-dim">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      <RoadmapStrip />
      <CtaBand pilot title="See it on your model." text="We are running technical pilots with a small number of AI startups and software teams. Book a 15-minute call and a demo." />
      <HonestyNote />
    </>
  );
}
