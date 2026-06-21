import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { DPDP_PRINCIPLES } from "@/lib/content";
import { ShieldCheck, ScrollText, AlertTriangle, ArrowRight } from "lucide-react";

export const metadata = { title: "Compliance & Trust — CounterPilot" };

export default function CompliancePage() {
  return (
    <div className="bg-surface-base">
      <PageHeader
        eyebrow="Compliance & Trust Architecture"
        title="Capped, single-purpose, time-boxed — from the first build, not retrofitted."
        intro="Mandate-based agentic execution is new enough in India that the regulatory picture is still forming. We treat that as a constraint to design around, not a detail to gloss over in front of a banking jury."
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-sbi-blue text-white">
            <ShieldCheck size={20} />
          </span>
          <h2 className="text-2xl font-extrabold tracking-tight text-sbi-navy">
            DPDP Act 2023
          </h2>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {DPDP_PRINCIPLES.map((p, i) => (
            <div key={p.title} className="card flex gap-4 p-6">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sbi-accent/15 text-sm font-bold text-sbi-blue">
                {i + 1}
              </span>
              <div>
                <h3 className="font-bold text-sbi-navy">{p.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{p.body}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Open regulatory question */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-amber-200 bg-amber-50">
          <div className="flex items-center gap-3 border-b border-amber-200 bg-amber-100/60 px-6 py-4">
            <AlertTriangle size={20} className="text-amber-600" />
            <h2 className="text-lg font-bold text-amber-900">
              Open Regulatory Question — Stated Honestly
            </h2>
          </div>
          <div className="space-y-3 p-6 text-sm leading-relaxed text-amber-900/90">
            <p>
              Industry reporting on Pine Labs&apos; P3P launch has already flagged
              open questions on liability, privacy, and exactly how RBI rules apply
              to agentic commerce more broadly. CounterPilot inherits that same open
              question for banking-specific agentic execution.
            </p>
            <p className="font-semibold text-amber-900">
              Our position for the jury: design the mandate engine&apos;s caps, scope
              restrictions, and audit trail to be strict enough to operate safely
              under current guidance — and structure the architecture so it can
              tighten further as RBI guidance solidifies, rather than waiting for
              perfect clarity before building anything.
            </p>
          </div>
        </div>

        {/* Link to live ledger */}
        <div className="mt-10 flex flex-col gap-4 rounded-2xl bg-sbi-navy p-8 text-white sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-sbi-accent/20 text-sbi-accent">
              <ScrollText size={24} />
            </span>
            <div>
              <h3 className="text-lg font-bold">The audit trail is live, not an appendix.</h3>
              <p className="text-sm text-white/70">
                Every creation, execution, expiry, and revocation is timestamped in
                an immutable consent ledger.
              </p>
            </div>
          </div>
          <Link href="/dashboard" className="btn-accent shrink-0">
            Open the Consent Ledger <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </div>
  );
}
