"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";

/** Top-menu dropdown that opens on hover (mouse), click or tap, and keyboard. Closes on outside click, Esc and navigation. */
export function NavDrop({ label, width, children }: { label: string; width: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const hoverOpened = useRef(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancelClose = () => { if (closeTimer.current) { clearTimeout(closeTimer.current); closeTimer.current = null; } };
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", away); document.removeEventListener("keydown", esc); };
  }, [open]);

  return (
    <li
      ref={ref}
      className="flex h-16 items-center"
      onMouseEnter={() => { cancelClose(); if (!open) hoverOpened.current = true; setOpen(true); }}
      onMouseLeave={() => { hoverOpened.current = false; cancelClose(); closeTimer.current = setTimeout(() => setOpen(false), 180); }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => {
          // A click right after the hover-open keeps the menu open; a later click closes it.
          if (hoverOpened.current) { hoverOpened.current = false; setOpen(true); } else setOpen((o) => !o);
        }}
        className="nav-link focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
        data-open={open}
      >
        {label} <ChevronDown size={14} className={`transition ${open ? "rotate-180" : ""}`} />
      </button>
      <div className={`absolute left-1/2 top-full z-50 w-[min(640px,calc(100vw-2.5rem))] -translate-x-1/2 pt-2 transition duration-150 ${open ? "visible opacity-100" : "invisible opacity-0"}`}>
        <div onClick={(e) => { if ((e.target as HTMLElement).closest("a")) setOpen(false); }} className="rounded-[4px] border border-line bg-bg p-2 shadow-lg">{children}</div>
      </div>
    </li>
  );
}
