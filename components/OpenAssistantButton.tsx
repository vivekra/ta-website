"use client";
import type { ReactNode } from "react";

/** Opens the floating chat or voice assistant from anywhere on the page (see FloatingActions). */
export function OpenAssistantButton({ kind, children, className }: { kind: "chat" | "voice"; children: ReactNode; className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(kind === "voice" ? "ta:open-voice" : "ta:open-chat"))}>
      {children}
    </button>
  );
}
