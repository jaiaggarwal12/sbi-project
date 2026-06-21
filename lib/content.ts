// Structured content drawn directly from the CounterPilot idea submission,
// so every section of the document is represented in the product.

export interface AddressableRow {
  type: string;
  visits: string;
  branchCost: string;
  yonoCost: string;
}

export const ADDRESSABLE_VOLUME: AddressableRow[] = [
  { type: "Utility / bill payment", visits: "18M+", branchCost: "₹70–90", yonoCost: "₹3–5" },
  { type: "FD opening / renewal", visits: "22M+", branchCost: "₹180–240", yonoCost: "₹3–5" },
  { type: "Loan EMI payment", visits: "12M+", branchCost: "₹100–130", yonoCost: "₹3–5" },
];

export interface FunnelRow {
  stage: string;
  assumption: string;
  volume: string;
  emphasis?: boolean;
}

export const FUNNEL: FunnelRow[] = [
  { stage: "Eligible branch transactions", assumption: "Sum of the three targeted types", volume: "~52M" },
  { stage: "Mirror Engine shown", assumption: "Teller terminal rollout — Year 1: 8,000 branches", volume: "~9M" },
  { stage: "Mandate created", assumption: "12% on-the-spot conversion (vs 20–40% warm-offer benchmark)", volume: "~1.08M" },
  { stage: "Mandate self-executed", assumption: "70% execute within their validity window", volume: "~756K / month", emphasis: true },
];

export interface CompetitorRow {
  exists: string;
  does: string;
  differs: string;
}

export const COMPETITORS: CompetitorRow[] = [
  {
    exists: "Razorpay–NPCI agentic payments (Claude, ChatGPT)",
    does: "Lets a conversational agent complete a commerce purchase — food, grocery — inside a chat thread.",
    differs: "Commerce checkout, not a bank-adoption mechanism. No counter-moment trigger, no banking transaction types.",
  },
  {
    exists: "Pine Labs P3P",
    does: "General-purpose protocol letting any AI agent complete a UPI payment without a human auth step.",
    differs: "We consume this primitive for a specific banking-adoption use case; P3P itself is infrastructure, not a customer-facing product.",
  },
  {
    exists: "Zopper ZENOVA",
    does: "Agentic operating layer for bancassurance distribution — insurance products, not banking transactions.",
    differs: "Different domain (insurance distribution vs core banking adoption) and no branch-counter trigger mechanism.",
  },
  {
    exists: "YONO 2.0",
    does: "Unified, AI-personalised banking app with simplified KYC.",
    differs: "A better app, not a migration mechanism. CounterPilot makes a first-time YONO 2.0 transaction actually happen for an offline customer.",
  },
  {
    exists: "Vernacular voice vendors (Sarvam, Gnani.ai, BHASHINI/VoicERA)",
    does: "Commodity ASR/TTS infrastructure, free or low-cost.",
    differs: "We use this as a utility inside the Recall Engine. We do not claim it as a differentiator.",
  },
];

export interface RiskRow {
  risk: string;
  likelihood: "Low" | "Medium" | "High";
  impact: "Low" | "Medium" | "High";
  mitigation: string;
}

export const RISKS: RiskRow[] = [
  {
    risk: "RBI guidance on agentic payment delegation tightens after build",
    likelihood: "Medium",
    impact: "High",
    mitigation: "Mandate scope is already capped, single-purpose, and revocable by design — architecture absorbs stricter rules without a rebuild.",
  },
  {
    risk: "Teller buy-in — staff see this as extra work or a threat",
    likelihood: "High",
    impact: "Medium",
    mitigation: "Mirror Engine requires zero extra teller action; it listens passively. Positioned as reducing repeat-visit volume, not headcount.",
  },
  {
    risk: "CBS event stream access delayed or restricted",
    likelihood: "Medium",
    impact: "High",
    mitigation: "Demo runs on a sandboxed environment; pilot requires a defined, minimal, read-only API scope agreed with SBI mentors early.",
  },
  {
    risk: "Customer distrust of “AI doing my banking for me”",
    likelihood: "Medium",
    impact: "Medium",
    mitigation: "Every mandate is explicit, capped, and shown being created at the counter with a human teller present — not buried in app settings.",
  },
  {
    risk: "Low on-the-spot conversion vs modeled 12%",
    likelihood: "Medium",
    impact: "Medium",
    mitigation: "Funnel math already uses a conservative assumption; even a 5% conversion still clears a meaningful ROI case.",
  },
  {
    risk: "WhatsApp Business API rate limits at scale",
    likelihood: "Low",
    impact: "Low",
    mitigation: "Recall Engine fires once per customer per mandate cycle — inherently low volume relative to campaign-style messaging.",
  },
];

export interface RoadmapPhase {
  when: string;
  title: string;
  items: string[];
  status: "now" | "next" | "later";
}

export const ROADMAP: RoadmapPhase[] = [
  {
    when: "Now — 30 June 2026",
    title: "Idea Submission",
    status: "now",
    items: [
      "This submission. No prototype required at this stage — the brief scopes prototype-building to shortlisted teams only.",
    ],
  },
  {
    when: "15 July – 14 Aug 2026",
    title: "If Shortlisted — Prototype Phase",
    status: "next",
    items: [
      "Mirror Engine on a sandboxed CBS event simulator — not a production integration.",
      "Mandate Engine wired to UPI sandbox / test mandate rails.",
      "Recall Engine on WhatsApp Business API sandbox with BHASHINI voice-note generation.",
      "Consent ledger with a working audit view for the jury demo.",
    ],
  },
  {
    when: "Months 1–3 Post-Selection",
    title: "Pilot",
    status: "later",
    items: [
      "Single-city pilot, 15–20 branches, one transaction type (bill payment) before expanding the allowlist.",
      "DPDP compliance review with SBI's legal / compliance team before any live mandate execution.",
    ],
  },
  {
    when: "Months 4–12",
    title: "Scale",
    status: "later",
    items: [
      "Expand to all three transaction types; expand branch footprint by region.",
      "Add a second mandate per customer once the first category shows sustained self-service adoption.",
      "Explore agent banking correspondent network as a Mirror Engine deployment surface beyond physical branches.",
    ],
  },
];

export const DPDP_PRINCIPLES: { title: string; body: string }[] = [
  { title: "Purpose limitation", body: "Consent is captured per-mandate, for one named transaction type — not blanket “digital assistance” consent." },
  { title: "Explicit opt-in", body: "Mandate creation requires an active, in-person confirmation at the counter — not a buried terms checkbox." },
  { title: "Right to withdraw", body: "One-tap revocation in-app, SMS keyword fallback, immediate effect." },
  { title: "Data minimisation", body: "Mirror Engine never renders full account numbers or full balances on the customer-facing screen." },
  { title: "Audit trail", body: "Every mandate — creation, execution, expiry, revocation — is written to an immutable, timestamped consent ledger." },
];
