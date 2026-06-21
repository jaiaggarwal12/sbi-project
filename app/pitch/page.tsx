import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { ArrowRight, Quote } from "lucide-react";

export const metadata = { title: "The One-Page Pitch — CounterPilot" };

const BLOCKS = [
  {
    k: "The Problem",
    v: "SBI just rebuilt YONO. It still doesn't have a mechanism that turns an offline customer's branch visit into their first digital transaction.",
  },
  {
    k: "The Insight",
    v: "The branch visit isn't competition for YONO — it's the highest-trust moment SBI has. CounterPilot instruments that moment instead of fighting it.",
  },
  {
    k: "The Mechanism",
    v: "Show the customer their transaction happening twice — counter and YONO, side by side. Then let them hand YONO a small, capped, revocable mandate to do it again on its own, built on the same agentic payment rails that went live in India this month.",
  },
  {
    k: "Why Now",
    v: "Mandate-based agentic execution didn't exist as production infrastructure a year ago. It does now. We are the first to point it at banking adoption instead of commerce checkout.",
  },
  {
    k: "The Return",
    v: "~756K digital-converted transactions a month from three transaction types and 8,000 branches alone — a conservative, defensible number, not a headline one.",
  },
];

export default function PitchPage() {
  return (
    <div className="bg-surface-base">
      <PageHeader
        eyebrow="The One-Page Pitch"
        title="Not a chatbot. Not a notification engine."
        intro="A mandate, handed over at the one moment trust is highest."
      />

      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <div className="space-y-5">
          {BLOCKS.map((b, i) => (
            <div key={b.k} className="card flex gap-5 p-7">
              <span className="text-5xl font-black text-slate-100">0{i + 1}</span>
              <div>
                <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-sbi-accent">
                  {b.k}
                </h2>
                <p className="mt-2 text-lg leading-relaxed text-sbi-navy">{b.v}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl bg-sbi-navy p-8 text-center text-white">
          <Quote className="mx-auto text-sbi-accent" size={28} />
          <p className="mx-auto mt-4 max-w-xl text-xl font-bold leading-relaxed">
            A mandate, handed over at the one moment trust is highest.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/demo" className="btn-accent">
              Run the Jury Demo <ArrowRight size={17} />
            </Link>
            <Link href="/business" className="btn-ghost">
              See the Business Case
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
