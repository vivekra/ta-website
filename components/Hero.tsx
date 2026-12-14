import Link from "next/link";
import { ArrowRight } from "lucide-react";

const FACTS = [
  { k: "ArimaLite", v: "Control plane and developer portal", href: "/arimalite" },
  { k: "ArimaRun", v: "Serverless containers", href: "/arimarun" },
  { k: "ArimaPods", v: "GPU infrastructure, coming soon", href: "/arimapods" },
];

/** The product strip that sat under the original hero. Shown under the homepage carousel. */
export function ProductFacts() {
  return (
    <div className="border-b border-line">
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
  );
}
