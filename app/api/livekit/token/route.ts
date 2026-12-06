import { AccessToken } from "livekit-server-sdk";
import { randomUUID } from "node:crypto";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Very small in-memory limiter (per server instance). Use Upstash/Vercel KV for strict limits.
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 6;

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(req: Request) {
  const url = process.env.LIVEKIT_URL;
  const key = process.env.LIVEKIT_API_KEY;
  const secret = process.env.LIVEKIT_API_SECRET;
  if (!url || !key || !secret) {
    return Response.json({ error: "not_configured" }, { status: 503 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return Response.json({ error: "rate_limited" }, { status: 429 });

  // One private room per visitor. The agent worker (no agent_name) is dispatched automatically,
  // so use a LiveKit project that only runs the TechArima agent.
  const room = `ta-${randomUUID().slice(0, 12)}`;
  const identity = `visitor-${randomUUID().slice(0, 8)}`;

  const at = new AccessToken(key, secret, { identity, name: "Website visitor", ttl: "10m" });
  at.addGrant({ room, roomJoin: true, canPublish: true, canSubscribe: true, canPublishData: true });

  return Response.json({ token: await at.toJwt(), url });
}
