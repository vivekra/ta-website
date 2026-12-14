import Link from "next/link";
import { ArrowRight, Mic } from "lucide-react";
import { OpenAssistantButton } from "./OpenAssistantButton";
import { ShapeArt } from "./ShapeArt";
import { CLOUD_URL } from "@/lib/site";
import type { ReactNode } from "react";
import type { Item } from "@/lib/site";

export function Section({ id, eyebrow, title, intro, children }: { id?: string; eyebrow?: string; title: string; intro?: string; children?: ReactNode }) {
  return (
    <section id={id} className="container-x scroll-mt-24 py-20 md:py-28">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-3 max-w-3xl text-[32px] font-semibold leading-[1.08] tracking-[-0.03em] md:text-[46px]">{title}</h2>
      {intro && <p className="mt-5 max-w-2xl text-[19px] leading-snug text-dim">{intro}</p>}
      {children && <div className="mt-12">{children}</div>}
    </section>
  );
}

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-[2px] border border-accent px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.12em] text-accent">
      {children}
    </span>
  );
}

export function IconBox({ icon: Icon }: { icon: Item["icon"] }) {
  return (
    <span className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-line bg-bg text-brand-text">
      <Icon size={20} />
    </span>
  );
}

/** A feature card. When item.href is set it becomes a link to that page. */
export function Feature({ item, id }: { item: Item; id?: string }) {
  const body = (
    <>
      <IconBox icon={item.icon} />
      <h3 className="mt-5 text-[19px] font-semibold tracking-tight">{item.title}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-dim">{item.text}</p>
      {item.href && <span className="link-arrow mt-4">Learn more <ArrowRight size={14} className="transition group-hover:translate-x-1" /></span>}
    </>
  );
  return item.href ? (
    <Link id={id} href={item.href} className="card card-hover group flex scroll-mt-24 flex-col">{body}</Link>
  ) : (
    <div id={id} className="card scroll-mt-24">{body}</div>
  );
}

/** The terminal is always dark, in both themes, like an editor window. */
export function Terminal({ title, lines }: { title: string; lines: { t: "cmd" | "out" | "ok"; s: string }[] }) {
  return (
    <div className="overflow-hidden rounded-[4px] border border-line bg-[#07142e]">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-2.5 w-2.5 bg-[#ff4557]" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/70" />
        <span className="h-0 w-0 border-x-[6px] border-b-[10px] border-x-transparent border-b-[#60aaff]" />
        <span className="ml-3 font-mono text-xs text-white/50">{title}</span>
        <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-white/35">illustrative</span>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6">
        {lines.map((l, i) => (
          <div key={i} className={l.t === "cmd" ? "text-white" : l.t === "ok" ? "text-[#60aaff]" : "text-white/55"}>
            {l.t === "cmd" && <span className="text-[#ff4557]">$ </span>}
            {l.s}
          </div>
        ))}
      </pre>
    </div>
  );
}

/** "Talk to us" always opens the ArimaAI voice assistant. */
export function TalkButton({ ghost = false, invert = false, className = "" }: { ghost?: boolean; invert?: boolean; className?: string }) {
  const look = invert ? (ghost ? "btn border border-white text-white hover:bg-white hover:text-[#00519d]" : "btn bg-white text-[#00519d] hover:bg-[#0d1626] hover:text-white") : ghost ? "btn btn-ghost" : "btn btn-primary";
  return (
    <OpenAssistantButton kind="voice" className={`${look} ${className}`}>
      <Mic size={16} aria-hidden /> Talk to us
    </OpenAssistantButton>
  );
}

/** ArimaLite launch/deploy buttons always go to the console. */
export function DeployButton({ label = "Deploy on ArimaLite", invert = false, className = "" }: { label?: string; invert?: boolean; className?: string }) {
  const look = invert ? "btn bg-white text-[#00519d] hover:bg-[#0d1626] hover:text-white" : "btn btn-primary";
  return (
    <a href={CLOUD_URL} target="_blank" rel="noopener noreferrer" className={`${look} ${className}`}>
      {label} <ArrowRight size={16} />
    </a>
  );
}

/** The pilot programme is the main call to action while we sign up the first customers. */
export function PilotButton({ invert = false, className = "" }: { invert?: boolean; className?: string }) {
  const look = invert ? "btn bg-white text-[#00519d] hover:bg-[#0d1626] hover:text-white" : "btn btn-primary";
  return (
    <Link href="/pilot" className={`${look} ${className}`}>
      Request a demo <ArrowRight size={16} />
    </Link>
  );
}

export function CtaBand({ title, text, deploy = false, pilot = false }: { title: string; text: string; deploy?: boolean; pilot?: boolean }) {
  return (
    <section className="container-x py-12">
      <div className="relative grid items-center gap-10 overflow-hidden rounded-[4px] bg-brand px-8 py-14 text-white md:grid-cols-[1.4fr_1fr] md:px-14 md:py-16">
        <div>
          <h2 className="max-w-xl text-[32px] font-semibold leading-[1.08] tracking-[-0.025em] md:text-[44px]">{title}</h2>
          <p className="mt-4 max-w-lg text-[18px] leading-snug text-white/80">{text}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {pilot ? (<><PilotButton invert /><TalkButton ghost invert /></>) : deploy ? (<><DeployButton invert /><TalkButton ghost invert /></>) : <TalkButton invert />}
          </div>
        </div>
        <ShapeArt className="hidden h-56 w-full justify-self-end opacity-95 md:block" />
      </div>
    </section>
  );
}

export function PageHero({ eyebrow, title, text, badge, deploy = false, children }: { eyebrow: string; title: ReactNode; text: string; badge?: string; deploy?: boolean; children?: ReactNode }) {
  return (
    <section className="container-x grid items-center gap-14 border-b border-line pb-16 pt-16 md:pt-24 lg:grid-cols-[1.15fr_1fr]">
      <div className="animate-rise">
        <div className="flex items-center gap-3">
          <p className="eyebrow">{eyebrow}</p>
          {badge && <Badge>{badge}</Badge>}
        </div>
        <h1 className="mt-5 text-[40px] font-semibold leading-[1.04] tracking-[-0.03em] md:text-[60px]">{title}</h1>
        <p className="mt-6 max-w-xl text-[19px] leading-snug text-dim">{text}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          {deploy ? (<><DeployButton /><TalkButton ghost /></>) : (<><TalkButton /><Link href="/platform" className="btn btn-ghost">See the platform</Link></>)}
        </div>
      </div>
      {children ?? <ShapeArt className="hidden h-auto w-full max-w-[380px] justify-self-end lg:block" />}
    </section>
  );
}
