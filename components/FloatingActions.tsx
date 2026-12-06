"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp, FileText, MessageCircle, MessageSquare, Mic, X } from "lucide-react";
import { ChatPanel } from "./ChatPanel";
import { VoicePanel } from "./VoicePanel";

/** One launcher for chat and voice (Arima AI), plus back-to-top. Other components can open it with
 *  window.dispatchEvent(new Event("ta:open-chat" | "ta:open-voice")). */
export function FloatingActions() {
  const [open, setOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [voice, setVoice] = useState(false);
  const [chat, setChat] = useState(false);
  const [voiceAuto, setVoiceAuto] = useState(false);

  useEffect(() => {
    const f = () => setShowTop(window.scrollY > 600);
    f();
    window.addEventListener("scroll", f, { passive: true });
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    const openChat = () => { setVoice(false); setOpen(false); setChat(true); };
    const openVoice = () => { setChat(false); setOpen(false); setVoiceAuto(true); setVoice(true); };
    window.addEventListener("ta:open-chat", openChat);
    window.addEventListener("ta:open-voice", openVoice);
    return () => {
      window.removeEventListener("scroll", f);
      window.removeEventListener("keydown", k);
      window.removeEventListener("ta:open-chat", openChat);
      window.removeEventListener("ta:open-voice", openVoice);
    };
  }, []);

  const row = "flex min-h-[44px] w-full items-center gap-2.5 rounded-lg px-2.5 text-[15px] hover:bg-panel";

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3">
      {voice && <VoicePanel autoStart={voiceAuto} onClose={() => { setVoice(false); setVoiceAuto(false); }} />}
      {chat && <ChatPanel onClose={() => setChat(false)} />}
      {open && !voice && !chat && (
        <div role="dialog" aria-label="Help" className="w-72 animate-rise rounded-[4px] border border-line bg-bg p-4 shadow-lg">
          <p className="font-semibold">Hi, I’m Arima AI</p>
          <p className="mt-1 text-sm text-dim">How can I help?</p>
          <ul className="mt-3 space-y-1">
            <li><button onClick={() => { setChat(true); setVoice(false); setOpen(false); }} className={`${row} bg-brand/10 font-semibold`}><MessageSquare size={16} className="text-brand-text" aria-hidden /> Chat with Arima AI</button></li>
            <li><button onClick={() => { setVoiceAuto(false); setVoice(true); setChat(false); setOpen(false); }} className={`${row} bg-brand/10 font-semibold`}><Mic size={16} className="text-brand-text" aria-hidden /> Talk to Arima AI</button></li>
            <li><Link href="/contact" onClick={() => setOpen(false)} className={row}><FileText size={16} className="text-brand-text" aria-hidden /> Request early access</Link></li>
          </ul>
        </div>
      )}
      <div className="flex items-center gap-3">
        {showTop && (
          <button aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex h-12 w-12 items-center justify-center rounded-[3px] border border-line bg-bg shadow-md hover:bg-panel">
            <ArrowUp size={20} />
          </button>
        )}
        <button aria-label={open ? "Close help" : "Open help"} aria-expanded={open} onClick={() => { setVoice(false); setChat(false); setOpen(!open); }} className="flex h-14 w-14 items-center justify-center rounded-[3px] bg-brand text-white transition-colors hover:bg-ink hover:text-bg">
          {open ? <X size={24} /> : <MessageCircle size={24} />}
        </button>
      </div>
    </div>
  );
}
