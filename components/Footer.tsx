import Link from "next/link";
import { Logo } from "./Logo";
import { OpenAssistantButton } from "./OpenAssistantButton";
import { PRODUCTS, SITE, SOLUTIONS, SUITE } from "@/lib/site";

function Col({ title, items }: { title: string; items: { href: string; title: string }[] }) {
  return (
    <div className="text-[14px]">
      <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-dim">{title}</p>
      <ul className="space-y-2">
        {items.map((i) => (
          <li key={i.href + i.title}><Link className="text-ink/80 hover:text-brand-text" href={i.href}>{i.title}</Link></li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="mt-28 border-t border-line bg-panel/40">
      <div className="container-x grid gap-10 py-16 md:grid-cols-3 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr_1fr]">
        <div>
          <Logo className="h-7 w-auto" />
          <p className="mt-5 max-w-xs text-[14px] text-dim">{SITE.descriptor}</p>
          <p className="mt-3 text-[14px] font-semibold text-accent">{SITE.tagline}.</p>
        </div>
        <Col title="Products" items={PRODUCTS} />
        <Col title="Solutions" items={SOLUTIONS} />
        <Col title="Platform" items={SUITE} />
        <Col title="Company" items={[{ href: "/about", title: "About" }, { href: "/pilot", title: "Request a demo" }, { href: "/contact", title: "Contact" }]} />
        <div className="text-[14px]">
          <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-dim">ArimaAI</p>
          <ul className="space-y-2">
            <li><OpenAssistantButton kind="voice" className="text-left text-ink/80 hover:text-brand-text">Talk to ArimaAI</OpenAssistantButton></li>
            <li><OpenAssistantButton kind="chat" className="text-left text-ink/80 hover:text-brand-text">Chat with ArimaAI</OpenAssistantButton></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line py-6 text-center text-[12px] text-dim">
        <div className="container-x flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <span>© {new Date().getFullYear()} TechArima. All rights reserved.</span>
          <Link href="/privacy" className="hover:text-ink">Privacy</Link>
          <Link href="/terms" className="hover:text-ink">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
