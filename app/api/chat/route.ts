import Anthropic from "@anthropic-ai/sdk";
import { SYSTEM_PROMPT } from "@/lib/knowledge";
import { deliverLead } from "@/lib/leads";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MODEL = process.env.CHAT_MODEL ?? "claude-haiku-5-5";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_MESSAGES = 20;
const MAX_CHARS = 1000;

// Small in-memory limiter (per server instance). Use Upstash/Vercel KV for strict limits.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 40;
}

const tools: Anthropic.Tool[] = [
  {
    name: "request_callback",
    description:
      "Ask the TechArima team to contact the visitor. Use only after the visitor has given their name and an email address or phone number and confirmed them.",
    input_schema: {
      type: "object",
      properties: {
        name: { type: "string", description: "Visitor's name" },
        contact: { type: "string", description: "Email address or phone number" },
        topic: { type: "string", description: "One short sentence on what they need" },
      },
      required: ["name", "contact", "topic"],
    },
  },
];

async function runTool(name: string, input: unknown): Promise<string> {
  if (name !== "request_callback") return "Unknown tool.";
  const i = (input ?? {}) as Record<string, unknown>;
  const n = String(i.name ?? "").slice(0, 100).trim();
  const contact = String(i.contact ?? "").slice(0, 120).trim();
  const topic = String(i.topic ?? "").slice(0, 500).trim();
  if (!n || !contact) return "Missing name or contact. Ask the visitor for them.";
  const isEmail = EMAIL.test(contact);
  const res = await deliverLead({
    name: n,
    email: isEmail ? contact : undefined,
    phone: isEmail ? undefined : contact,
    message: topic || "Requested a callback via chat",
    source: "chat",
  });
  return res.ok
    ? "Submitted. Tell the visitor the team will contact them within one business day."
    : "Could not be submitted. Apologise and suggest the Contact page on the website.";
}

export async function POST(req: Request) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return Response.json({ error: "not_configured" }, { status: 503 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return Response.json({ error: "rate_limited" }, { status: 429 });

  let body: unknown;
  try { body = await req.json(); } catch { return Response.json({ error: "bad_request" }, { status: 400 }); }

  const raw = (body as { messages?: unknown })?.messages;
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > MAX_MESSAGES) {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }
  const messages: Anthropic.MessageParam[] = [];
  for (const m of raw) {
    const role = (m as { role?: string })?.role;
    const content = (m as { content?: unknown })?.content;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string" || !content.trim() || content.length > MAX_CHARS) {
      return Response.json({ error: "bad_request" }, { status: 400 });
    }
    messages.push({ role, content });
  }
  if (messages[0].role !== "user" || messages[messages.length - 1].role !== "user") {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }

  try {
    const client = new Anthropic({ apiKey });
    for (let step = 0; step < 3; step++) {
      const res = await client.messages.create({ model: MODEL, max_tokens: 500, system: SYSTEM_PROMPT, tools, messages });
      if (res.stop_reason !== "tool_use") {
        const reply = res.content.map((b) => (b.type === "text" ? b.text : "")).join("\n").trim();
        return Response.json({ reply: reply || "Sorry, I didn't catch that. Could you rephrase?" });
      }
      messages.push({ role: "assistant", content: res.content as Anthropic.ContentBlockParam[] });
      const results: Anthropic.ToolResultBlockParam[] = [];
      for (const b of res.content) {
        if (b.type === "tool_use") results.push({ type: "tool_result", tool_use_id: b.id, content: await runTool(b.name, b.input) });
      }
      messages.push({ role: "user", content: results });
    }
    return Response.json({ reply: "Thanks! Please use the Contact page and our team will get back to you." });
  } catch (e) {
    console.error("[chat] failed", e);
    return Response.json({ error: "chat_failed" }, { status: 502 });
  }
}
