
# TechArima - Landing Page Template with Next.js & Tailwind CSS

This Template drived from Nextly is a free landing page & marketing website template for  startups and indie projects. Its built with Next.js & TailwindCSS.
And its completely open-source.
 

## How to use


### 1\. Clone this Repository


### 2\. Install dependencies

```
yarn install
# or
npm install
```

### 3\. Run Dev Server

```
yarn dev
# or
npm run dev
```






## ArimaAI assistant (LiveKit voice and chat)

The site's chat panel and the "Talk to us" voice call both talk to the same LiveKit agent in `agent/`
(chat sessions join with `mode=text`, so the agent answers in text and stays silent).
If LiveKit is not configured or the agent does not join within 12 seconds, the chat panel falls back to `app/api/chat/route.ts`.

1. Create a **separate** project at cloud.livekit.io for TechArima. Do not reuse the DigitalQ project:
   the agent is dispatched to every room in its project, so a shared project would mix the two assistants.
2. Netlify → Site configuration → Environment variables: `LIVEKIT_URL`, `LIVEKIT_API_KEY`, `LIVEKIT_API_SECRET`
   (server-side only, never `NEXT_PUBLIC_`). Redeploy.
3. Run the agent on a server (not on Netlify), with the same three values in `agent/.env`:
   ```bash
   cd agent
   python -m venv .venv && .venv\Scripts\activate     # macOS/Linux: source .venv/bin/activate
   pip install -r requirements.txt
   copy .env.example .env                              # fill in the three LiveKit values
   python agent.py download-files                      # one-time model download
   python agent.py dev                                 # local test; use `start` in production
   ```
   Or build `agent/Dockerfile` and run it anywhere that allows outbound connections.
4. Check: open the site, open the chat and ask "What is ArimaLite?". The footer stops saying
   "Connecting to ArimaAI…" and the answer streams in. Then try the voice call.

What the assistant may say lives in `agent/knowledge.py` (keep `lib/knowledge.ts` in sync for the fallback).

## Leads to a spreadsheet

`integrations/leads-sheet.gs` is a Google Apps Script web app that appends every lead to a Google Sheet
(columns: Received at, Source, Name, Email, Phone, Topic / message, Status, Notes). Setup steps are at the top of the file.
Use its URL (with `?key=...`) as both `CALLBACK_WEBHOOK_URL` (LiveKit agent secret) and `CONTACT_WEBHOOK_URL` (Netlify).
