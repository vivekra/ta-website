import { Check, Rocket, Sparkles } from "lucide-react";

type Step = { when: string; title: string; text: string; state: "past" | "paused" | "now" };

const STEPS: Step[] = [
  { when: "Dec 2020", title: "TechArima begins as a blockchain entity", text: "We started by building blockchain and distributed-ledger solutions for businesses.", state: "past" },
  { when: "May 2021", title: "Certificate application launched", text: "Our first product: digital certificates built on blockchain.", state: "past" },
  { when: "Feb 2022", title: "Arima token launched", text: "We launched the Arima token as part of our blockchain work.", state: "past" },
  { when: "Apr 2022", title: "NFT marketplace in development", text: "We began building an NFT marketplace for creators and businesses.", state: "past" },
  { when: "The shift", title: "AI Deployment Platform", text: "We moved our focus to a bigger, more practical need: putting AI models, agents and applications into production.", state: "paused" },
  { when: "Now", title: "ArimaLite, ArimaRun and ArimaPods", text: "Today we build ArimaLite, our AI deployment platform, with ArimaRun for serverless containers and ArimaPods for GPU pods. ArimaLite and ArimaRun are in early access and ArimaPods is coming soon.", state: "now" },
];

const ICON = { past: Check, paused: Rocket, now: Sparkles } as const;

export function Timeline() {
  return (
    <ol className="relative max-w-3xl border-l border-line pl-8">
      {STEPS.map((s) => {
        const Icon = ICON[s.state];
        const dot = s.state === "now" ? "bg-brand text-white" : s.state === "paused" ? "bg-accent text-white" : "bg-panel text-brand-text border border-line";
        return (
          <li key={s.title} className="relative pb-10 last:pb-0">
            <span className={`absolute -left-[49px] top-0 flex h-9 w-9 items-center justify-center rounded-[3px] ${dot}`}><Icon size={16} /></span>
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-brand-text">{s.when}</p>
            <h3 className="mt-1 text-[21px] font-semibold tracking-tight">{s.title}</h3>
            <p className="mt-2 text-[16px] text-dim">{s.text}</p>
          </li>
        );
      })}
    </ol>
  );
}
