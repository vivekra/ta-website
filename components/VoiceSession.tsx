"use client";
import "@livekit/components-styles";
import { LiveKitRoom, RoomAudioRenderer, BarVisualizer, useVoiceAssistant, useLocalParticipant } from "@livekit/components-react";
import { Mic, MicOff, PhoneOff } from "lucide-react";

const LABEL: Record<string, string> = {
  disconnected: "Connecting…",
  connecting: "Connecting…",
  initializing: "Waking up the assistant…",
  listening: "Listening…",
  thinking: "Thinking…",
  speaking: "Speaking…",
  idle: "Ready",
};

function Live({ onEnd }: { onEnd: () => void }) {
  const { state, audioTrack } = useVoiceAssistant();
  const { localParticipant, isMicrophoneEnabled } = useLocalParticipant();
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex h-20 w-full items-center justify-center rounded-xl bg-panel text-brand-text" aria-hidden>
        <BarVisualizer state={state} barCount={9} trackRef={audioTrack} className="ta-bars" style={{ height: 56 }} />
      </div>
      <p role="status" className="text-sm text-dim">{LABEL[state] ?? state}</p>
      <div className="flex gap-3">
        <button
          onClick={() => localParticipant.setMicrophoneEnabled(!isMicrophoneEnabled)}
          aria-pressed={!isMicrophoneEnabled}
          className="btn btn-ghost !px-4"
        >
          {isMicrophoneEnabled ? <Mic size={16} aria-hidden /> : <MicOff size={16} aria-hidden />}
          {isMicrophoneEnabled ? "Mute" : "Unmute"}
        </button>
        <button onClick={onEnd} className="btn bg-accent !px-4 text-white hover:brightness-110">
          <PhoneOff size={16} aria-hidden /> End call
        </button>
      </div>
    </div>
  );
}

export default function VoiceSession({ token, url, onEnd }: { token: string; url: string; onEnd: () => void }) {
  return (
    <LiveKitRoom serverUrl={url} token={token} connect audio video={false} onDisconnected={onEnd} data-lk-theme="default">
      <RoomAudioRenderer />
      <Live onEnd={onEnd} />
    </LiveKitRoom>
  );
}
