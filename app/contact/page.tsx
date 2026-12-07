import type { Metadata } from "next";
import { Check, Mail, MessageSquare, Mic } from "lucide-react";
import { OpenAssistantButton } from "@/components/OpenAssistantButton";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact: talk to ArimaAI",
  description: "Talk to TechArima's AI voice assistant, chat with it, or email the team about ArimaLite, ArimaRun and ArimaPods.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  const subject = encodeURIComponent("TechArima enquiry");
  const body = encodeURIComponent("Product (ArimaLite / ArimaRun / ArimaPods):\nWhat I want to deploy:\nWhere it should run:\n");
  const card = "card card-hover flex flex-col items-start text-left";
  return (
    <section className="container-x pb-8 pt-20 md:pt-28">
      <p className="eyebrow">Contact</p>
      <h1 className="mt-4 max-w-3xl text-[40px] font-semibold leading-[1.05] tracking-[-0.035em] md:text-[64px]">
        Talk to us. <span className="grad-text">Our AI answers first.</span>
      </h1>
      <p className="mt-6 max-w-xl text-[20px] leading-snug text-dim">
        ArimaAI can explain ArimaLite, ArimaRun and ArimaPods, answer common questions and pass your details to the team for early access.
      </p>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        <OpenAssistantButton kind="voice" className={card}>
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-bg text-brand-text"><Mic size={20} /></span>
          <span className="mt-5 text-[19px] font-semibold">Talk to ArimaAI</span>
          <span className="mt-2 text-[15px] text-dim">Speak with our voice assistant. Uses your microphone.</span>
        </OpenAssistantButton>
        <OpenAssistantButton kind="chat" className={card}>
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-bg text-brand-text"><MessageSquare size={20} /></span>
          <span className="mt-5 text-[19px] font-semibold">Chat with ArimaAI</span>
          <span className="mt-2 text-[15px] text-dim">Prefer typing? Ask anything or request a callback.</span>
        </OpenAssistantButton>
        <a href={`mailto:${SITE.email}?subject=${subject}&body=${body}`} className={card}>
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-bg text-brand-text"><Mail size={20} /></span>
          <span className="mt-5 text-[19px] font-semibold">Email the team</span>
          <span className="mt-2 text-[15px] text-dim">{SITE.email}</span>
        </a>
      </div>

      <div className="mt-14 border-t border-line pt-10">
        <p className="eyebrow">Ask ArimaAI</p>
        <h2 className="mt-3 max-w-2xl text-[28px] font-semibold tracking-tight md:text-[36px]">What ArimaAI can help with.</h2>
        <ul className="mt-6 grid gap-x-10 gap-y-3 text-[16px] text-dim md:grid-cols-2">
          {[
            "What ArimaLite, ArimaRun and ArimaPods do, and which one fits your workload",
            "Hosting an AI model, and where to get a model (catalog, Hugging Face, your own weights)",
            "Where your apps and models can run",
            "Early access: ArimaAI takes your name and email or phone and asks the team to contact you",
          ].map((t) => (
            <li key={t} className="flex gap-3 border-t border-line pt-3"><Check size={18} className="mt-0.5 shrink-0 text-brand-text" aria-hidden />{t}</li>
          ))}
        </ul>
        <p className="mt-6 max-w-2xl text-[14px] text-dim">ArimaAI is an AI assistant and can make mistakes. Please do not share passwords or payment details. The team confirms anything important.</p>
      </div>
    </section>
  );
}
