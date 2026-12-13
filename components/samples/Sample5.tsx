import Link from "next/link";
import { ArrowRight, Bot, Building2, Check, Clock } from "lucide-react";
import { CtaBand, IconBox, Section, Terminal } from "@/components/ui";
import { AI_CAPS } from "@/lib/site";
import { HonestyNote, RoadmapStrip, StatusTag } from "./shared";
import { PilotButton } from "@/components/ui";

/** Sample 5: developer pilot. Code-first, aimed at AI startups and software teams joining the pilot. */
const DEMO = [
  ["1 min", "The problem", "Why deploying models and apps across your own infrastructure is harder than it should be."],
  ["2 min", "Connect infrastructure", "Add a server or GPU machine with one agent command."],
  ["2 min", "Deploy an application", "From a Git repo or container image to a live URL with TLS."],
  ["3 min", "Deploy an AI model", "Pick a model and runtime, get an endpoint, send a request."],
  ["2 min", "Monitor and secure", "Logs, deployment history, access and what is coming next."],
];

const QUESTIONS = [
  "How do you deploy AI models today?",
  "Do you use your own GPU servers, cloud GPUs, or both?",
  "What is your biggest deployment challenge?",
  "Managed infrastructure, or your own Kubernetes and servers?",
  "Would you pay for a platform that makes this simpler?",
];

export function Sample5() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-x grid items-center gap-12 pb-16 pt-14 md:pt-20 lg:grid-cols-[1fr_1.05fr]">
          <div className="animate-rise">
            <p className="eyebrow">For AI startups and software teams</p>
            <h1 className="mt-6 text-[44px] font-semibold leading-[1] tracking-[-0.035em] md:text-[68px]">
              From model to endpoint <span className="text-brand-text">in minutes.</span>
            </h1>
            <p className="mt-7 max-w-xl text-[20px] leading-snug text-dim">
              Deploy AI models and applications on your own servers or ours, and get an OpenAI-compatible endpoint, without building the platform yourself.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <PilotButton />
              <Link href="#demo" className="btn btn-ghost">What the demo covers <ArrowRight size={16} /></Link>
            </div>
          </div>
          <div className="grid gap-3">
            <Terminal title="connect and deploy" lines={[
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
        </div>
      </section>

      <Section eyebrow="Who it is for" title="Teams that ship AI, without a platform team.">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="card"><IconBox icon={Bot} /><h3 className="mt-5 text-[20px] font-semibold">AI startups</h3><p className="mt-2 text-[15px] text-dim">You have a model and a product. You need endpoints, GPUs and scaling without hiring infrastructure engineers first.</p></div>
          <div className="card"><IconBox icon={Building2} /><h3 className="mt-5 text-[20px] font-semibold">Software companies</h3><p className="mt-2 text-[15px] text-dim">You ship apps for clients and now add AI features. Deploy both from one console, on your servers or theirs.</p></div>
        </div>
      </Section>

      <Section eyebrow="What works today" title="Be clear about what you get in a pilot.">
        <div className="grid gap-x-10 md:grid-cols-2">
          {AI_CAPS.map((c) => (
            <div key={c.title} className="flex items-center justify-between gap-4 border-t border-line py-4">
              <span className="flex items-center gap-3 font-medium"><c.icon size={18} className="text-brand-text" aria-hidden />{c.title}</span>
              <StatusTag s={c.status} />
            </div>
          ))}
        </div>
      </Section>

      <Section id="demo" eyebrow="The 10-minute demo" title="Here is exactly what we will show you.">
        <ol className="grid gap-px overflow-hidden rounded-[4px] border border-line bg-line md:grid-cols-5">
          {DEMO.map(([t, h, d]) => (
            <li key={h} className="bg-bg p-6">
              <span className="flex items-center gap-1.5 font-mono text-[12px] text-accent"><Clock size={12} aria-hidden />{t}</span>
              <h3 className="mt-3 text-[17px] font-semibold">{h}</h3>
              <p className="mt-2 text-[14px] text-dim">{d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section eyebrow="Pilot programme" title="Five questions we will ask you." intro="We are taking on a small number of pilot customers. Your answers shape what we build next.">
        <ol className="grid gap-3 md:grid-cols-2">
          {QUESTIONS.map((q, i) => (
            <li key={q} className="flex gap-3 border-t border-line pt-3 text-[16px]"><span className="font-mono text-[13px] leading-7 text-brand-text">{i + 1}</span>{q}</li>
          ))}
        </ol>
        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-[15px]">
          {["Hands-on setup with our engineers", "Your infrastructure or ours", "Direct line to the product team"].map((t) => (
            <li key={t} className="flex items-center gap-2"><Check size={16} className="text-brand-text" aria-hidden />{t}</li>
          ))}
        </ul>
      </Section>

      <RoadmapStrip />
      <CtaBand pilot title="Deploy your first model with us." text="Book a 15-minute call. If it is a fit, we set up a pilot on your workload the same week." />
      <HonestyNote />
    </>
  );
}
