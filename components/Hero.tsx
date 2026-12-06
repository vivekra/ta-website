import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TalkButton } from "./ui";
import { AgentArt } from "./AgentArt";

const FACTS = [
  { k: "ArimaLite", v: "AI deployment platform", href: "/arimalite" },
  { k: "ArimaRun", v: "Managed Kubernetes and containers", href: "/arimarun" },
  { k: "Runs on", v: "DigitalQ, AWS, Google Cloud, your own servers", href: "/platform/connect" },
];

export function Hero() {
  return (
    <section className="border-b border-line">
      <div className="container-x grid items-center gap-12 pb-16 pt-14 md:pt-20 lg:grid-cols-[1.2fr_1fr] lg:pb-20">
        <div className="animate-rise">
          <p className="eyebrow">Future technology company</p>
          <h1 className="mt-6 text-[52px] font-semibold leading-[0.98] tracking-[-0.035em] md:text-[92px]">
            Innovate{" "}
            <br />
            the <span className="text-brand-text">future.</span>
          </h1>
          <p className="mt-8 max-w-xl text-[20px] leading-snug text-dim md:text-[22px]">
            Deploy AI and applications anywhere, in minutes, on compute you choose.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <TalkButton />
            <Link href="/platform" className="btn btn-ghost">See the platform <ArrowRight size={16} /></Link>
          </div>
        </div>
        <AgentArt className="mx-auto h-auto w-full max-w-[560px] lg:justify-self-end" />
      </div>

      <div className="border-t border-line">
        <ul className="container-x grid divide-line md:grid-cols-3 md:divide-x">
          {FACTS.map((f, i) => (
            <li key={f.k} className={i === 0 ? "md:pr-6" : "md:px-6"}>
              <Link href={f.href} className="group flex items-center justify-between gap-4 py-6">
                <span>
                  <span className="block text-[13px] font-semibold uppercase tracking-[0.14em] text-brand-text">{f.k}</span>
                  <span className="mt-1 block text-[16px]">{f.v}</span>
                </span>
                <ArrowRight size={18} className="shrink-0 text-dim transition-transform group-hover:translate-x-1 group-hover:text-brand-text" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
