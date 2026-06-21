import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Zap,
  Repeat,
  Eye,
  KeyRound,
  Bell,
  CheckCircle2,
} from "lucide-react";
import { SectionLabel, Stat } from "@/components/ui";
import { BUSINESS_CASE } from "@/lib/data";

export default function HomePage() {
  return (
    <div className="bg-surface-base">
      <Hero />
      <Insight />
      <Engines />
      <WhyNow />
      <BusinessCase />
      <Criteria />
      <ExploreCase />
      <CtaBand />
      <Footer />
    </div>
  );
}

function Hero() {
  return (
    <section className="hero-gradient relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-faint [background-size:42px_42px] opacity-30" />
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
        <span className="chip bg-white/10 text-white ring-1 ring-white/20">
          <span className="h-1.5 w-1.5 rounded-full bg-sbi-accent" />
          Focus Pillar 02 · Digital Adoption
        </span>
        <h1 className="mt-6 max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl">
          The branch counter is SBI&apos;s{" "}
          <span className="bg-gradient-to-r from-sbi-accent to-sky-300 bg-clip-text text-transparent">
            highest-trust moment.
          </span>{" "}
          CounterPilot turns it into the on-ramp to YONO 2.0.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">
          Show the customer their own transaction happening twice — once at the
          counter, once on YONO, side by side, in real time. Then let them hand
          YONO a small, capped, revocable mandate to complete the next one on its
          own. Built on India&apos;s mandate-delegation payment rails that went
          live this month.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Link href="/demo" className="btn-accent text-base">
            Run the Jury Demo
            <ArrowRight size={18} />
          </Link>
          <Link href="/teller" className="btn-ghost text-base">
            Start at the Teller Terminal
          </Link>
        </div>

        <div className="mt-12 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            ["~756K", "digital-converted txns / month"],
            ["8,000", "Year-1 branch footprint"],
            ["₹70–90 Cr", "annual saving (conservative)"],
            ["3", "engines, one job each"],
          ].map(([v, l]) => (
            <div key={l} className="rounded-2xl bg-white/8 p-4 ring-1 ring-white/15 backdrop-blur">
              <div className="text-2xl font-extrabold text-white">{v}</div>
              <div className="mt-1 text-xs font-medium text-white/60">{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Insight() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionLabel>The Core Insight</SectionLabel>
      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <h2 className="text-3xl font-extrabold tracking-tight text-sbi-navy sm:text-4xl">
          Don&apos;t fight the branch visit. Instrument it.
        </h2>
        <div className="space-y-4 text-lg leading-relaxed text-slate-600">
          <p>
            Every reactive adoption strategy — push notifications, in-app tours,
            SMS campaigns — competes for attention the customer is not giving.
          </p>
          <p>
            The branch visit is the one moment SBI has the opposite problem: full
            attention, full trust, and a real transaction already in motion. Today
            that moment is wasted. CounterPilot is what happens in the
            thirty-second window right after the transaction completes.
          </p>
        </div>
      </div>
    </section>
  );
}

const ENGINES = [
  {
    icon: Eye,
    name: "Mirror Engine",
    job: "Show the customer their own transaction happening twice.",
    points: [
      "Read-only consumer of the teller event stream — never writes to CBS.",
      "Renders a side-by-side counter-vs-YONO animation in under 200ms.",
      "Masked amount + type only. No account number on the customer screen.",
    ],
    href: "/mirror",
  },
  {
    icon: KeyRound,
    name: "Mandate Engine",
    job: "Let the customer delegate their next transaction, under limits they set.",
    points: [
      "One specific proposal — never a generic “try our app”.",
      "UPI mandate-class authorization (ReservePay / SBMD-equivalent).",
      "Capped, single-purpose, time-boxed, revocable in one tap.",
    ],
    href: "/mandate",
  },
  {
    icon: Bell,
    name: "Recall Engine",
    job: "Reinforce the habit once — without becoming a spam problem.",
    points: [
      "Fires exactly once, ~30 days later, only if no self-initiated txn.",
      "References the specific shared moment, not a generic feature.",
      "Vernacular voice via free BHASHINI / VoicERA stack.",
    ],
    href: "/recall",
  },
];

function Engines() {
  return (
    <section className="border-y border-slate-200 bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionLabel>System Architecture</SectionLabel>
        <h2 className="mt-6 max-w-2xl text-3xl font-extrabold tracking-tight text-sbi-navy sm:text-4xl">
          Three components. Each does one job.
        </h2>
        <p className="mt-3 max-w-2xl text-slate-500">
          No component depends on a capability that doesn&apos;t already exist in
          production somewhere in India&apos;s banking or payments stack today.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {ENGINES.map((e, i) => (
            <Link
              key={e.name}
              href={e.href}
              className="group card relative overflow-hidden p-7 transition-transform hover:-translate-y-1"
            >
              <div className="absolute right-5 top-5 text-6xl font-black text-slate-100">
                0{i + 1}
              </div>
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-sbi-blue to-sbi-accent text-white shadow-soft">
                <e.icon size={22} />
              </span>
              <h3 className="mt-5 text-xl font-bold text-sbi-navy">{e.name}</h3>
              <p className="mt-2 text-sm font-medium text-slate-500">{e.job}</p>
              <ul className="mt-5 space-y-2.5">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-2.5 text-sm text-slate-600">
                    <CheckCircle2
                      size={16}
                      className="mt-0.5 shrink-0 text-sbi-accent"
                    />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-sbi-blue opacity-0 transition-opacity group-hover:opacity-100">
                Open module <ArrowRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

const WHY_NOW = [
  {
    icon: Zap,
    title: "Agentic payment delegation went live",
    body: "Pine Labs' P3P (11 June 2026) and the Razorpay–NPCI agentic pilots let an AI agent complete a UPI payment without a human auth step at transaction time. CounterPilot points that same primitive at banking adoption instead of commerce checkout.",
  },
  {
    icon: Repeat,
    title: "SBI already spent its capital on the app",
    body: "YONO 2.0 unified mobile + internet banking onto one backend for up to 200M users. What's missing isn't a better app — it's the mechanism that converts an offline visit into a digital first-use.",
  },
  {
    icon: ShieldCheck,
    title: "Vernacular voice is now free infrastructure",
    body: "MeitY's open-source VoicERA on BHASHINI, plus Sarvam and Gnani.ai, make vernacular voice a commodity utility. We consume it inside the Recall Engine — we don't claim it as a moat.",
  },
];

function WhyNow() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionLabel>Why Now</SectionLabel>
      <h2 className="mt-6 max-w-2xl text-3xl font-extrabold tracking-tight text-sbi-navy sm:text-4xl">
        The infrastructure just changed.
      </h2>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {WHY_NOW.map((w) => (
          <div key={w.title} className="card p-7">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-sbi-navy/5 text-sbi-blue">
              <w.icon size={20} />
            </span>
            <h3 className="mt-4 text-lg font-bold text-sbi-navy">{w.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{w.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function BusinessCase() {
  const b = BUSINESS_CASE;
  return (
    <section className="border-y border-slate-200 bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionLabel>Business Case · Conservative</SectionLabel>
        <h2 className="mt-6 max-w-3xl text-3xl font-extrabold tracking-tight text-sbi-navy sm:text-4xl">
          A defensible number that survives mental arithmetic.
        </h2>
        <p className="mt-3 max-w-2xl text-slate-500">
          We&apos;re deliberately not presenting a headline ₹2,400 Crore number. A
          narrower estimate that survives a jury member doing the math is worth
          more than a bigger one that doesn&apos;t.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Stat value="~52M" label="Eligible branch txns / month" />
          <Stat value="~1.08M" label="Mandates created / month (12%)" />
          <Stat value="~756K" label="Self-executed txns / month (70%)" accent />
          <Stat value={`₹${b.annualSavingCroreLow}–${b.annualSavingCroreHigh} Cr`} label="Annual saving from this mechanism" accent />
        </div>
      </div>
    </section>
  );
}

const CRITERIA = [
  ["Innovation", "First application of live mandate-delegation rails to banking adoption, not commerce checkout."],
  ["Technical Feasibility", "Built entirely on rails that already exist in production. No vapourware dependency."],
  ["Business Potential", "Lifts YONO 2.0 first-txn conversion at the moment SBI already has attention."],
  ["Scalability", "Stateless services triggered by existing teller events — scaling is a deployment question."],
  ["User Experience", "Zero new app to learn. First digital txn happens with a human teller present."],
  ["Regulatory Readiness", "Every mandate capped, single-purpose, time-boxed, in an immutable consent ledger."],
];

function Criteria() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionLabel>Aligned to SBI&apos;s Evaluation Rubric</SectionLabel>
      <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-sbi-navy sm:text-4xl">
        Designed against the rubric, not retrofitted to it.
      </h2>
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {CRITERIA.map(([k, v]) => (
          <div key={k} className="card flex gap-4 p-6">
            <CheckCircle2 className="mt-0.5 shrink-0 text-sbi-accent" size={20} />
            <div>
              <h3 className="font-bold text-sbi-navy">{k}</h3>
              <p className="mt-1 text-sm text-slate-600">{v}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const EXPLORE = [
  ["/pitch", "One-Page Pitch", "The whole thesis in five blocks."],
  ["/business", "Business Case", "Addressable volume + conservative funnel."],
  ["/landscape", "Competitive Landscape", "Prior art, and where we don't overlap."],
  ["/compliance", "Compliance & Trust", "DPDP alignment + the open RBI question."],
  ["/roadmap", "Roadmap & Risk", "Timeline to scale + risk register."],
  ["/demo", "Jury Demo", "The full story, live, in under six minutes."],
];

function ExploreCase() {
  return (
    <section className="border-t border-slate-200 bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionLabel>Explore the Full Submission</SectionLabel>
        <h2 className="mt-6 max-w-2xl text-3xl font-extrabold tracking-tight text-sbi-navy sm:text-4xl">
          Every section of the document, as a living page.
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {EXPLORE.map(([href, title, desc]) => (
            <Link
              key={href}
              href={href}
              className="group card flex items-center justify-between gap-4 p-6 transition-transform hover:-translate-y-1"
            >
              <div>
                <h3 className="font-bold text-sbi-navy">{title}</h3>
                <p className="mt-1 text-sm text-slate-500">{desc}</p>
              </div>
              <ArrowRight
                size={18}
                className="shrink-0 text-slate-300 transition-colors group-hover:text-sbi-accent"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaBand() {
  return (
    <section className="px-4 pb-20 sm:px-6">
      <div className="hero-gradient mx-auto max-w-7xl overflow-hidden rounded-3xl px-8 py-14 text-center">
        <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Not a chatbot. Not a notification engine.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-white/70">
          A mandate, handed over at the one moment trust is highest.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/demo" className="btn-accent text-base">
            Run the Jury Demo <ArrowRight size={18} />
          </Link>
          <Link href="/dashboard" className="btn-ghost text-base">
            View the Consent Ledger
          </Link>
        </div>
      </div>
    </section>
  );
}

const FOOTER_PRODUCT = [
  ["/teller", "Teller Terminal"],
  ["/mirror", "Mirror Engine"],
  ["/mandate", "Mandate Engine"],
  ["/dashboard", "Consent Ledger"],
  ["/recall", "Recall Engine"],
];
const FOOTER_CASE = [
  ["/pitch", "One-Page Pitch"],
  ["/business", "Business Case"],
  ["/landscape", "Competitive Landscape"],
  ["/compliance", "Compliance & Trust"],
  ["/roadmap", "Roadmap & Risk"],
];

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <h3 className="text-lg font-extrabold tracking-tight text-sbi-navy">
              Counter<span className="text-sbi-accent">Pilot</span>
            </h3>
            <p className="mt-2 max-w-xs text-sm text-slate-500">
              An Agentic Digital Adoption Engine built on India&apos;s new
              mandate-delegation payment rails.
            </p>
          </div>
          <FooterCol title="Live Product" links={FOOTER_PRODUCT} />
          <FooterCol title="The Case" links={FOOTER_CASE} />
          <FooterCol
            title="Walkthrough"
            links={[
              ["/demo", "Jury Demo"],
              ["/", "Overview"],
            ]}
          />
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-6 text-sm text-slate-400 sm:flex-row">
          <p>CounterPilot · SBI Hackathon @ GFF 2026 · Confidential</p>
          <p>Built on UPI mandate rails · YONO 2.0 · BHASHINI / VoicERA</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: string[][] }) {
  return (
    <div>
      <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
        {title}
      </h4>
      <ul className="mt-4 space-y-2.5">
        {links.map(([href, label]) => (
          <li key={href + label}>
            <Link
              href={href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-sbi-blue"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
