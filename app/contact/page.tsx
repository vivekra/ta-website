import type { Metadata } from "next";
import { Mail, MessageSquare, Mic } from "lucide-react";
import { OpenAssistantButton } from "@/components/OpenAssistantButton";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact: talk to Arima AI",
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
        Arima AI can explain ArimaLite, ArimaRun and ArimaPods, answer common questions and pass your details to the team for early access.
      </p>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        <OpenAssistantButton kind="voice" className={card}>
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-bg text-brand-text"><Mic size={20} /></span>
          <span className="mt-5 text-[19px] font-semibold">Talk to Arima AI</span>
          <span className="mt-2 text-[15px] text-dim">Speak with our voice assistant. Uses your microphone.</span>
        </OpenAssistantButton>
        <OpenAssistantButton kind="chat" className={card}>
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-bg text-brand-text"><MessageSquare size={20} /></span>
          <span className="mt-5 text-[19px] font-semibold">Chat with Arima AI</span>
          <span className="mt-2 text-[15px] text-dim">Prefer typing? Ask anything or request a callback.</span>
        </OpenAssistantButton>
        <a href={`mailto:${SITE.email}?subject=${subject}&body=${body}`} className={card}>
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-bg text-brand-text"><Mail size={20} /></span>
          <span className="mt-5 text-[19px] font-semibold">Email the team</span>
          <span className="mt-2 text-[15px] text-dim">{SITE.email}</span>
        </a>
      </div>
    </section>
  );
}
