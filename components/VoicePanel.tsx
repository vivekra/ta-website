"use client";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Mic, X, Loader2 } from "lucide-react";

// LiveKit is only downloaded once a visitor starts a call.
const VoiceSession = dynamic(() => import("./VoiceSession"), { ssr: false });

const SUGGESTIONS = [
  "What is ArimaLite?",
  "What are ArimaPods?",
  "Where do I get a model to host?",
  "Where can my workloads run?",
  "How do I get early access?",
];

type Phase = "idle" | "loading" | "live" | "error";

export function VoicePanel({ onClose, autoStart = false }: { onClose: () => void; autoStart?: boolean }) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [conn, setConn] = useState<{ token: string; url: string } | null>(null);
  const [err, setErr] = useState("");
  const started = useRef(false);

  // Opening the panel from a "talk" button connects straight away (the click is the user's consent).
  useEffect(() => {
    if (autoStart && !started.current) {
      started.current = true;
      void start();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStart]);

  async function start() {
    setPhase("loading");
    setErr("");
    try {
      const r = await fetch("/api/livekit/token", { method: "POST" });
      if (r.status === 503) throw new Error("The voice assistant isn't switched on yet. Please email hello@techarima.com or use the Contact page.");
      if (r.status === 429) throw new Error("Too many calls from this connection. Please try again in a few minutes.");
      if (!r.ok) throw new Error("Couldn't start the call. Please try again.");
      setConn(await r.json());
      setPhase("live");
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Something went wrong.");
      setPhase("error");
    }
  }

  const end = () => { setConn(null); setPhase("idle"); };

  return (
    <div role="dialog" aria-label="Voice assistant" className="w-[min(20rem,calc(100vw-2rem))] animate-rise rounded-2xl border border-line bg-bg p-5 shadow-2xl">
      <div className="flex items-start justify-between">
        <div>
          <p className="font-semibold">Talk to ArimaAI</p>
          <p className="text-sm text-dim">Our AI voice assistant explains ArimaLite, ArimaRun and ArimaPods and answers common questions.</p>
        </div>
        <button aria-label="Close voice assistant" onClick={() => { end(); onClose(); }} className="-mr-2 -mt-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-[3px] hover:bg-panel"><X size={16} /></button>
      </div>

      <div className="mt-4">
        {phase === "live" && conn ? (
          <VoiceSession token={conn.token} url={conn.url} onEnd={end} />
        ) : (
          <>
            <button onClick={start} disabled={phase === "loading"} className="btn btn-primary w-full disabled:opacity-60">
              {phase === "loading" ? <Loader2 size={16} className="animate-spin" aria-hidden /> : <Mic size={16} aria-hidden />}
              {phase === "loading" ? "Connecting…" : "Start voice chat"}
            </button>
            {err && <p role="alert" className="mt-3 text-sm text-accent">{err}</p>}
            <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-dim">Try asking</p>
            <ul className="mt-2 space-y-1 text-sm text-dim">
              {SUGGESTIONS.map((s) => <li key={s}>“{s}”</li>)}
            </ul>
            <p className="mt-4 text-xs text-dim">
              Uses your microphone. Calls are handled by an AI, so please don’t share passwords or payment details.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
