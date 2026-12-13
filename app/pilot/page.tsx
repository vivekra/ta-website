import type { Metadata } from "next";
import { Check, Mail } from "lucide-react";
import { Section, TalkButton } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request a demo and pilot",
  description: "A limited technical pilot of ArimaLite for AI startups and software teams: deploy an application and an AI model on your own infrastructure or ours.",
  alternates: { canonical: "/pilot" },
};

/** The questions we ask every pilot. Their answers shape the roadmap. */
const QUESTIONS = [
  "How do you deploy AI models today?",
  "Do you use your own GPU servers, cloud GPUs, or both?",
  "What is your biggest deployment challenge?",
  "Would you prefer managed infrastructure, or deploying on your own Kubernetes cluster or servers?",
  "Would you pay for a platform that makes this simpler?",
];

const STEPS = [
  ["15-minute call", "We learn how you deploy today and what gets in the way."],
  ["Live demo on your use case", "Connect infrastructure, deploy an app, deploy a model and call its endpoint, in about ten minutes."],
  ["Pilot on your workload", "We set up ArimaLite with your team and work through real deployments together."],
];

const GET = [
  "Hands-on setup with our engineers, not a self-serve trial",
  "Deploy on your own servers or on capacity we run",
  "A direct line to the team building the product",
  "Early say in what we build next",
];

export default function Pilot() {
  const subject = encodeURIComponent("ArimaLite demo and pilot");
  const body = encodeURIComponent(
    "Company and team size:\n\n" + QUESTIONS.map((q, i) => `${i + 1}. ${q}\n`).join("\n"),
  );
  return (
    <>
      <section className="container-x border-b border-line pb-16 pt-20 md:pt-28">
        <p className="eyebrow">Demo and pilot programme</p>
        <h1 className="mt-4 max-w-3xl text-[40px] font-semibold leading-[1.05] tracking-[-0.035em] md:text-[64px]">
          Deploy your AI workload <span className="grad-text">with us.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-[20px] leading-snug text-dim">
          We are working closely with a small number of AI startups and software teams that deploy applications and AI models. If that is you, we would like to understand your deployment challenges and run a limited technical pilot on your workload.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={`mailto:${SITE.email}?subject=${subject}&body=${body}`} className="btn btn-primary">
            <Mail size={16} aria-hidden /> Request a demo by email
          </a>
          <TalkButton ghost />
        </div>
      </section>

      <Section eyebrow="How it works" title="Three steps, no long sales cycle.">
        <ol className="grid gap-5 md:grid-cols-3">
          {STEPS.map(([t, d], i) => (
            <li key={t} className="card">
              <span className="font-mono text-[13px] text-brand-text">0{i + 1}</span>
              <h3 className="mt-3 text-[19px] font-semibold tracking-tight">{t}</h3>
              <p className="mt-2 text-[15px] text-dim">{d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section eyebrow="What you get" title="Built with you, not sold to you.">
        <ul className="grid gap-x-10 gap-y-3 text-[16px] md:grid-cols-2">
          {GET.map((t) => (
            <li key={t} className="flex gap-3 border-t border-line pt-3"><Check size={18} className="mt-0.5 shrink-0 text-brand-text" aria-hidden />{t}</li>
          ))}
        </ul>
      </Section>

      <Section eyebrow="What we will ask" title="Five questions that shape our roadmap." intro="Have a think before we talk. Your answers decide what we build next.">
        <ol className="space-y-3 text-[17px]">
          {QUESTIONS.map((q, i) => (
            <li key={q} className="flex gap-4 border-t border-line pt-3">
              <span className="font-mono text-[13px] leading-7 text-brand-text">{i + 1}</span>{q}
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
