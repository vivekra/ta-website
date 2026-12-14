import type { Metadata } from "next";
import { Bot, MessageSquare, Mic } from "lucide-react";
import { CtaBand, IconBox, Section } from "@/components/ui";
import { OpenAssistantButton } from "@/components/OpenAssistantButton";
import { Timeline } from "@/components/Timeline";

export const metadata: Metadata = {
  title: "About TechArima: Innovate the future",
  description: "TechArima is a future technology company. See our journey from blockchain to AI and what “Innovate the future” means.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <>
      <section className="container-x pb-4 pt-16 md:pt-24">
        <p className="eyebrow">About</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
          A future technology company, <span className="grad-text">building in the open</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-dim">
          TechArima builds infrastructure software that makes new technology practical. Today that means ArimaLite, our deployment platform, with ArimaRun for serverless containers and ArimaPods for GPU pods.
        </p>
      </section>

      <Section eyebrow="Our tagline" title="What “Innovate the future” means">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="card">
            <h3 className="font-semibold">Innovate</h3>
            <p className="mt-2 text-sm text-dim">To bring something genuinely useful into existence, not to chase trends. We measure it by whether a real team ships faster because of our tools.</p>
          </div>
          <div className="card">
            <h3 className="font-semibold">The future</h3>
            <p className="mt-2 text-sm text-dim">The next set of technologies, such as AI, GPUs and cloud-native systems, that most teams want but find hard to adopt today.</p>
          </div>
        </div>
        <p className="mt-6 max-w-3xl text-dim">
          Put together, it is a promise and a job description: we take what is coming next and make it usable now. It is a verb, so it is something we do daily rather than a claim about who we are.
        </p>
      </Section>

      <Section eyebrow="ArimaAI" title="Meet ArimaAI, our AI assistant." intro="ArimaAI is TechArima's assistant, on chat and voice. It explains ArimaLite, ArimaRun and ArimaPods, answers common questions, and passes your details to the team when you want early access or a conversation.">
        <div className="grid gap-5 md:grid-cols-3">
          <div className="card">
            <IconBox icon={Bot} />
            <h3 className="mt-5 text-[19px] font-semibold tracking-tight">Answers from what we publish</h3>
            <p className="mt-2 text-[15px] text-dim">It answers only from approved information about our products. If it is not sure, it says so and offers to have the team follow up.</p>
          </div>
          <OpenAssistantButton kind="voice" className="card card-hover flex flex-col items-start text-left">
            <IconBox icon={Mic} />
            <span className="mt-5 text-[19px] font-semibold tracking-tight">Talk to ArimaAI</span>
            <span className="mt-2 text-[15px] text-dim">Speak with the voice assistant. It uses your microphone.</span>
          </OpenAssistantButton>
          <OpenAssistantButton kind="chat" className="card card-hover flex flex-col items-start text-left">
            <IconBox icon={MessageSquare} />
            <span className="mt-5 text-[19px] font-semibold tracking-tight">Chat with ArimaAI</span>
            <span className="mt-2 text-[15px] text-dim">Prefer typing? Ask anything or request a callback.</span>
          </OpenAssistantButton>
        </div>
        <p className="mt-6 max-w-3xl text-[14px] text-dim">ArimaAI is an AI assistant and can make mistakes. Please do not share passwords or payment details.</p>
      </Section>

      <Section eyebrow="Our journey" title="From blockchain to AI infrastructure." intro="We began in blockchain in 2020 and have since moved to an AI deployment platform.">
        <Timeline />
      </Section>

      <CtaBand title="Talk to us" text="Questions, partnerships or early access: we read every message." />
    </>
  );
}
