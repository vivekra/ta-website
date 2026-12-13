"use client";

import { useState } from "react";
import { Activity, Cpu, LayoutDashboard, Library, Rocket, ShieldCheck } from "lucide-react";
import { StatusTag, type Status } from "./shared";

/** Console tour for sample 3. Every view is an illustrative mock, labelled as such, until real screenshots exist. */
type Row = [string, string, string];
const SCREENS: { id: string; icon: typeof Rocket; title: string; status: Status; what: string; cols: [string, string, string]; rows: Row[] }[] = [
  { id: "overview", icon: LayoutDashboard, title: "Platform overview", status: "Early access", what: "Applications, environments, targets, deployment health and recent activity.",
    cols: ["Service", "Target", "State"], rows: [["web-shop", "Your server · eu-1", "Live"], ["orders-api", "Managed", "Live"], ["chat-model", "GPU server · gpu-2", "Deploying"]] },
  { id: "deploy", icon: Rocket, title: "Deployment center", status: "Early access", what: "Git or image source, build history, release status, logs, revisions and rollback.",
    cols: ["Revision", "Source", "Result"], rows: [["r42", "main @ 9f1c2a", "Live"], ["r41", "main @ 77ab10", "Rolled back"], ["r40", "image 1.4.2", "Superseded"]] },
  { id: "models", icon: Library, title: "AI model center", status: "Early access", what: "Model source, serving runtime, endpoint status and configuration.",
    cols: ["Model", "Runtime", "Endpoint"], rows: [["Llama 3.1 8B Instruct", "vLLM", "/v1/chat/completions"], ["Qwen2.5 7B", "Ollama", "/v1/chat/completions"], ["Your fine-tune", "Your image", "/v1/completions"]] },
  { id: "gpu", icon: Cpu, title: "GPU monitoring", status: "Planned", what: "GPU model, allocation, utilization, memory and which workload uses it.",
    cols: ["GPU", "Workload", "Utilization"], rows: [["L40S #0", "chat-model", "71%"], ["L40S #1", "embeddings", "38%"], ["RTX 4090 #0", "idle", "0%"]] },
  { id: "obs", icon: Activity, title: "AI observability", status: "Planned", what: "Requests, latency, time to first token, tokens per second, errors and usage per model.",
    cols: ["Model", "TTFT p50", "Tokens/sec"], rows: [["chat-model", "180 ms", "92"], ["summarizer", "240 ms", "65"], ["embeddings", "n/a", "n/a"]] },
  { id: "sec", icon: ShieldCheck, title: "Security and governance", status: "Planned", what: "Users, roles, approvals, audit events and security findings.",
    cols: ["Event", "Who", "When"], rows: [["Deploy approved: orders-api r42", "a.kumar", "10:42"], ["Secret rotated: DB_URL", "system", "09:15"], ["Role changed: viewer → deployer", "p.raj", "Yesterday"]] },
];

export function ConsoleTour() {
  const [active, setActive] = useState(SCREENS[0].id);
  const s = SCREENS.find((x) => x.id === active)!;
  return (
    <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
      <div role="tablist" aria-label="Console screens" className="flex gap-2 overflow-x-auto lg:flex-col">
        {SCREENS.map((x) => (
          <button key={x.id} role="tab" aria-selected={x.id === active} onClick={() => setActive(x.id)}
            className={`flex shrink-0 items-center gap-3 rounded-[3px] border px-4 py-3 text-left text-[15px] font-semibold transition-colors ${x.id === active ? "border-brand bg-panel text-brand-text" : "border-line hover:border-brand"}`}>
            <x.icon size={18} aria-hidden />
            <span className="flex-1">{x.title}</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" className="overflow-hidden rounded-[4px] border border-line">
        <div className="flex items-center gap-3 border-b border-line bg-panel px-5 py-3">
          <s.icon size={18} className="text-brand-text" aria-hidden />
          <span className="font-semibold">{s.title}</span>
          <span className="ml-auto flex items-center gap-3">
            <StatusTag s={s.status} />
            <span className="font-mono text-[10px] uppercase tracking-wider text-dim">illustrative</span>
          </span>
        </div>
        <p className="px-5 pt-5 text-[15px] text-dim">{s.what}</p>
        <table className="m-5 w-[calc(100%-2.5rem)] text-left text-[14px]">
          <thead className="text-[11px] uppercase tracking-wider text-dim">
            <tr>{s.cols.map((c) => <th key={c} className="border-b border-line py-2 pr-4">{c}</th>)}</tr>
          </thead>
          <tbody>
            {s.rows.map((r) => (
              <tr key={r[0]} className="border-b border-line last:border-0">
                {r.map((c, i) => <td key={i} className={`py-3 pr-4 ${i === 0 ? "font-medium" : "text-dim"}`}>{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
