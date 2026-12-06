import Link from "next/link";
import { Menu } from "lucide-react";
import { NavDrop } from "./NavDrop";
import { TalkButton } from "./ui";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { HORIZON, PRODUCTS, SOLUTIONS, SUITE, type Item } from "@/lib/site";

function MenuItem({ i, sub }: { i: Item; sub?: string }) {
  return (
    <Link href={i.href} className="flex gap-3 rounded-xl p-3 transition hover:bg-panel focus-visible:bg-panel focus-visible:outline-none">
      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-bg text-brand-text">
        <i.icon size={18} />
      </span>
      <span>
        <span className="block text-[15px] font-semibold text-ink">{i.title}</span>
        <span className="block text-[13px] leading-snug text-dim">{sub ?? i.text}</span>
      </span>
    </Link>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg">
      <div className="container-x relative flex h-16 items-center justify-between">
        <Link href="/" aria-label="TechArima home" className="rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand">
          <Logo />
        </Link>

        <nav className="hidden md:block" aria-label="Main">
          <ul className="flex items-center gap-1">
            <NavDrop label="Products" width="w-[600px]">
              <div className="grid grid-cols-2 gap-1">
                {PRODUCTS.map((p) => (
                  <MenuItem key={p.href} i={p} sub={p.kind} />
                ))}
              </div>
              <div className="mt-1 rounded-xl bg-panel/70 p-3">
                <p className="mb-1 px-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-dim">Exploring next</p>
                <div className="flex flex-wrap gap-x-5 gap-y-1 px-1 text-[13px] text-dim">
                  {HORIZON.map((h) => (
                    <Link key={h.title} href={h.href} className="inline-flex items-center gap-1.5 hover:text-ink">
                      <h.icon size={14} /> {h.title}
                    </Link>
                  ))}
                </div>
              </div>
            </NavDrop>
            <NavDrop label="Solutions" width="w-[640px]">
              <div className="grid grid-cols-2 gap-1">
                {SOLUTIONS.map((s) => (
                  <MenuItem key={s.href} i={s} />
                ))}
              </div>
            </NavDrop>
            <NavDrop label="Platform" width="w-[640px]">
              <div className="grid grid-cols-2 gap-1">
                {SUITE.map((s) => (
                  <MenuItem key={s.href} i={s} />
                ))}
              </div>
            </NavDrop>
            <li>
              <Link href="/about" className="nav-link">
                Company
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <TalkButton className="hidden !min-h-[38px] !px-4 !text-[14px] md:inline-flex" />
          <details className="group relative md:hidden">
            <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-[3px] hover:bg-panel" aria-label="Menu">
              <Menu size={20} />
            </summary>
            <div className="absolute right-0 top-12 max-h-[80vh] w-72 overflow-y-auto rounded-[4px] border border-line bg-bg p-3 shadow-lg">
              {[["Products", PRODUCTS], ["Solutions", SOLUTIONS], ["Platform", SUITE]].map(([label, items]) => (
                <div key={label as string} className="mb-2">
                  <p className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-dim">{label as string}</p>
                  {(items as Item[]).map((i) => (
                    <Link key={i.href} href={i.href} className="block rounded-lg px-3 py-2 text-[15px] hover:bg-panel">{i.title}</Link>
                  ))}
                </div>
              ))}
              <Link href="/about" className="block rounded-lg px-3 py-2 text-[15px] hover:bg-panel">Company</Link>
              <TalkButton className="mt-2 w-full" />
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
