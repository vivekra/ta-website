import { ArrowDown, ArrowRight, Bot, Building2, Check, Cpu, FileCode2, KeyRound, Library, Lock, Network, Rocket, ScrollText, Server, Undo2, X } from "lucide-react";
import Link from "next/link";
import { CtaBand, IconBox, Section } from "@/components/ui";
import { AI_CAPS, PRODUCTS } from "@/lib/site";
import { HeroBlock, HonestyNote, StatusTag, type Status } from "./shared";

/**
 * Sample 6: problem-led story, following the narrative structure of an enterprise platform homepage
 * (promise, one concrete scenario, why the quick way breaks, the better approach, the platform, proof, CTA),
 * told for our audience: AI startups and software teams. Proof is honest: no customer logos or
 * certifications we do not have.
 */

/** One request, everything it sets in motion. */
const CHAIN: { icon: typeof Rocket; t: string; d: string; s: Status }[] = [
  { icon: Library, t: "Fetch the model", d: "Pull weights from Hugging Face or your storage, with your access token kept as a secret.", s: "Early access" },
  { icon: Cpu, t: "Find a GPU", d: "Place it on a GPU server with enough memory for the model.", s: "Early access" },
  { icon: Server, t: "Start a runtime", d: "Launch vLLM or Ollama with sensible settings for that model.", s: "Early access" },
  { icon: Lock, t: "Expose it safely", d: "An HTTPS endpoint with TLS and an API key, OpenAI-compatible.", s: "Early access" },
  { icon: Network, t: "Scale it", d: "Add replicas under load and scale to zero when idle.", s: "Early access" },
  { icon: ScrollText, t: "Watch it", d: "Logs now. Tokens/sec, time to first token and GPU use next.", s: "Planned" },
  { icon: Undo2, t: "Roll it back", d: "Every deployment is a revision you can return to.", s: "Early access" },
  { icon: KeyRound, t: "Control access", d: "Who can deploy, to which environment, with a record of it.", s: "Planned" },
];

const DAYS = [
  ["Day 1", "It works", "A model runs on a GPU box from a script. The demo goes well."],
  ["Day 30", "It spreads", "Three models, two apps, no TLS on one endpoint, a GPU sitting idle, and only one person knows the commands."],
  ["Day 90", "It stalls", "Customers want uptime and security answers. Hire a platform team, or rebuild everything properly?"],
];

export function Hero6() {
  return (
    <HeroBlock
      eyebrow="For AI startups and software teams"
      title={<>Ship AI to production, <span className="text-brand-text">not just prototypes.</span></>}
      text="ArimaLite is the self-service control plane that deploys your AI models and applications on your own servers, your cloud or ours, with the endpoints, scaling and controls production needs."
    />
  );
}

export function Sample6() {
  return (
    <>
      <Hero6 />

      {/* In place of a customer logo bar: say plainly who this is for. */}
      <section className="border-b border-line bg-panel">
        <div className="container-x grid gap-6 py-8 md:grid-cols-3">
          {([
            [Bot, "AI startups", "Serving your own or open models to customers."],
            [Building2, "Software companies", "Adding AI features to the apps you build and run."],
            [Cpu, "Teams with GPUs", "Own servers or cloud GPUs you want to use better."],
          ] as const).map(([I, t, d]) => (
            <div key={t} className="flex items-start gap-4"><IconBox icon={I} /><span><span className="block font-semibold">{t}</span><span className="block text-[14px] text-dim">{d}</span></span></div>
          ))}
        </div>
      </section>

      <Section eyebrow="One request" title="What happens when you deploy one model?" intro='"Put Llama 3.1 8B behind an API on our GPU server." That one sentence sets eight things in motion.'>
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {CHAIN.map((c, i) => (
            <li key={c.t} className="card flex flex-col">
              <div className="flex items-center justify-between"><span className="font-mono text-[13px] text-accent">0{i + 1}</span><StatusTag s={c.s} /></div>
              <c.icon size={22} className="mt-4 text-brand-text" aria-hidden />
              <h3 className="mt-3 text-[18px] font-semibold">{c.t}</h3>
              <p className="mt-1 text-[14px] text-dim">{c.d}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-[16px]">With ArimaLite, that is one deploy. Without it, it is eight jobs someone has to build and keep running.</p>
      </Section>

      <Section eyebrow="The prototype trap" title="Getting it running is only the beginning.">
        <ol className="grid gap-5 md:grid-cols-3">
          {DAYS.map(([d, h, t], i) => (
            <li key={d} className={`card ${i === 2 ? "border-accent" : ""}`}>
              <span className="font-mono text-[13px] text-dim">{d}</span>
              <h3 className="mt-2 text-[22px] font-semibold tracking-tight">{h}</h3>
              <p className="mt-2 text-[15px] text-dim">{t}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 flex items-center gap-2 text-[15px] text-dim"><ArrowDown size={16} aria-hidden /> The fix is not more scripts. It is a control plane.</p>
      </Section>

      <Section eyebrow="Scripts vs control plane" title="Built to grow with you. Not to be rebuilt.">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="card">
            <div className="flex items-center gap-3"><FileCode2 size={20} className="text-dim" aria-hidden /><h3 className="text-[20px] font-semibold">A pile of scripts</h3></div>
            <ul className="mt-5 space-y-3 text-[15px]">
              {["Lives on one laptop or one server", "Every new model is a new snowflake", "No record of who deployed what", "Rollback means guessing", "GPU use is invisible"].map((t) => (
                <li key={t} className="flex gap-3"><X size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden />{t}</li>
              ))}
            </ul>
          </div>
          <div className="card border-brand">
            <div className="flex items-center gap-3"><Rocket size={20} className="text-brand-text" aria-hidden /><h3 className="text-[20px] font-semibold">ArimaLite</h3></div>
            <ul className="mt-5 space-y-3 text-[15px]">
              {["One console for apps and models, on any target", "Same deploy flow for every model and runtime", "Deployment history for every service", "Revisions you can roll back to", "GPU and inference metrics (planned)"].map((t) => (
                <li key={t} className="flex gap-3"><Check size={18} className="mt-0.5 shrink-0 text-brand-text" aria-hidden />{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section eyebrow="The platform" title="One control plane. Two ways to run." intro="Connect your infrastructure, deploy apps and models, operate and govern them from one place.">
        <div className="grid gap-5 md:grid-cols-3">
          {PRODUCTS.map((p) => (
            <Link key={p.href} href={p.href} className="card card-hover group flex flex-col">
              <div className="flex items-center justify-between"><IconBox icon={p.icon} /><span className="text-[12px] font-semibold uppercase tracking-wider text-dim">{p.status}</span></div>
              <h3 className="mt-6 text-[24px] font-semibold tracking-[-0.02em]">{p.title}</h3>
              <p className="text-[14px] font-medium text-brand-text">{p.kind}</p>
              <span className="link-arrow mt-6">Learn more <ArrowRight size={14} /></span>
            </Link>
          ))}
        </div>
      </Section>

      <Section eyebrow="Early, and honest about it" title="Here is exactly what works today." intro="We are in early access with a small number of pilot teams. Instead of logos we have not earned yet, here is the real status of every AI capability.">
        <div className="grid gap-x-10 md:grid-cols-2">
          {AI_CAPS.map((c) => (
            <div key={c.title} className="flex items-center justify-between gap-4 border-t border-line py-4">
              <span className="flex items-center gap-3 font-medium"><c.icon size={18} className="text-brand-text" aria-hidden />{c.title}</span>
              <StatusTag s={c.status} />
            </div>
          ))}
        </div>
      </Section>

      <CtaBand pilot title="Ship your first model with us." text="Book a 15-minute call. We will show the full flow in a 10-minute demo, then run a pilot on your own workload." />
      <HonestyNote />
    </>
  );
}
