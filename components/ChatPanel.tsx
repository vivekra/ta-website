"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Send, X, Loader2 } from "lucide-react";
import type { Room } from "livekit-client";

type Msg = { id?: string; role: "user" | "assistant"; content: string; local?: boolean };

const GREETING: Msg = {
  role: "assistant",
  local: true,
  content: "Hi! I'm ArimaAI, TechArima's assistant. Ask me about ArimaLite, ArimaRun, ArimaPods or early access, or tell me what you want to deploy and I'll get our team to contact you.",
};
const SUGGESTIONS = ["What is ArimaLite?", "What is ArimaRun?", "What are ArimaPods?", "Where do I get a model to host?", "I'd like early access"];
const CHAT_TOPIC = "lk.chat";
const REPLY_TOPIC = "lk.transcription";
const READY_TIMEOUT_MS = 12000;
/** If the agent has not started answering by then, stop waiting so the visitor is never stuck on "Typing…". */
const REPLY_TIMEOUT_MS = 30000;

/**
 * Text chat with the SAME LiveKit agent that answers the voice widget (same instructions, same tools).
 * The visitor types on the lk.chat topic and the agent streams its reply back on lk.transcription.
 * If LiveKit is not configured or the agent does not join, the panel falls back to /api/chat.
 */
export function ChatPanel({ onClose }: { onClose: () => void }) {
  const [msgs, setMsgs] = useState<Msg[]>([GREETING]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [live, setLive] = useState<"connecting" | "live" | "rest">("connecting");
  const end = useRef<HTMLDivElement>(null);
  const room = useRef<Room | null>(null);
  const ready = useRef<Promise<boolean> | null>(null);
  const replyTimer = useRef<number | undefined>(undefined);

  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [msgs, busy]);

  const connect = useCallback(async (): Promise<boolean> => {
    try {
      const r = await fetch("/api/livekit/token", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ mode: "text" }) });
      if (!r.ok) return false;
      const { token, url } = (await r.json()) as { token: string; url: string };
      const { Room, RoomEvent } = await import("livekit-client");
      const rm = new Room();
      room.current = rm;

      // Agent replies stream in as text; each stream is one reply.
      rm.registerTextStreamHandler(REPLY_TOPIC, async (reader, from) => {
        if (from.identity === rm.localParticipant.identity) return;
        window.clearTimeout(replyTimer.current);
        const id = reader.info.id;
        setMsgs((m) => [...m, { id, role: "assistant", content: "" }]);
        try {
          for await (const chunk of reader) {
            setMsgs((m) => m.map((x) => (x.id === id ? { ...x, content: x.content + chunk } : x)));
          }
        } finally {
          setBusy(false);
        }
      });

      const agentReady = new Promise<boolean>((resolve) => {
        const timer = setTimeout(() => resolve(false), READY_TIMEOUT_MS);
        const check = () => {
          for (const p of rm.remoteParticipants.values()) {
            const s = p.attributes["lk.agent.state"];
            if (p.isAgent && s && s !== "initializing") { clearTimeout(timer); resolve(true); return; }
          }
        };
        rm.on(RoomEvent.ParticipantAttributesChanged, check);
        rm.on(RoomEvent.ParticipantConnected, check);
        rm.on(RoomEvent.Disconnected, () => { clearTimeout(timer); resolve(false); });
        check();
      });
      await rm.connect(url, token);
      return await agentReady;
    } catch {
      return false;
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    ready.current = connect().then((ok) => {
      if (!cancelled) setLive(ok ? "live" : "rest");
      if (!ok) { room.current?.disconnect(); room.current = null; }
      return ok;
    });
    return () => { cancelled = true; window.clearTimeout(replyTimer.current); room.current?.disconnect(); room.current = null; };
  }, [connect]);

  async function sendRest(next: Msg[]) {
    const payload = next.filter((m) => !m.local).slice(-20).map(({ role, content }) => ({ role, content }));
    const r = await fetch("/api/chat", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ messages: payload }) });
    if (r.status === 503) throw new Error("Chat isn't switched on yet. Please email hello@techarima.com instead.");
    if (r.status === 429) throw new Error("You're sending messages very quickly. Please wait a few minutes.");
    if (!r.ok) throw new Error("Something went wrong. Please try again, or use the Contact page.");
    const data = (await r.json()) as { reply: string };
    setMsgs((m) => [...m, { role: "assistant", content: data.reply }]);
    setBusy(false);
  }

  async function send(raw: string) {
    const content = raw.trim().slice(0, 1000);
    if (!content || busy) return;
    const next: Msg[] = [...msgs, { role: "user", content }];
    setMsgs(next);
    setText("");
    setErr("");
    setBusy(true);
    try {
      const ok = await ready.current;
      if (ok && room.current) {
        await room.current.localParticipant.sendText(content, { topic: CHAT_TOPIC });
        replyTimer.current = window.setTimeout(() => {
          setBusy(false);
          setErr("The assistant didn't answer. Please try again, or use the Contact page.");
        }, REPLY_TIMEOUT_MS);
        return; // busy clears when the agent's reply stream ends
      }
      await sendRest(next);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Something went wrong.");
      setBusy(false);
    }
  }

  return (
    <div role="dialog" aria-label="Chat with ArimaAI" className="flex h-[30rem] max-h-[75vh] w-[min(24rem,calc(100vw-2rem))] animate-rise flex-col overflow-hidden rounded-2xl border border-line bg-bg shadow-2xl">
      <div className="flex items-start justify-between border-b border-line bg-panel p-4">
        <div>
          <p className="font-semibold">Chat with ArimaAI</p>
          <p className="text-xs text-dim">AI assistant. Don’t share passwords or payment details.</p>
        </div>
        <button aria-label="Close chat" onClick={onClose} className="-mr-2 -mt-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-[3px] hover:bg-bg"><X size={16} /></button>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto p-4" role="log" aria-live="polite" aria-label="Conversation">
        {msgs.map((m, i) => (
          m.content || m.role === "user" ? (
            <div key={m.id ?? i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
              <p className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2 text-[14px] leading-snug ${m.role === "user" ? "bg-brand text-white" : "bg-panel"}`}>{m.content}</p>
            </div>
          ) : null
        ))}
        {busy && <p className="flex items-center gap-2 text-sm text-dim"><Loader2 size={16} className="animate-spin" aria-hidden /> Typing…</p>}
        {msgs.length === 1 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {SUGGESTIONS.map((s) => (
              <button key={s} onClick={() => send(s)} className="min-h-[36px] rounded-[3px] border border-line px-3 text-xs hover:bg-panel">{s}</button>
            ))}
          </div>
        )}
        {err && <p role="alert" className="text-sm text-accent">{err}</p>}
        <div ref={end} />
      </div>

      <form onSubmit={(e) => { e.preventDefault(); send(text); }} className="border-t border-line p-3">
        <div className="flex gap-2">
          <label htmlFor="chat-input" className="sr-only">Your message</label>
          <input id="chat-input" value={text} onChange={(e) => setText(e.target.value)} maxLength={1000} placeholder="Type your question…" autoComplete="off"
            className="min-h-[44px] flex-1 rounded-[3px] border border-line bg-bg px-4 text-sm outline-none focus:border-brand" />
          <button disabled={busy || !text.trim()} aria-label="Send message" className="flex h-11 w-11 items-center justify-center rounded-[3px] bg-brand text-white disabled:opacity-50"><Send size={16} /></button>
        </div>
        <p className="mt-2 text-center text-xs text-dim">{live === "connecting" ? "Connecting to ArimaAI… " : ""}Prefer a form? <Link href="/contact" onClick={onClose} className="underline">Contact us</Link></p>
      </form>
    </div>
  );
}
