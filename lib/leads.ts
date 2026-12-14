// Single place where every lead (contact form, text chat, voice callbacks) is delivered.
// Configure at least one channel in your environment (Vercel > Settings > Environment Variables):
//   CONTACT_WEBHOOK_URL   any webhook that accepts JSON (Slack, Zapier, n8n, CRM...)
//   RESEND_API_KEY + CONTACT_TO_EMAIL (+ optional CONTACT_FROM_EMAIL)   email via resend.com
// With nothing configured the lead is only logged to the server console (fine for local dev).

export type Lead = {
  name: string;
  email?: string;
  phone?: string;
  message: string;
  source: "contact-form" | "chat" | "voice";
};

export type LeadResult = { ok: boolean; configured: boolean };

async function postWebhook(url: string, lead: Lead) {
  const r = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ ...lead, receivedAt: new Date().toISOString() }),
    signal: AbortSignal.timeout(8000),
  });
  if (!r.ok) throw new Error(`webhook ${r.status}`);
}

async function sendEmail(lead: Lead) {
  const key = process.env.RESEND_API_KEY!;
  const to = process.env.CONTACT_TO_EMAIL!;
  const from = process.env.CONTACT_FROM_EMAIL ?? "TechArima Website <onboarding@resend.dev>";
  const text = [
    `Source: ${lead.source}`,
    `Name: ${lead.name}`,
    `Email: ${lead.email ?? "-"}`,
    `Phone: ${lead.phone ?? "-"}`,
    "",
    lead.message,
  ].join("\n");
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: lead.email,
      subject: `New ${lead.source} lead: ${lead.name}`,
      text,
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!r.ok) throw new Error(`resend ${r.status}`);
}

export async function deliverLead(lead: Lead): Promise<LeadResult> {
  const tasks: Promise<void>[] = [];
  if (process.env.CONTACT_WEBHOOK_URL) tasks.push(postWebhook(process.env.CONTACT_WEBHOOK_URL, lead));
  if (process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL) tasks.push(sendEmail(lead));

  if (tasks.length === 0) {
    console.warn("[lead] no delivery channel configured; lead only logged:", lead);
    return { ok: true, configured: false };
  }
  const results = await Promise.allSettled(tasks);
  const ok = results.some((r) => r.status === "fulfilled");
  if (!ok) console.error("[lead] all delivery channels failed", results);
  return { ok, configured: true };
}
