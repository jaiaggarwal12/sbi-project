"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  KeyRound,
  CheckCircle2,
  ArrowRight,
  Clock,
  IndianRupee,
  Repeat,
  Fingerprint,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { MANDATABLE_TYPES, TXN_TYPES } from "@/lib/data";
import type { Mandate, TxnTypeId } from "@/lib/types";
import { TxnIcon, SectionLabel } from "@/components/ui";
import { cn, formatINR, formatDateTime } from "@/lib/utils";

const CAP_PRESETS = [2000, 5000, 10000, 25000];

export default function MandatePage() {
  const transactions = useStore((s) => s.transactions);
  const activeTxnId = useStore((s) => s.activeTxnId);
  const createMandate = useStore((s) => s.createMandate);

  const sourceTxn = useMemo(
    () => transactions.find((t) => t.id === activeTxnId) ?? transactions[0],
    [transactions, activeTxnId]
  );

  const defaultType: TxnTypeId =
    sourceTxn && TXN_TYPES[sourceTxn.type].mandatable
      ? sourceTxn.type
      : "bill_payment";

  const [type, setType] = useState<TxnTypeId>(defaultType);
  const [cap, setCap] = useState<number>(sourceTxn?.amount ?? 5000);
  const [validity, setValidity] = useState<number>(90);
  const [recurring, setRecurring] = useState<boolean>(false);
  const [created, setCreated] = useState<Mandate | null>(null);

  const meta = TXN_TYPES[type];

  function handleCreate() {
    const m = createMandate({
      sourceTxnId: sourceTxn?.id ?? "TXN-DEMO",
      customerName: sourceTxn?.customerName ?? "Customer",
      type,
      cap,
      validityDays: validity,
      recurring,
      language: sourceTxn?.language ?? "en",
    });
    setCreated(m);
  }

  if (created) return <MandateCreated mandate={created} onReset={() => setCreated(null)} />;

  return (
    <div className="min-h-[calc(100vh-61px)] bg-surface-base">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <SectionLabel>Mandate Engine · At the Counter</SectionLabel>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-sbi-navy sm:text-4xl">
          “Let YONO do your next {meta.shortLabel.toLowerCase()} automatically.”
        </h1>
        <p className="mt-2 max-w-2xl text-slate-500">
          One specific proposal — never a generic “try our app”. The customer
          sets the limits. The mandate is captured using a UPI mandate-class
          authorization, the same primitive Pine Labs&apos; P3P and the
          Razorpay–NPCI pilots use for commerce.
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-5">
          <div className="card space-y-7 p-6 lg:col-span-3">
            {/* Type */}
            <Field
              n={1}
              title="Transaction type"
              hint="Fixed allowlist — single-purpose by design."
            >
              <div className="grid gap-3 sm:grid-cols-3">
                {MANDATABLE_TYPES.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => {
                      setType(t.id);
                      setValidity(Math.min(validity, t.maxValidityDays));
                    }}
                    className={cn(
                      "flex flex-col items-start gap-2 rounded-xl border p-4 text-left transition",
                      type === t.id
                        ? "border-sbi-accent bg-sbi-accent/5 ring-2 ring-sbi-accent/30"
                        : "border-slate-200 hover:border-slate-300"
                    )}
                  >
                    <span
                      className={cn(
                        "grid h-9 w-9 place-items-center rounded-lg",
                        type === t.id ? "bg-sbi-blue text-white" : "bg-surface-muted text-sbi-blue"
                      )}
                    >
                      <TxnIcon name={t.icon} className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-bold text-sbi-navy">{t.shortLabel}</span>
                  </button>
                ))}
              </div>
            </Field>

            {/* Cap */}
            <Field n={2} title="Amount cap" hint="YONO can never exceed this amount.">
              <div className="relative">
                <IndianRupee size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="number"
                  value={cap}
                  min={0}
                  onChange={(e) => setCap(Number(e.target.value))}
                  className="input pl-9 text-lg font-bold"
                />
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {CAP_PRESETS.map((c) => (
                  <button
                    key={c}
                    onClick={() => setCap(c)}
                    className={cn(
                      "chip",
                      cap === c
                        ? "bg-sbi-blue text-white"
                        : "bg-surface-muted text-slate-600 hover:bg-sbi-accent/10"
                    )}
                  >
                    {formatINR(c)}
                  </button>
                ))}
              </div>
            </Field>

            {/* Validity + recurrence */}
            <Field n={3} title="Validity & recurrence" hint={`Up to ${meta.maxValidityDays} days for this category.`}>
              <div className="grid gap-3 sm:grid-cols-3">
                {[1, 30, meta.maxValidityDays].map((d) => (
                  <button
                    key={d}
                    onClick={() => setValidity(d)}
                    className={cn(
                      "rounded-xl border p-3 text-center transition",
                      validity === d
                        ? "border-sbi-blue bg-sbi-blue text-white"
                        : "border-slate-200 text-slate-600 hover:border-slate-300"
                    )}
                  >
                    <div className="text-lg font-extrabold">{d}</div>
                    <div className="text-xs opacity-80">
                      {d === 1 ? "day · single-use" : "days"}
                    </div>
                  </button>
                ))}
              </div>
              <label className="mt-4 flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 p-3">
                <input
                  type="checkbox"
                  checked={recurring}
                  onChange={(e) => setRecurring(e.target.checked)}
                  className="h-5 w-5 accent-sbi-blue"
                />
                <span className="flex items-center gap-2 text-sm font-semibold text-sbi-navy">
                  <Repeat size={15} /> Recurring within the validity window
                </span>
              </label>
            </Field>

            <button onClick={handleCreate} className="btn-primary w-full text-base">
              <Fingerprint size={18} /> Authorize Mandate at Counter
            </button>
          </div>

          {/* Live summary */}
          <div className="lg:col-span-2">
            <div className="card sticky top-24 overflow-hidden">
              <div className="flex items-center gap-2 bg-sbi-navy px-5 py-3 text-white">
                <ShieldCheck size={17} className="text-sbi-accent" />
                <span className="text-sm font-bold">Mandate Summary</span>
              </div>
              <div className="space-y-4 p-6">
                <SummaryRow icon={<TxnIcon name={meta.icon} className="h-4 w-4" />} k="Type" v={meta.label} />
                <SummaryRow icon={<IndianRupee size={15} />} k="Cap" v={formatINR(cap)} />
                <SummaryRow icon={<Clock size={15} />} k="Validity" v={`${validity} day(s)`} />
                <SummaryRow icon={<Repeat size={15} />} k="Mode" v={recurring ? "Recurring" : "Single-use"} />

                <div className="rounded-xl bg-surface-muted p-4">
                  <p className="label">Guarantees</p>
                  <ul className="mt-2 space-y-2">
                    {[
                      "Capped — never exceeds your limit",
                      "Single-purpose — one named type only",
                      "Time-boxed — auto-expires, no silent renewal",
                      "Revocable — one tap in YONO or one SMS",
                    ].map((g) => (
                      <li key={g} className="flex gap-2 text-sm text-slate-600">
                        <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-sbi-accent" />
                        {g}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({
  n,
  title,
  hint,
  children,
}: {
  n: number;
  title: string;
  hint: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center gap-3">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-sbi-blue text-sm font-bold text-white">
          {n}
        </span>
        <div>
          <h3 className="font-bold text-sbi-navy">{title}</h3>
          <p className="text-xs text-slate-400">{hint}</p>
        </div>
      </div>
      <div className="mt-4">{children}</div>
    </div>
  );
}

function SummaryRow({ icon, k, v }: { icon: React.ReactNode; k: string; v: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="flex items-center gap-2 text-sm text-slate-400">
        <span className="text-sbi-blue">{icon}</span>
        {k}
      </span>
      <span className="text-right text-sm font-bold text-sbi-navy">{v}</span>
    </div>
  );
}

function MandateCreated({ mandate, onReset }: { mandate: Mandate; onReset: () => void }) {
  const meta = TXN_TYPES[mandate.type];
  return (
    <div className="grid min-h-[calc(100vh-61px)] place-items-center bg-surface-base px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="card w-full max-w-lg overflow-hidden"
      >
        <div className="hero-gradient px-8 py-10 text-center">
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.15, type: "spring", stiffness: 200 }}
            className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-sbi-accent text-sbi-ink"
          >
            <KeyRound size={30} />
          </motion.span>
          <h1 className="mt-5 text-2xl font-extrabold text-white">Mandate authorized</h1>
          <p className="mt-2 text-sm text-white/70">
            Captured at the counter with a human teller present — not buried in
            app settings.
          </p>
        </div>
        <div className="space-y-3 p-7">
          <Detail k="Mandate ID" v={mandate.id} mono />
          <Detail k="UPI Auth Reference" v={mandate.authRef} mono />
          <Detail k="Transaction" v={meta.label} />
          <Detail k="Cap" v={formatINR(mandate.cap)} />
          <Detail k="Validity" v={`${mandate.validityDays} day(s) · ${mandate.recurring ? "recurring" : "single-use"}`} />
          <Detail k="Expires" v={formatDateTime(mandate.expiresAt)} />

          <div className="flex flex-col gap-3 pt-3 sm:flex-row">
            <Link href="/dashboard" className="btn-primary flex-1">
              View Consent Ledger <ArrowRight size={17} />
            </Link>
            <button onClick={onReset} className="btn-ghost flex-1">
              Create Another
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function Detail({ k, v, mono }: { k: string; v: string; mono?: boolean }) {
  return (
    <div className="flex items-center justify-between border-b border-slate-100 pb-3 last:border-0">
      <span className="text-sm text-slate-400">{k}</span>
      <span className={cn("text-sm font-bold text-sbi-navy", mono && "font-mono")}>{v}</span>
    </div>
  );
}
