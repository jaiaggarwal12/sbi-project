# CounterPilot

**An Agentic Digital Adoption Engine built on India's mandate-delegation payment rails.**
SBI Hackathon @ GFF 2026 · Focus Pillar 02: Digital Adoption.

CounterPilot turns the one moment SBI already has full trust and full attention — the branch counter — into the on-ramp to YONO 2.0. It shows a customer their own transaction happening twice (counter vs YONO, side by side, in real time), then captures a small, capped, revocable UPI mandate so YONO can complete their next routine transaction autonomously.

---

## The three engines

| Engine | Route | Job |
| --- | --- | --- |
| **Mirror Engine** | `/mirror` | Shows the customer their transaction happening twice — counter vs YONO, in under 200ms, PII-safe. |
| **Mandate Engine** | `/mandate` | Captures a capped, single-purpose, time-boxed, revocable UPI mandate-class authorization at the counter. |
| **Recall Engine** | `/recall` | Fires once, ~30 days later, with a vernacular WhatsApp message + voice note referencing the shared moment. |

Plus a **Teller Terminal** (`/teller`), a jury-facing **Consent Ledger** (`/dashboard`), and an orchestrated **Jury Demo** (`/demo`).

---

## Tech stack — everything free to run and deploy

- **Next.js 14** (App Router) — single app, frontend + serverless API
- **TailwindCSS + Framer Motion** — SBI-style banking UI with smooth animations
- **Zustand + localStorage** — stateful demo with no paid database
- **Google Gemini (free tier)** — live vernacular Recall message generation (optional)
- **TypeScript** throughout

The app is **fully functional without any API keys**. The Recall Engine falls back to high-quality multilingual templates when `GEMINI_API_KEY` is not set.

---

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

### Optional: enable live AI recall messages

Copy `.env.example` to `.env.local` and add a free Gemini key from
https://aistudio.google.com/app/apikey:

```bash
GEMINI_API_KEY=your_free_key_here
```

---

## Deploy free

### Vercel (recommended — one click)

1. Push this repo to GitHub.
2. Import it at https://vercel.com/new.
3. (Optional) add `GEMINI_API_KEY` in Project → Settings → Environment Variables.
4. Deploy. Next.js is detected automatically; no extra config needed.

### Render

1. New → Web Service → connect the repo.
2. Build command: `npm install && npm run build`
3. Start command: `npm run start`
4. (Optional) add `GEMINI_API_KEY` as an environment variable.

---

## Demo flow (jury round, under 6 minutes)

Walk `/demo` end to end: counter transaction → Mirror Engine → mandate creation
→ live consent-ledger entry → autonomous execution "90 days later" → vernacular
recall message → full audit trail.

---

## Compliance posture

Every mandate is **capped, single-purpose, time-boxed, and logged in an
immutable consent ledger** from the first build — purpose limitation, explicit
in-person opt-in, one-tap/SMS revocation, and data minimisation (no account
number or full balance on the customer-facing screen), aligned to the DPDP Act
2023.

_Confidential — SBI Hackathon @ GFF 2026._
