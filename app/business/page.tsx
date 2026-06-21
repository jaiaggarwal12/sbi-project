import { PageHeader } from "@/components/PageHeader";
import { Stat } from "@/components/ui";
import { ADDRESSABLE_VOLUME, FUNNEL } from "@/lib/content";
import { BUSINESS_CASE } from "@/lib/data";
import { TrendingUp, Info } from "lucide-react";

export const metadata = { title: "Business Case — CounterPilot" };

export default function BusinessPage() {
  return (
    <div className="bg-surface-base">
      <PageHeader
        eyebrow="Business Case · Conservative"
        title="A defensible number that survives mental arithmetic."
        intro="Scoped narrower than a full migration platform by design — three transaction types, one mandate per customer at a time. The ROI case is built on that narrower scope, not SBI's full 430M-customer offline base."
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Stat value="~52M" label="Eligible branch txns / month" />
          <Stat value="~1.08M" label="Mandates created / month" />
          <Stat value="~756K" label="Self-executed txns / month" accent />
          <Stat
            value={`₹${BUSINESS_CASE.annualSavingCroreLow}–${BUSINESS_CASE.annualSavingCroreHigh} Cr`}
            label="Annual saving, this mechanism alone"
            accent
          />
        </div>

        {/* Addressable volume */}
        <h2 className="mt-14 text-2xl font-extrabold tracking-tight text-sbi-navy">
          Addressable Volume
        </h2>
        <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
          <table className="w-full text-left text-sm">
            <thead className="bg-sbi-navy text-white">
              <tr>
                <Th>Transaction Type</Th>
                <Th>Branch Visits / Month</Th>
                <Th>Avg. Branch Cost</Th>
                <Th>YONO Equivalent</Th>
              </tr>
            </thead>
            <tbody>
              {ADDRESSABLE_VOLUME.map((r, i) => (
                <tr key={r.type} className={i % 2 ? "bg-surface-muted/50" : ""}>
                  <Td className="font-semibold text-sbi-navy">{r.type}</Td>
                  <Td>{r.visits}</Td>
                  <Td>{r.branchCost}</Td>
                  <Td className="font-semibold text-sbi-accent">{r.yonoCost}</Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Funnel */}
        <h2 className="mt-14 text-2xl font-extrabold tracking-tight text-sbi-navy">
          Conversion Funnel — Conservative Case
        </h2>
        <div className="mt-5 space-y-3">
          {FUNNEL.map((row, i) => (
            <div
              key={row.stage}
              className={`card flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between ${
                row.emphasis ? "ring-2 ring-sbi-accent" : ""
              }`}
            >
              <div className="flex items-start gap-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sbi-blue text-sm font-bold text-white">
                  {i + 1}
                </span>
                <div>
                  <div className="font-bold text-sbi-navy">{row.stage}</div>
                  <div className="text-sm text-slate-500">{row.assumption}</div>
                </div>
              </div>
              <div
                className={`shrink-0 text-2xl font-extrabold tabular-nums ${
                  row.emphasis ? "text-sbi-accent" : "text-sbi-navy"
                }`}
              >
                {row.volume}
              </div>
            </div>
          ))}
        </div>

        {/* ROI callout */}
        <div className="mt-10 flex flex-col gap-4 rounded-2xl bg-sbi-navy p-8 text-white sm:flex-row sm:items-center">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-sbi-accent/20 text-sbi-accent">
            <TrendingUp size={26} />
          </span>
          <p className="text-lg leading-relaxed text-white/90">
            At <span className="font-bold text-white">~756K</span> digital-converted
            transactions per month and a conservative{" "}
            <span className="font-bold text-white">₹100</span> average branch-cost
            saving each, the addressable saving from this single mechanism is{" "}
            <span className="font-bold text-sbi-accent">₹70–90 Crore per year</span>{" "}
            — before any second-category mandate, and before the upstream value of a
            first successful digital transaction on retention and cross-sell.
          </p>
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-xl bg-surface-muted p-4 text-sm text-slate-600">
          <Info size={18} className="mt-0.5 shrink-0 text-sbi-blue" />
          <span>
            We deliberately don&apos;t present a headline ₹2,400 Crore number. A
            narrower, defensible estimate that survives a jury member doing the
            arithmetic in their head is worth more than a bigger one that
            doesn&apos;t.
          </span>
        </div>
      </section>
    </div>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return <th className="px-5 py-3.5 text-xs font-bold uppercase tracking-wider">{children}</th>;
}
function Td({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <td className={`px-5 py-4 text-slate-600 ${className}`}>{children}</td>;
}
