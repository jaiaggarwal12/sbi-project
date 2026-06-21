"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Monitor, Wifi, Lock, ArrowRight, User } from "lucide-react";
import { TXN_LIST, LANGUAGES } from "@/lib/data";
import type { LanguageCode, TxnTypeId } from "@/lib/types";
import { useStore } from "@/lib/store";
import { TxnIcon, SectionLabel } from "@/components/ui";
import { cn, formatINR } from "@/lib/utils";

const PRESET_AMOUNTS = [1200, 5000, 12500, 25000];

export default function TellerPage() {
  const router = useRouter();
  const recordTransaction = useStore((s) => s.recordTransaction);

  const [type, setType] = useState<TxnTypeId>("fd_renewal");
  const [amount, setAmount] = useState<number>(5000);
  const [name, setName] = useState("Lakshmi Narayan");
  const [language, setLanguage] = useState<LanguageCode>("ta");
  const [posting, setPosting] = useState(false);

  const selected = TXN_LIST.find((t) => t.id === type)!;

  function handlePost() {
    setPosting(true);
    recordTransaction({ type, amount, customerName: name.trim() || "Customer", language });
    setTimeout(() => router.push("/mirror"), 900);
  }

  return (
    <div className="min-h-[calc(100vh-61px)] bg-surface-base">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <SectionLabel>Teller Terminal · Branch Side</SectionLabel>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-sbi-navy sm:text-4xl">
              Key the transaction normally.
            </h1>
            <p className="mt-2 max-w-xl text-slate-500">
              The teller does nothing extra. The Mirror Engine listens to the
              transaction event stream read-only and lights up the
              customer-facing screen automatically.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm shadow-soft">
            <span className="flex items-center gap-1.5 font-semibold text-emerald-600">
              <Wifi size={15} /> CBS stream
            </span>
            <span className="text-slate-300">·</span>
            <span className="flex items-center gap-1.5 text-slate-500">
              <Lock size={14} /> Read-only
            </span>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-5">
          {/* Form */}
          <div className="card p-6 lg:col-span-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
              Transaction Entry
            </h2>

            <div className="mt-5">
              <p className="label mb-2">Transaction Type</p>
              <div className="grid grid-cols-2 gap-3">
                {TXN_LIST.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setType(t.id)}
                    className={cn(
                      "flex items-center gap-3 rounded-xl border p-3.5 text-left transition-all",
                      type === t.id
                        ? "border-sbi-accent bg-sbi-accent/5 ring-2 ring-sbi-accent/30"
                        : "border-slate-200 hover:border-slate-300"
                    )}
                  >
                    <span
                      className={cn(
                        "grid h-10 w-10 shrink-0 place-items-center rounded-lg",
                        type === t.id
                          ? "bg-sbi-blue text-white"
                          : "bg-surface-muted text-sbi-blue"
                      )}
                    >
                      <TxnIcon name={t.icon} className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-bold text-sbi-navy">
                        {t.shortLabel}
                      </div>
                      <div className="text-xs text-slate-400">
                        {t.mandatable ? "Mandatable" : "Enquiry only"}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label className="label mb-2 block">Amount (INR)</label>
                <input
                  type="number"
                  value={amount}
                  min={0}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="input"
                />
                <div className="mt-2 flex flex-wrap gap-2">
                  {PRESET_AMOUNTS.map((a) => (
                    <button
                      key={a}
                      onClick={() => setAmount(a)}
                      className="chip bg-surface-muted text-slate-600 hover:bg-sbi-accent/10 hover:text-sbi-blue"
                    >
                      {formatINR(a)}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="label mb-2 block">Customer Name</label>
                <div className="relative">
                  <User
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="input pl-9"
                    placeholder="Customer name"
                  />
                </div>
              </div>
            </div>

            <div className="mt-5">
              <label className="label mb-2 block">
                Preferred Language (for Recall)
              </label>
              <div className="flex flex-wrap gap-2">
                {LANGUAGES.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => setLanguage(l.code)}
                    className={cn(
                      "rounded-lg border px-3 py-1.5 text-sm font-semibold transition",
                      language === l.code
                        ? "border-sbi-blue bg-sbi-blue text-white"
                        : "border-slate-200 text-slate-600 hover:border-slate-300"
                    )}
                  >
                    {l.native}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handlePost}
              disabled={posting}
              className="btn-primary mt-7 w-full text-base"
            >
              {posting ? "Posting to CBS…" : "Post Transaction"}
              {!posting && <ArrowRight size={18} />}
            </button>
          </div>

          {/* Receipt preview */}
          <div className="lg:col-span-2">
            <div className="card sticky top-24 overflow-hidden">
              <div className="flex items-center gap-2 border-b border-slate-100 bg-surface-muted px-5 py-3">
                <Monitor size={16} className="text-slate-400" />
                <span className="text-sm font-bold text-slate-500">
                  Teller Screen Preview
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-sbi-blue text-white">
                    <TxnIcon name={selected.icon} className="h-6 w-6" />
                  </span>
                  <div>
                    <div className="text-lg font-bold text-sbi-navy">
                      {selected.label}
                    </div>
                    <div className="text-xs text-slate-400">
                      SBI Core Banking · Branch 04129
                    </div>
                  </div>
                </div>

                <motion.div
                  key={amount}
                  initial={{ opacity: 0.4 }}
                  animate={{ opacity: 1 }}
                  className="mt-6 rounded-xl bg-surface-muted p-5"
                >
                  <p className="label">Amount</p>
                  <p className="mt-1 text-3xl font-extrabold text-sbi-navy">
                    {formatINR(amount)}
                  </p>
                </motion.div>

                <dl className="mt-5 space-y-3 text-sm">
                  <Row k="Customer" v={name || "—"} />
                  <Row k="Est. counter time" v={`~${Math.round(selected.counterSeconds / 60)} min`} />
                  <Row k="On YONO" v={`${selected.yonoSeconds} sec`} />
                  <Row
                    k="Mandate eligible"
                    v={selected.mandatable ? "Yes" : "No"}
                  />
                </dl>

                <div className="mt-5 rounded-xl border border-dashed border-sbi-accent/40 bg-sbi-accent/5 p-3 text-xs text-slate-600">
                  On posting, the Mirror Engine renders the side-by-side
                  comparison on the customer screen within 200ms.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-slate-400">{k}</dt>
      <dd className="font-semibold text-sbi-navy">{v}</dd>
    </div>
  );
}
