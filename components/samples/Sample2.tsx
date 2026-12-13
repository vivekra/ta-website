import { Activity, Cable, Eye, GitBranch, History, KeyRound, Library, Lock, Rocket, ScrollText, ShieldCheck, Users } from "lucide-react";
import { CtaBand, IconBox, Section } from "@/components/ui";
import { HeroBlock, HonestyNote, RoadmapStrip, StatusTag, type Status } from "./shared";

/** Sample 2: user journey. Connect, Deploy, Operate, Govern, with apps and models side by side. */
const JOURNEY: { step: string; title: string; text: string; items: [string, Status][] }[] = [
  { step: "01", title: "Connect", text: "Add the infrastructure you already have, or start on ours.",
    items: [["Your own servers, through an outbound agent", "Early access"], ["Capacity managed by us", "Early access"], ["Your Kubernetes cluster or cloud account", "Planned"], ["Customer-owned GPU servers", "Planned"]] },
  { step: "02", title: "Deploy", text: "Ship an application or a model from the same console.",
    items: [["Apps from a Git repo or container image", "Early access"], ["Models from Hugging Face or your own weights", "Early access"], ["vLLM and Ollama runtimes", "Early access"], ["Helm charts and canary rollouts", "Planned"]] },
  { step: "03", title: "Operate", text: "See what is running and how it performs.",
    items: [["Deployment logs, status and history", "Early access"], ["Autoscaling and scale to zero", "Early access"], ["Tokens/sec, time to first token, latency", "Planned"], ["GPU utilization and cost per workload", "Planned"]] },
  { step: "04", title: "Govern", text: "Control who can do what, and keep a record.",
    items: [["Secrets per environment", "Early access"], ["Role-based access per project", "Planned"], ["Audit trail and approval gates", "Planned"], ["Image and model scanning", "Planned"]] },
];

const PILLARS = [
  { icon: Rocket, title: "Deploy", text: "Ship applications and AI workloads through repeatable, versioned deployments.", sub: [[GitBranch, "Git and images"], [Library, "Models"], [History, "Revisions and rollback"]] },
  { icon: Eye, title: "Operate", text: "Monitor health, logs, resource use and inference performance.", sub: [[Activity, "Metrics and logs"], [Cable, "Any target"], [Eye, "One view"]] },
  { icon: ShieldCheck, title: "Govern", text: "Apply identity, access, policy, audit and approvals across environments.", sub: [[Users, "Access control"], [KeyRound, "Secrets"], [ScrollText, "Audit"]] },
] as const;

export function Hero2() {
  return (
    <HeroBlock
      eyebrow="One control plane. Any infrastructure."
      title={<>Connect. Deploy. Operate. <span className="text-brand-text">Govern.</span></>}
      text="ArimaLite is the self-service control plane for applications and AI models. Connect your infrastructure once, then deploy, observe and govern everything from one place."
    />
  );
}

export function Sample2() {
  return (
    <>
      <Hero2 />

      <Section eyebrow="How it works" title="Four steps from infrastructure to production." intro="Every item shows its status, so you know exactly what you can use in a pilot today.">
        <ol className="grid gap-5 lg:grid-cols-4">
          {JOURNEY.map((j) => (
            <li key={j.step} className="card flex flex-col">
              <span className="font-mono text-[13px] text-accent">{j.step}</span>
              <h3 className="mt-2 text-[24px] font-semibold tracking-[-0.02em]">{j.title}</h3>
              <p className="mt-2 text-[15px] text-dim">{j.text}</p>
              <ul className="mt-5 space-y-3 border-t border-line pt-4">
                {j.items.map(([t, s]) => (
                  <li key={t} className="flex flex-col gap-1.5 text-[14px]">
                    <span>{t}</span>
                    <span><StatusTag s={s} /></span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Section>

      <Section eyebrow="Three pillars" title="Apps and models, managed the same way.">
        <div className="grid gap-5 md:grid-cols-3">
          {PILLARS.map((p) => (
            <div key={p.title} className="card">
              <IconBox icon={p.icon} />
              <h3 className="mt-5 text-[22px] font-semibold tracking-tight">{p.title}</h3>
              <p className="mt-2 text-[15px] text-dim">{p.text}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {p.sub.map(([I, t]) => (
                  <li key={t} className="inline-flex items-center gap-1.5 rounded-[3px] border border-line bg-bg px-2.5 py-1 text-[13px]"><I size={14} className="text-brand-text" aria-hidden />{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Products" title="One control plane, two ways to run.">
        <div className="grid gap-px overflow-hidden rounded-[4px] border border-line bg-line md:grid-cols-3">
          {[
            ["ArimaLite", "Control plane and developer portal", "Connect, deploy, operate and govern. Early access."],
            ["ArimaRun", "Serverless containers", "A container in, a scaling URL out. Early access."],
            ["ArimaPods", "GPU infrastructure and AI workloads", "GPUs as containers you control. Coming soon."],
          ].map(([t, k, d]) => (
            <div key={t} className="bg-bg p-7">
              <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-brand-text">{t}</p>
              <p className="mt-2 text-[18px] font-semibold">{k}</p>
              <p className="mt-2 text-[15px] text-dim">{d}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 flex items-center gap-2 text-[14px] text-dim"><Lock size={14} aria-hidden /> No single cloud provider is required.</p>
      </Section>

      <RoadmapStrip />
      <CtaBand pilot title="Walk the four steps with us." text="In a 10-minute demo we connect infrastructure, deploy an app, deploy a model and show monitoring. Then we run a pilot on your workload." />
      <HonestyNote />
    </>
  );
}
