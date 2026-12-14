import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PilotButton } from "./ui";
import { AgentArt } from "./AgentArt";

const FACTS = [
  { k: "ArimaLite", v: "Control plane and developer portal", href: "/arimalite" },
  { k: "ArimaRun", v: "Serverless containers", href: "/arimarun" },
  { k: "ArimaPods", v: "GPU infrastructure, coming soon", href: "/arimapods" },
];

export function Hero() {
  return (
    <section className="border-b border-line">
      <div className="container-x grid items-center gap-12 pb-16 pt-14 md:pt-20 lg:grid-cols-[1.2fr_1fr] lg:pb-20">
        <div className="animate-rise">
          <p className="eyebrow">AI-native deployment control plane</p>
          <h1 className="mt-6 text-[44px] font-semibold leading-[0.98] tracking-[-0.035em] md:text-[76px]">
            Deploy AI and{" "}
            <br />
            applications <span className="text-brand-text">anywhere.</span>
          </h1>
          <p className="mt-8 max-w-xl text-[20px] leading-snug text-dim md:text-[22px]">
            ArimaLite brings application deployment, AI model serving and infrastructure operations into one self-service control plane, across Kubernetes, cloud and your own servers.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <PilotButton />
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
