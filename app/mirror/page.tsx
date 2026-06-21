"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Clock,
  Smartphone,
  Building2,
  CheckCircle2,
  RotateCcw,
  KeyRound,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { TXN_TYPES } from "@/lib/data";
import { TxnIcon } from "@/components/ui";
import { cn, maskAmount } from "@/lib/utils";

export default function MirrorPage() {
  const transactions = useStore((s) => s.transactions);
  const activeTxnId = useStore((s) => s.activeTxnId);
  const txn = useMemo(
    () => transactions.find((t) => t.id === activeTxnId) ?? transactions[0],
    [transactions, activeTxnId]
  );

  if (!txn) return <EmptyState />;

  return <MirrorScreen key={txn.id} txnId={txn.id} />;
}

function EmptyState() {
  return (
    <div className="grid min-h-[calc(100vh-61px)] place-items-center bg-surface-base px-4">
      <div className="card max-w-md p-10 text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-sbi-navy/5 text-sbi-blue">
          <Building2 size={26} />
        </span>
        <h1 className="mt-5 text-xl font-bold text-sbi-navy">
          No transaction at the counter yet
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          The Mirror Engine activates the instant a teller posts a qualifying
          transaction. Post one to see the side-by-side comparison.
        </p>
        <Link href="/teller" className="btn-primary mt-6 w-full">
          Go to Teller Terminal <ArrowRight size={17} />
        </Link>
      </div>
    </div>
  );
}

function MirrorScreen({ txnId }: { txnId: string }) {
  const txn = useStore((s) => s.transactions.find((t) => t.id === txnId))!;
  const meta = TXN_TYPES[txn.type];

  // Animation runs on a compressed timeline so the demo is watchable.
  const DURATION = 7000; // ms of wall-clock for the whole race
  const [elapsed, setElapsed] = useState(0);
  const startRef = useRef<number | null>(null);
  const [yonoDone, setYonoDone] = useState(false);
  const [counterDone, setCounterDone] = useState(false);

  useEffect(() => {
    let raf = 0;
    const tick = (now: number) => {
      if (startRef.current === null) startRef.current = now;
      const e = now - startRef.current;
      setElapsed(e);
      if (e < DURATION) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [txnId]);

  // YONO finishes at ~28% of the timeline; counter at the very end.
  const yonoProgress = Math.min(1, elapsed / (DURATION * 0.28));
  const counterProgress = Math.min(1, elapsed / DURATION);

  useEffect(() => {
    if (yonoProgress >= 1) setYonoDone(true);
  }, [yonoProgress]);
  useEffect(() => {
    if (counterProgress >= 1) setCounterDone(true);
  }, [counterProgress]);

  function replay() {
    startRef.current = null;
    setElapsed(0);
    setYonoDone(false);
    setCounterDone(false);
  }

  // Simulated "displayed clock" values
  const counterSec = Math.round(meta.counterSeconds * counterProgress);
  const yonoSec = Math.min(meta.yonoSeconds, Math.round(meta.yonoSeconds * yonoProgress * 1.0));

  return (
    <div className="min-h-[calc(100vh-61px)] hero-gradient">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="chip bg-white/10 text-white ring-1 ring-white/20">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sbi-accent" />
              Customer-Facing Screen · Mirror Engine
            </span>
            <h1 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">
              The same {meta.shortLabel.toLowerCase()} — happening twice.
            </h1>
          </div>
          <button onClick={replay} className="btn-ghost">
            <RotateCcw size={16} /> Replay
          </button>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {/* Counter side */}
          <Panel
            tone="counter"
            icon={<Building2 size={20} />}
            title="At the counter"
            subtitle="Manual, teller-assisted"
            progress={counterProgress}
            done={counterDone}
            seconds={counterSec}
            totalSeconds={meta.counterSeconds}
            txnLabel={meta.label}
            amount={maskAmount(txn.amount)}
            steps={[
              "Token & queue",
              "Form filled by hand",
              "Teller keys entry",
              "Receipt printed",
            ]}
          />

          {/* YONO side */}
          <Panel
            tone="yono"
            icon={<Smartphone size={20} />}
            title="On YONO"
            subtitle="Same action, in your pocket"
            progress={yonoProgress}
            done={yonoDone}
            seconds={yonoSec}
            totalSeconds={meta.yonoSeconds}
            txnLabel={meta.label}
            amount={maskAmount(txn.amount)}
            steps={["Open YONO", "Tap " + meta.shortLabel, "Confirm", "Done"]}
          />
        </div>

        {/* Verdict bar */}
        <AnimatePresence>
          {yonoDone && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 overflow-hidden rounded-2xl bg-white p-6 shadow-card sm:flex sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-sbi-accent/15 text-sbi-blue">
                  <Clock size={22} />
                </span>
                <div>
                  <p className="text-lg font-extrabold text-sbi-navy">
                    This just took ~{Math.round(meta.counterSeconds / 60)} minutes
                    at the counter.
                  </p>
                  <p className="text-sm text-slate-500">
                    The same thing on YONO —{" "}
                    <span className="font-bold text-sbi-accent">
                      {meta.yonoSeconds} seconds.
                    </span>{" "}
                    {meta.mandatable
                      ? "Want YONO to do the next one for you?"
                      : "You can check this yourself anytime on YONO."}
                  </p>
                </div>
              </div>
              {meta.mandatable && (
                <Link href="/mandate" className="btn-accent mt-4 sm:mt-0">
                  <KeyRound size={17} /> Set up the mandate
                </Link>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <p className="mt-5 text-center text-xs text-white/50">
          PII-safe: only transaction type and masked amount are shown on the
          customer screen. No account number, no full balance — ever.
        </p>
      </div>
    </div>
  );
}

function Panel({
  tone,
  icon,
  title,
  subtitle,
  progress,
  done,
  seconds,
  totalSeconds,
  txnLabel,
  amount,
  steps,
}: {
  tone: "counter" | "yono";
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  progress: number;
  done: boolean;
  seconds: number;
  totalSeconds: number;
  txnLabel: string;
  amount: string;
  steps: string[];
}) {
  const isYono = tone === "yono";
  const activeStep = Math.min(steps.length - 1, Math.floor(progress * steps.length));

  return (
    <motion.div
      layout
      className={cn(
        "relative overflow-hidden rounded-2xl border p-6",
        isYono
          ? "border-sbi-accent/40 bg-white shadow-glow"
          : "border-white/15 bg-white/8 backdrop-blur"
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span
            className={cn(
              "grid h-11 w-11 place-items-center rounded-xl",
              isYono ? "bg-sbi-accent text-sbi-ink" : "bg-white/15 text-white"
            )}
          >
            {icon}
          </span>
          <div>
            <h3 className={cn("font-bold", isYono ? "text-sbi-navy" : "text-white")}>
              {title}
            </h3>
            <p className={cn("text-xs", isYono ? "text-slate-400" : "text-white/50")}>
              {subtitle}
            </p>
          </div>
        </div>
        <div
          className={cn(
            "rounded-lg px-3 py-1.5 font-mono text-lg font-bold tabular-nums",
            isYono ? "bg-sbi-accent/10 text-sbi-blue" : "bg-white/10 text-white"
          )}
        >
          {seconds}s
        </div>
      </div>

      <div className={cn("mt-5 rounded-xl p-4", isYono ? "bg-surface-muted" : "bg-white/5")}>
        <p className={cn("text-xs font-semibold", isYono ? "text-slate-400" : "text-white/50")}>
          {txnLabel}
        </p>
        <p className={cn("mt-1 text-2xl font-extrabold", isYono ? "text-sbi-navy" : "text-white")}>
          {amount}
        </p>
      </div>

      {/* Steps */}
      <ul className="mt-5 space-y-2.5">
        {steps.map((s, i) => {
          const reached = done || i <= activeStep;
          const current = !done && i === activeStep;
          return (
            <li key={s} className="flex items-center gap-3">
              <span
                className={cn(
                  "grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-bold transition-colors",
                  reached
                    ? isYono
                      ? "bg-sbi-accent text-sbi-ink"
                      : "bg-white text-sbi-navy"
                    : isYono
                    ? "bg-slate-200 text-slate-400"
                    : "bg-white/10 text-white/40"
                )}
              >
                {reached ? <CheckCircle2 size={14} /> : i + 1}
              </span>
              <span
                className={cn(
                  "text-sm transition-colors",
                  current && "font-bold",
                  reached
                    ? isYono
                      ? "text-sbi-navy"
                      : "text-white"
                    : isYono
                    ? "text-slate-400"
                    : "text-white/40"
                )}
              >
                {s}
              </span>
              {current && (
                <span className={cn("h-1.5 w-1.5 animate-pulse rounded-full", isYono ? "bg-sbi-accent" : "bg-white")} />
              )}
            </li>
          );
        })}
      </ul>

      {/* Progress bar */}
      <div className={cn("mt-5 h-2 overflow-hidden rounded-full", isYono ? "bg-slate-100" : "bg-white/10")}>
        <motion.div
          className={cn("h-full rounded-full", isYono ? "bg-sbi-accent" : "bg-white/70")}
          animate={{ width: `${progress * 100}%` }}
          transition={{ ease: "linear", duration: 0.1 }}
        />
      </div>

      {done && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className={cn(
            "mt-4 flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold",
            isYono ? "bg-emerald-50 text-emerald-700" : "bg-white/10 text-white"
          )}
        >
          <CheckCircle2 size={16} />
          {isYono ? `Completed in ${totalSeconds}s` : "Completed at counter"}
        </motion.div>
      )}
    </motion.div>
  );
}
