"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bell,
  Sparkles,
  Play,
  Pause,
  Check,
  CheckCheck,
  Mic,
  Languages,
  Info,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { LANGUAGES, TXN_TYPES } from "@/lib/data";
import type { LanguageCode, TxnTypeId } from "@/lib/types";
import { SectionLabel } from "@/components/ui";
import { cn } from "@/lib/utils";

export default function RecallPage() {
  const mandates = useStore((s) => s.mandates);
  const transactions = useStore((s) => s.transactions);

  const seed = mandates[0] ?? transactions[0];

  const [name, setName] = useState(seed?.customerName ?? "Lakshmi Narayan");
  const [type, setType] = useState<TxnTypeId>(
    (seed && "type" in seed ? seed.type : "fd_renewal") as TxnTypeId
  );
  const [language, setLanguage] = useState<LanguageCode>(
    (seed && "language" in seed ? seed.language : "ta") as LanguageCode
  );

  const [message, setMessage] = useState<string | null>(null);
  const [source, setSource] = useState<"gemini" | "template" | null>(null);
  const [loading, setLoading] = useState(false);
  const [sentAt, setSentAt] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);

  const meta = TXN_TYPES[type];
  const langLabel = useMemo(
    () => LANGUAGES.find((l) => l.code === language)?.native ?? "English",
    [language]
  );

  async function generate() {
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch("/api/recall", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customerName: name, type, language, amount: 5000 }),
      });
      const data = await res.json();
      // Small delay to make the "generating" state visible in the demo.
      setTimeout(() => {
        setMessage(data.message);
        setSource(data.source);
        setSentAt(Date.now());
        setLoading(false);
      }, 650);
    } catch {
      setMessage(
        `Hi ${name}, remember when we did your ${meta.shortLabel.toLowerCase()} together on YONO at the branch? You can do that yourself now, any time.`
      );
      setSource("template");
      setSentAt(Date.now());
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[calc(100vh-61px)] bg-surface-base">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <SectionLabel>Recall Engine · ~30 Days Later</SectionLabel>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-sbi-navy sm:text-4xl">
          One well-aimed reminder. Then silence.
        </h1>
        <p className="mt-2 max-w-2xl text-slate-500">
          Fires exactly once, only if the customer hasn&apos;t self-initiated a
          similar transaction. References the specific shared moment — never a
          generic feature. If there&apos;s no response, the Recall Engine goes
          quiet. No cadence, no escalation.
        </p>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {/* Controls */}
          <div className="card h-fit p-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
              Compose the Recall
            </h2>

            <div className="mt-5 space-y-5">
              <div>
                <label className="label mb-2 block">Customer name</label>
                <input value={name} onChange={(e) => setName(e.target.value)} className="input" />
              </div>

              <div>
                <label className="label mb-2 block">Original transaction</label>
                <div className="grid grid-cols-3 gap-2">
                  {(["bill_payment", "fd_renewal", "emi_payment"] as TxnTypeId[]).map((t) => (
                    <button
                      key={t}
                      onClick={() => setType(t)}
                      className={cn(
                        "rounded-lg border px-2 py-2 text-xs font-semibold transition",
                        type === t
                          ? "border-sbi-blue bg-sbi-blue text-white"
                          : "border-slate-200 text-slate-600 hover:border-slate-300"
                      )}
                    >
                      {TXN_TYPES[t].shortLabel}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="label mb-2 flex items-center gap-1.5">
                  <Languages size={14} /> Vernacular language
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

              <button onClick={generate} disabled={loading} className="btn-primary w-full">
                {loading ? (
                  <>
                    <Sparkles size={17} className="animate-pulse" /> Generating…
                  </>
                ) : (
                  <>
                    <Bell size={17} /> Generate & Send Recall
                  </>
                )}
              </button>

              <div className="flex items-start gap-2 rounded-xl bg-surface-muted p-3 text-xs text-slate-500">
                <Info size={15} className="mt-0.5 shrink-0 text-sbi-blue" />
                <span>
                  Live AI generation uses Google Gemini (free tier) when{" "}
                  <code className="rounded bg-white px-1 py-0.5 font-mono">GEMINI_API_KEY</code>{" "}
                  is set. Otherwise high-quality multilingual templates are used.
                  Vernacular voice is synthesized via the free BHASHINI / VoicERA
                  stack.
                </span>
              </div>
            </div>
          </div>

          {/* Phone mockup */}
          <div className="flex justify-center">
            <PhoneMock>
              <div className="flex items-center gap-3 bg-[#075E54] px-4 py-3 text-white">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-white/20 text-sm font-bold">
                  SBI
                </span>
                <div className="leading-tight">
                  <div className="text-sm font-bold">SBI YONO</div>
                  <div className="text-[11px] text-white/70">Business Account · online</div>
                </div>
              </div>

              <div className="flex min-h-[420px] flex-col gap-3 bg-[#e5ddd5] bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2240%22 height=%2240%22><circle cx=%222%22 cy=%222%22 r=%221%22 fill=%22rgba(0,0,0,0.03)%22/></svg>')] p-4">
                <AnimatePresence>
                  {loading && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="self-start rounded-2xl rounded-tl-sm bg-white px-4 py-3 shadow"
                    >
                      <span className="flex gap-1">
                        {[0, 1, 2].map((i) => (
                          <motion.span
                            key={i}
                            className="h-2 w-2 rounded-full bg-slate-400"
                            animate={{ opacity: [0.3, 1, 0.3] }}
                            transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                          />
                        ))}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {message && !loading && (
                    <motion.div
                      initial={{ opacity: 0, y: 12, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      className="max-w-[85%] self-start space-y-2 rounded-2xl rounded-tl-sm bg-white px-3.5 py-3 shadow"
                    >
                      <p className="text-[14px] leading-relaxed text-slate-800">{message}</p>

                      {/* Voice note */}
                      <VoiceNote
                        playing={playing}
                        onToggle={() => setPlaying((p) => !p)}
                        langLabel={langLabel}
                      />

                      <div className="flex items-center justify-end gap-1 text-[10px] text-slate-400">
                        {sentAt
                          ? new Date(sentAt).toLocaleTimeString("en-IN", {
                              hour: "2-digit",
                              minute: "2-digit",
                            })
                          : ""}
                        <CheckCheck size={14} className="text-[#34B7F1]" />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {message && source && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className={cn(
                      "mt-auto self-center rounded-full px-3 py-1 text-[11px] font-semibold",
                      source === "gemini"
                        ? "bg-sbi-accent/20 text-sbi-blue"
                        : "bg-white/70 text-slate-500"
                    )}
                  >
                    {source === "gemini"
                      ? "✨ Generated live by Gemini"
                      : "Templated message (set GEMINI_API_KEY for live AI)"}
                  </motion.span>
                )}

                {!message && !loading && (
                  <div className="m-auto text-center text-sm text-slate-500">
                    <Bell className="mx-auto mb-2 opacity-40" size={28} />
                    Generate a recall to preview the WhatsApp message.
                  </div>
                )}
              </div>
            </PhoneMock>
          </div>
        </div>
      </div>
    </div>
  );
}

function VoiceNote({
  playing,
  onToggle,
  langLabel,
}: {
  playing: boolean;
  onToggle: () => void;
  langLabel: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-[#dcf8c6] px-3 py-2">
      <button
        onClick={onToggle}
        className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#075E54] text-white"
      >
        {playing ? <Pause size={16} /> : <Play size={16} />}
      </button>
      <div className="flex flex-1 items-center gap-0.5">
        {Array.from({ length: 22 }).map((_, i) => (
          <motion.span
            key={i}
            className="w-0.5 rounded-full bg-[#075E54]/50"
            style={{ height: `${6 + ((i * 7) % 16)}px` }}
            animate={playing ? { scaleY: [1, 1.5, 0.8, 1] } : { scaleY: 1 }}
            transition={{ duration: 0.6, repeat: playing ? Infinity : 0, delay: i * 0.03 }}
          />
        ))}
      </div>
      <span className="flex shrink-0 items-center gap-1 text-[10px] font-semibold text-[#075E54]">
        <Mic size={11} /> {langLabel}
      </span>
    </div>
  );
}

function PhoneMock({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full max-w-[340px] rounded-[2.5rem] border-[10px] border-sbi-ink bg-sbi-ink p-1.5 shadow-2xl">
      <div className="overflow-hidden rounded-[2rem] bg-white">
        <div className="relative">
          <div className="absolute left-1/2 top-0 z-10 h-5 w-28 -translate-x-1/2 rounded-b-2xl bg-sbi-ink" />
          {children}
        </div>
      </div>
    </div>
  );
}
