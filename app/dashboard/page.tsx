"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ScrollText,
  Zap,
  Ban,
  PlusCircle,
  Clock4,
  Trash2,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { TXN_TYPES } from "@/lib/data";
import type { ConsentLedgerEntry, MandateStatus } from "@/lib/types";
import { SectionLabel, StatusBadge, TxnIcon } from "@/components/ui";
import { cn, formatINR, formatDateTime, formatTime } from "@/lib/utils";

export default function DashboardPage() {
  const mandates = useStore((s) => s.mandates);
  const ledger = useStore((s) => s.ledger);
  const executeMandate = useStore((s) => s.executeMandate);
  const revokeMandate = useStore((s) => s.revokeMandate);
  const reset = useStore((s) => s.reset);

  // Avoid hydration mismatch from persisted store.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const counts = mandates.reduce(
    (acc, m) => {
      acc[m.status]++;
      return acc;
    },
    { active: 0, executed: 0, revoked: 0, expired: 0 } as Record<MandateStatus, number>
  );

  return (
    <div className="min-h-[calc(100vh-61px)] bg-surface-base">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <SectionLabel>Jury-Facing Dashboard · Consent Ledger</SectionLabel>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-sbi-navy sm:text-4xl">
              Every mandate, fully auditable.
            </h1>
            <p className="mt-2 max-w-2xl text-slate-500">
              Scope, cap, expiry, and revocation state — all visible and
              timestamped. This immutable ledger is the artifact that answers the
              Regulatory Readiness criterion directly.
            </p>
          </div>
          {mounted && mandates.length > 0 && (
            <button
              onClick={reset}
              className="btn-ghost text-rose-600"
              title="Clear demo data"
            >
              <Trash2 size={16} /> Reset demo data
            </button>
          )}
        </div>

        {/* Stat strip */}
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <StatCard label="Active" value={mounted ? counts.active : 0} tone="emerald" />
          <StatCard label="Executed" value={mounted ? counts.executed : 0} tone="accent" />
          <StatCard label="Revoked" value={mounted ? counts.revoked : 0} tone="rose" />
          <StatCard label="Expired" value={mounted ? counts.expired : 0} tone="slate" />
        </div>

        {!mounted ? null : mandates.length === 0 ? (
          <EmptyLedger />
        ) : (
          <div className="mt-8 grid gap-6 lg:grid-cols-5">
            {/* Mandates */}
            <div className="space-y-4 lg:col-span-3">
              <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-500">
                <ShieldCheck size={16} /> Mandates ({mandates.length})
              </h2>
              {mandates.map((m) => {
                const meta = TXN_TYPES[m.type];
                return (
                  <motion.div layout key={m.id} className="card p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="grid h-11 w-11 place-items-center rounded-xl bg-sbi-navy/5 text-sbi-blue">
                          <TxnIcon name={meta.icon} className="h-5 w-5" />
                        </span>
                        <div>
                          <div className="font-bold text-sbi-navy">{meta.label}</div>
                          <div className="font-mono text-xs text-slate-400">
                            {m.id} · {m.authRef}
                          </div>
                        </div>
                      </div>
                      <StatusBadge status={m.status} />
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      <MiniStat k="Customer" v={m.customerName} />
                      <MiniStat k="Cap" v={formatINR(m.cap)} />
                      <MiniStat k="Validity" v={`${m.validityDays}d`} />
                      <MiniStat k="Expires" v={formatDateTime(m.expiresAt)} />
                    </div>

                    {m.status === "executed" && m.executedAmount != null && (
                      <div className="mt-3 rounded-lg bg-sbi-accent/8 px-3 py-2 text-sm text-sbi-blue">
                        Autonomously executed for{" "}
                        <span className="font-bold">{formatINR(m.executedAmount)}</span> on{" "}
                        {m.executedAt ? formatDateTime(m.executedAt) : ""} — zero
                        human key-presses.
                      </div>
                    )}

                    {(m.status === "active" || m.status === "executed") && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {m.status === "active" && (
                          <button
                            onClick={() => executeMandate(m.id)}
                            className="btn-accent px-4 py-2 text-sm"
                          >
                            <Zap size={15} /> Fast-forward: execute on YONO
                          </button>
                        )}
                        <button
                          onClick={() => revokeMandate(m.id)}
                          className="btn-ghost px-4 py-2 text-sm text-rose-600"
                        >
                          <Ban size={15} /> Revoke
                        </button>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>

            {/* Ledger timeline */}
            <div className="lg:col-span-2">
              <div className="card sticky top-24 overflow-hidden">
                <div className="flex items-center gap-2 border-b border-slate-100 bg-surface-muted px-5 py-3">
                  <ScrollText size={16} className="text-slate-400" />
                  <span className="text-sm font-bold text-slate-500">
                    Immutable Consent Ledger
                  </span>
                </div>
                <div className="max-h-[560px] overflow-y-auto p-5">
                  <ol className="relative space-y-5 border-l border-slate-200 pl-5">
                    <AnimatePresence initial={false}>
                      {ledger.map((e) => (
                        <LedgerItem key={e.id} entry={e} />
                      ))}
                    </AnimatePresence>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const EVENT_META: Record<
  ConsentLedgerEntry["event"],
  { icon: typeof Zap; cls: string }
> = {
  created: { icon: PlusCircle, cls: "bg-sbi-blue text-white" },
  executed: { icon: Zap, cls: "bg-sbi-accent text-sbi-ink" },
  revoked: { icon: Ban, cls: "bg-rose-500 text-white" },
  expired: { icon: Clock4, cls: "bg-slate-400 text-white" },
};

function LedgerItem({ entry }: { entry: ConsentLedgerEntry }) {
  const m = EVENT_META[entry.event];
  const Icon = m.icon;
  return (
    <motion.li
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      className="relative"
    >
      <span
        className={cn(
          "absolute -left-[34px] grid h-6 w-6 place-items-center rounded-full ring-4 ring-white",
          m.cls
        )}
      >
        <Icon size={13} />
      </span>
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-bold capitalize text-sbi-navy">
          {entry.event}
        </span>
        <span className="font-mono text-[11px] text-slate-400">
          {formatTime(entry.timestamp)}
        </span>
      </div>
      <p className="mt-1 text-sm leading-relaxed text-slate-600">{entry.detail}</p>
      <p className="mt-1 font-mono text-[11px] text-slate-300">{entry.mandateId}</p>
    </motion.li>
  );
}

function StatCard({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone: "emerald" | "accent" | "rose" | "slate";
}) {
  const tones = {
    emerald: "text-emerald-600",
    accent: "text-sbi-accent",
    rose: "text-rose-600",
    slate: "text-slate-500",
  };
  return (
    <div className="card p-5">
      <div className={cn("text-3xl font-extrabold", tones[tone])}>{value}</div>
      <div className="mt-1 text-sm font-medium text-slate-500">{label}</div>
    </div>
  );
}

function MiniStat({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <div className="label">{k}</div>
      <div className="mt-0.5 truncate text-sm font-semibold text-sbi-navy">{v}</div>
    </div>
  );
}

function EmptyLedger() {
  return (
    <div className="card mt-8 p-12 text-center">
      <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-sbi-navy/5 text-sbi-blue">
        <ScrollText size={26} />
      </span>
      <h2 className="mt-5 text-xl font-bold text-sbi-navy">
        No mandates in the ledger yet
      </h2>
      <p className="mt-2 text-sm text-slate-500">
        Create a mandate to see it appear here with a full, timestamped audit
        trail.
      </p>
      <Link href="/mandate" className="btn-primary mx-auto mt-6 w-fit">
        Create a Mandate <ArrowRight size={17} />
      </Link>
    </div>
  );
}
