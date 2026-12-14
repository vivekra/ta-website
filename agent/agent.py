"""TechArima website voice agent (LiveKit Agents, Python).

Local test:        python agent.py dev
Self-hosted prod:  python agent.py start
LiveKit Cloud:     lk agent create      (run inside this folder; see README.md)

The agent has no explicit name, so LiveKit dispatches it automatically to every room that the
website creates through /api/livekit/token. On LiveKit Cloud, LIVEKIT_URL / LIVEKIT_API_KEY /
LIVEKIT_API_SECRET are injected for you; only your own extras (CALLBACK_WEBHOOK_URL) are secrets.
"""
import logging
import os

import aiohttp
from dotenv import load_dotenv
from livekit import agents
from livekit.agents import Agent, AgentSession, JobContext, JobProcess, RunContext, WorkerOptions, cli, function_tool, inference, room_io
from livekit.plugins import silero

from knowledge import instructions

load_dotenv()
log = logging.getLogger("techarima-agent")


class TechArimaAssistant(Agent):
    def __init__(self, channel: str = "voice") -> None:
        super().__init__(instructions=instructions())
        self.channel = channel

    @function_tool
    async def request_callback(self, context: RunContext, name: str, contact: str, topic: str) -> str:
        """Ask the TechArima team to contact the caller. Use only after the caller has given their name
        and a phone number or email and confirmed the details.

        Args:
            name: The caller's name.
            contact: Phone number or email address to reach them.
            topic: One short sentence on what they need (early access, demo, pricing, support...).
        """
        hook = os.getenv("CALLBACK_WEBHOOK_URL")
        payload = {"name": name, "contact": contact, "topic": topic, "source": f"techarima-website-{self.channel}-agent"}
        if not hook:
            # Name and contact are personal data: keep them out of the logs.
            log.warning("CALLBACK_WEBHOOK_URL not set; callback request NOT delivered (topic: %s)", topic)
            return "The request could not be submitted. Apologise and suggest emailing hello@techarima.com or the website Contact page."
        try:
            async with aiohttp.ClientSession() as s:
                async with s.post(hook, json=payload, timeout=aiohttp.ClientTimeout(total=8)) as r:
                    r.raise_for_status()
            return "Submitted. Tell the caller the team will contact them within one business day."
        except Exception:  # noqa: BLE001
            log.exception("callback webhook failed")
            return "The request could not be submitted. Apologise and suggest the website Contact page."


def prewarm(proc: JobProcess) -> None:
    # Load the voice-activity model once per worker process so calls start fast.
    proc.userdata["vad"] = silero.VAD.load()


async def entrypoint(ctx: JobContext) -> None:
    # One agent, two front ends. The website sets a participant attribute mode=text for the chat
    # panel (typed messages in, text replies out, no audio) and mode=voice for the call widget.
    await ctx.connect()
    participant = await ctx.wait_for_participant()
    text_only = participant.attributes.get("mode") == "text"

    # Uses LiveKit Inference, so only your LiveKit credentials are needed (no extra provider keys).
    # Written for livekit-agents 1.9 (see requirements.txt): turn detection uses the built-in
    # inference.TurnDetector through turn_handling, which replaced the old turn_detector plugin.
    session = AgentSession(
        stt="assemblyai/universal-streaming:en",
        llm="openai/gpt-4.1-mini",
        tts="cartesia/sonic-2:9626c31c-bec5-4cca-baa8-f8ba9e84c8bc",
        vad=ctx.proc.userdata["vad"],
        turn_handling={"turn_detection": inference.TurnDetector()},
    )

    # Log what the agent hears and does, so `lk agent logs` shows where a conversation stalls.
    # Transcripts can contain personal data, so only their length is logged.
    @session.on("user_input_transcribed")
    def _on_transcript(ev) -> None:  # noqa: ANN001
        if ev.is_final:
            log.info("user said something (%d chars)", len(ev.transcript))

    @session.on("agent_state_changed")
    def _on_state(ev) -> None:  # noqa: ANN001
        log.info("agent state %s -> %s", ev.old_state, ev.new_state)

    @session.on("error")
    def _on_error(ev) -> None:  # noqa: ANN001
        log.error("session error from %s: %s", type(ev.source).__name__, ev.error)

    await session.start(
        room=ctx.room,
        agent=TechArimaAssistant("chat" if text_only else "voice"),
        # Typed messages arrive on the lk.chat topic; replies stream back as text on lk.transcription.
        room_options=room_io.RoomOptions(text_input=True, audio_input=not text_only, audio_output=not text_only, text_output=True),
    )
    if not text_only:
        await session.generate_reply(
            instructions="Greet the visitor warmly in one or two short sentences, say you are ArimaAI, TechArima's AI assistant, "
            "and say you can help with ArimaLite, ArimaRun, ArimaPods, hosting an AI model including where to get a model "
            "(model sources such as our catalog or Hugging Face), or early access. Then ask what they would like to know."
        )

if __name__ == "__main__":
    cli.run_app(WorkerOptions(entrypoint_fnc=entrypoint, prewarm_fnc=prewarm))
