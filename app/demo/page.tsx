"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  Building2,
  Monitor,
  KeyRound,
  ScrollText,
  Zap,
  Smartphone,
  ShieldCheck,
  RotateCcw,
  CheckCircle2,
  PlayCircle,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { TXN_TYPES } from "@/lib/data";
import { SectionLabel, StatusBadge } from "@/components/ui";
import { cn, formatINR, formatTime } from "@/lib/utils";

interface Step {
  n: number;
  icon: typeof Building2;
  title: string;
  jurySees: string;
}

const STEPS: Step[] = [
  { n: 1, icon: Building2, title: "Counter transaction", jurySees: "Actor renews an FD at a simulated teller terminal. Teller keys it normally." },
  { n: 2, icon: Monitor, title: "Mirror Engine lights up", jurySees: "Customer screen auto-shows the same FD renewal completing on YONO, side by side with the counter." },
  { n: 3, icon: KeyRound, title: "Mandate created", jurySees: "Customer taps “Let YONO do this next time”, sets a ₹5,000 cap, single FD renewal, 90-day validity." },
  { n: 4, icon: ScrollText, title: "Consent ledger entry", jurySees: "Live ledger entry appears — scope, cap, expiry, revocation state, all visible and timestamped." },
  { n: 5, icon: Zap, title: "90 days later — autonomous execution", jurySees: "Mandate Engine executes the next FD renewal on sandbox YONO with zero human key-presses, within cap." },
  { n: 6, icon: Smartphone, title: "Recall message", jurySees: "Recall WhatsApp message displays on a phone prop, referencing the original counter moment, with a vernacular voice note." },
  { n: 7, icon: ShieldCheck, title: "Full audit trail", jurySees: "Jury is shown the end-to-end audit trail — the artifact answering Regulatory Readiness directly." },
];

const DEMO = {
  name: "Lakshmi Narayan",
  type: "fd_renewal" as const,
  amount: 5000,
  language: "ta" as const,
};

export default function DemoPage() {
  const [step, setStep] = useState(0);
  const recordTransaction = useStore((s) => s.recordTransaction);
  const createMandate = useStore((s) => s.createMandate);
  const executeMandate = useStore((s) => s.executeMandate);
  const reset = useStore((s) => s.reset);

  const [txnId, setTxnId] = useState<string | null>(null);
  const [mandateId, setMandateId] = useState<string | null>(null);
  const [recall, setRecall] = useState<string | null>(null);

  const ledger = useStore((s) => s.ledger);
  const mandate = useStore((s) => s.mandates.find((m) => m.id === mandateId));

  function go(next: number) {
    // Trigger side effects as the jury advances.
    if (next === 1 && !txnId) {
      const t = recordTransaction({ ...DEMO, customerName: DEMO.name });
      setTxnId(t.id);
    }
    if (next === 3 && !mandateId && txnId) {
      const m = createMandate({
        sourceTxnId: txnId,
        customerName: DEMO.name,
        type: DEMO.type,
        cap: DEMO.amount,
        validityDays: 90,
        recurring: false,
        language: DEMO.language,
      });
      setMandateId(m.id);
    }
    if (next === 4 && mandateId) {
      executeMandate(mandateId);
    }
    if (next === 5 && !recall) {
      fetch("/api/recall", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: DEMO.name,
          type: DEMO.type,
          language: DEMO.language,
          amount: DEMO.amount,
        }),
      })
        .then((r) => r.json())
        .then((d) => setRecall(d.message))
        .catch(() => setRecall(null));
    }
    setStep(next);
  }

  function restart() {
    reset();
    setStep(0);
    setTxnId(null);
    setMandateId(null);
    setRecall(null);
  }

  const current = STEPS[step];

  return (
    <div className="min-h-[calc(100vh-61px)] bg-surface-base">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <SectionLabel>Jury Round · Live End-to-End</SectionLabel>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-sbi-navy sm:text-4xl">
              The full CounterPilot story in seven steps.
            </h1>
            <p className="mt-2 max-w-2xl text-slate-500">
              Built to be shown live in under six minutes on a sandboxed core
              banking and YONO environment.
            </p>
          </div>
          <button onClick={restart} className="btn-ghost">
            <RotateCcw size={16} /> Restart
          </button>
        </div>

        {/* Progress rail */}
        <div className="mt-8 flex items-center gap-1.5 overflow-x-auto pb-2">
          {STEPS.map((s, i) => (
            <button
              key={s.n}
              onClick={() => i <= step && setStep(i)}
              className={cn(
                "flex shrink-0 items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold transition",
                i === step
                  ? "bg-sbi-blue text-white"
                  : i < step
                  ? "bg-sbi-accent/15 text-sbi-blue"
                  : "bg-white text-slate-400 ring-1 ring-slate-200"
              )}
            >
              <span className="grid h-5 w-5 place-items-center rounded-full bg-white/20">
                {i < step ? <CheckCircle2 size={13} /> : s.n}
              </span>
              <span className="hidden sm:inline">{s.title}</span>
            </button>
          ))}
        </div>

        {/* Stage */}
        <div className="mt-6 grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                className="card overflow-hidden"
              >
                <div className="flex items-center gap-3 border-b border-slate-100 bg-surface-muted px-6 py-4">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-sbi-blue text-white">
                    <current.icon size={20} />
                  </span>
                  <div>
                    <div className="label">Step {current.n} of 7</div>
                    <div className="text-lg font-bold text-sbi-navy">{current.title}</div>
                  </div>
                </div>
                <div className="p-6">
                  <Stage
                    step={step}
                    txnId={txnId}
                    mandate={mandate}
                    recall={recall}
                  />
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-5 flex items-center justify-between">
              <button
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                disabled={step === 0}
                className="btn-ghost"
              >
                <ArrowLeft size={17} /> Back
              </button>
              {step < STEPS.length - 1 ? (
                <button onClick={() => go(step + 1)} className="btn-primary">
                  Next step <ArrowRight size={17} />
                </button>
              ) : (
                <Link href="/dashboard" className="btn-accent">
                  Open full ledger <ArrowRight size={17} />
                </Link>
              )}
            </div>
          </div>

          {/* What the jury sees */}
          <div className="lg:col-span-2">
            <div className="card sticky top-24 p-6">
              <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-500">
                <PlayCircle size={16} /> What the jury sees
              </h3>
              <p className="mt-4 text-lg font-semibold leading-relaxed text-sbi-navy">
                {current.jurySees}
              </p>

              <div className="mt-6 rounded-xl bg-surface-muted p-4">
                <div className="label mb-2">Live ledger</div>
                {ledger.length === 0 ? (
                  <p className="text-sm text-slate-400">
                    Entries appear as you advance through the demo.
                  </p>
                ) : (
                  <ol className="space-y-2">
                    {ledger.slice(0, 4).map((e) => (
                      <li key={e.id} className="flex items-start gap-2 text-xs">
                        <span className="mt-0.5 font-mono text-slate-400">
                          {formatTime(e.timestamp)}
                        </span>
                        <span className="font-semibold capitalize text-sbi-blue">
                          {e.event}
                        </span>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stage({
  step,
  txnId,
  mandate,
  recall,
}: {
  step: number;
  txnId: string | null;
  mandate: ReturnType<typeof useStore.getState>["mandates"][number] | undefined;
  recall: string | null;
}) {
  const meta = TXN_TYPES[DEMO.type];

  if (step === 0) {
    return (
      <div className="text-center">
        <p className="text-slate-600">
          Press <span className="font-bold text-sbi-blue">Next step</span> to begin.
          We&apos;ll walk a real customer — {DEMO.name}, renewing a Fixed Deposit
          — through the entire CounterPilot flow, end to end.
        </p>
        <div className="mt-6 grid grid-cols-3 gap-3 text-left">
          {[
            ["Mirror", "See it twice"],
            ["Mandate", "Hand it over"],
            ["Recall", "One reminder"],
          ].map(([a, b]) => (
            <div key={a} className="rounded-xl bg-surface-muted p-4">
              <div className="font-bold text-sbi-navy">{a}</div>
              <div className="text-xs text-slate-400">{b}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="grid gap-4 sm:grid-cols-2">
        <Card title="At the counter" tone="muted">
          <Row k="Transaction" v={meta.label} />
          <Row k="Amount" v={formatINR(DEMO.amount)} />
          <Row k="Customer" v={DEMO.name} />
          <Row k="Counter time" v={`~${Math.round(meta.counterSeconds / 60)} min`} />
        </Card>
        <Card title="On YONO" tone="accent">
          <Row k="Same transaction" v={meta.label} />
          <Row k="Time on YONO" v={`${meta.yonoSeconds} sec`} />
          <div className="mt-3 rounded-lg bg-white/60 px-3 py-2 text-sm text-sbi-blue">
            Mirror Engine renders this side-by-side in under 200ms.
          </div>
        </Card>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <RaceBar label="Counter" seconds={meta.counterSeconds} slow />
          <RaceBar label="YONO" seconds={meta.yonoSeconds} />
        </div>
        <div className="rounded-xl bg-sbi-accent/8 p-4 text-center text-sbi-blue">
          <span className="font-bold">
            ~{Math.round(meta.counterSeconds / 60)} minutes at the counter vs {meta.yonoSeconds} seconds on YONO.
          </span>
          <Link href="/mirror" className="ml-2 inline-flex items-center gap-1 font-bold underline">
            Open full Mirror screen <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    );
  }

  if (step === 3 || step === 4) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="font-bold text-sbi-navy">Mandate</h4>
          {mandate && <StatusBadge status={mandate.status} />}
        </div>
        {mandate ? (
          <div className="space-y-2.5">
            <Row k="Mandate ID" v={mandate.id} mono />
            <Row k="UPI Auth" v={mandate.authRef} mono />
            <Row k="Type" v={TXN_TYPES[mandate.type].label} />
            <Row k="Cap" v={formatINR(mandate.cap)} />
            <Row k="Validity" v={`${mandate.validityDays} days · single-use`} />
            {step === 4 && mandate.status === "executed" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700"
              >
                <CheckCircle2 className="mb-1 inline" size={16} /> Autonomously
                executed for {formatINR(mandate.executedAmount ?? mandate.cap)} on
                sandbox YONO — zero human key-presses, within the agreed cap.
              </motion.div>
            )}
          </div>
        ) : (
          <p className="text-slate-400">Advancing creates the mandate…</p>
        )}
      </div>
    );
  }

  if (step === 5) {
    return (
      <div className="space-y-4">
        <div className="rounded-2xl rounded-tl-sm bg-[#dcf8c6] p-4 shadow-sm">
          <p className="text-sm leading-relaxed text-slate-800">
            {recall ?? "Generating vernacular recall message…"}
          </p>
          <div className="mt-3 flex items-center gap-2 rounded-lg bg-white/60 px-3 py-2 text-xs font-semibold text-[#075E54]">
            🎙️ Vernacular voice note · BHASHINI / VoicERA
          </div>
        </div>
        <Link href="/recall" className="inline-flex items-center gap-1 text-sm font-bold text-sbi-blue underline">
          Open full Recall screen <ArrowRight size={13} />
        </Link>
      </div>
    );
  }

  // step 6 — audit trail
  return (
    <div className="space-y-3">
      <p className="text-slate-600">
        The complete lifecycle — creation, autonomous execution, and (on demand)
        revocation — is written to an immutable, timestamped consent ledger. This
        is the artifact that answers the Regulatory Readiness criterion directly.
      </p>
      <Link href="/dashboard" className="btn-primary w-full">
        <ScrollText size={17} /> View the full audit trail
      </Link>
    </div>
  );
}

function RaceBar({ label, seconds, slow }: { label: string; seconds: number; slow?: boolean }) {
  return (
    <div className={cn("rounded-xl p-4", slow ? "bg-surface-muted" : "bg-sbi-accent/8")}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-sbi-navy">{label}</span>
        <span className="font-mono text-sm font-bold text-sbi-blue">{seconds}s</span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-white">
        <motion.div
          className={cn("h-full rounded-full", slow ? "bg-slate-400" : "bg-sbi-accent")}
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: slow ? 3.2 : 0.8, ease: "linear" }}
        />
      </div>
    </div>
  );
}

function Card({
  title,
  tone,
  children,
}: {
  title: string;
  tone: "muted" | "accent";
  children: React.ReactNode;
}) {
  return (
    <div className={cn("rounded-xl p-5", tone === "accent" ? "bg-sbi-accent/8" : "bg-surface-muted")}>
      <h4 className="mb-3 font-bold text-sbi-navy">{title}</h4>
      <div className="space-y-2.5">{children}</div>
    </div>
  );
}

function Row({ k, v, mono }: { k: string; v: string; mono?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-sm text-slate-400">{k}</span>
      <span className={cn("text-right text-sm font-bold text-sbi-navy", mono && "font-mono")}>
        {v}
      </span>
    </div>
  );
}
