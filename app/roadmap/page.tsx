import { PageHeader } from "@/components/PageHeader";
import { ROADMAP, RISKS, type RiskRow } from "@/lib/content";
import { cn } from "@/lib/utils";
import { CheckCircle2 } from "lucide-react";

export const metadata = { title: "Roadmap & Risk — CounterPilot" };

const PHASE_TONE = {
  now: "bg-sbi-accent text-sbi-ink",
  next: "bg-sbi-blue text-white",
  later: "bg-slate-300 text-sbi-navy",
} as const;

const LEVEL_TONE: Record<RiskRow["likelihood"], string> = {
  Low: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Medium: "bg-amber-50 text-amber-700 ring-amber-200",
  High: "bg-rose-50 text-rose-700 ring-rose-200",
};

export default function RoadmapPage() {
  return (
    <div className="bg-surface-base">
      <PageHeader
        eyebrow="Roadmap & Risk"
        title="Aligned to the actual hackathon timeline."
        intro="From idea submission through prototype, pilot, and scale — paired with a risk register that was written before a jury could ask for one."
      />

      {/* Roadmap timeline */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-extrabold tracking-tight text-sbi-navy">Roadmap</h2>
        <ol className="mt-8 relative space-y-8 border-l-2 border-slate-200 pl-8">
          {ROADMAP.map((phase) => (
            <li key={phase.title} className="relative">
              <span
                className={cn(
                  "absolute -left-[42px] grid h-7 w-7 place-items-center rounded-full ring-4 ring-surface-base",
                  PHASE_TONE[phase.status]
                )}
              >
                <span className="h-2 w-2 rounded-full bg-current" />
              </span>
              <div className="card p-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className={cn("chip", PHASE_TONE[phase.status])}>{phase.when}</span>
                  <h3 className="text-lg font-bold text-sbi-navy">{phase.title}</h3>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {phase.items.map((it) => (
                    <li key={it} className="flex gap-2.5 text-sm text-slate-600">
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-sbi-accent" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Risk register */}
      <section className="border-t border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-2xl font-extrabold tracking-tight text-sbi-navy">
            Risk Register & Mitigation
          </h2>

          <div className="mt-8 space-y-4">
            {RISKS.map((r) => (
              <div key={r.risk} className="card p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <h3 className="font-bold text-sbi-navy sm:max-w-md">{r.risk}</h3>
                  <div className="flex shrink-0 gap-2">
                    <Pill label="Likelihood" level={r.likelihood} />
                    <Pill label="Impact" level={r.impact} />
                  </div>
                </div>
                <p className="mt-3 flex gap-2 text-sm text-slate-600">
                  <span className="font-bold text-sbi-accent">Mitigation</span>
                  <span>{r.mitigation}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function Pill({ label, level }: { label: string; level: RiskRow["likelihood"] }) {
  return (
    <span
      className={cn(
        "inline-flex flex-col items-center rounded-lg px-3 py-1.5 text-xs font-bold ring-1",
        LEVEL_TONE[level]
      )}
    >
      <span className="text-[9px] font-semibold uppercase tracking-wide opacity-70">
        {label}
      </span>
      {level}
    </span>
  );
}
