import { PageHeader } from "@/components/PageHeader";
import { COMPETITORS } from "@/lib/content";
import { ArrowRight } from "lucide-react";

export const metadata = { title: "Competitive Landscape — CounterPilot" };

export default function LandscapePage() {
  return (
    <div className="bg-surface-base">
      <PageHeader
        eyebrow="Competitive Landscape"
        title="We looked for prior art before committing to this direction."
        intro="Here is what already exists — and specifically where CounterPilot does not overlap with it."
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        {/* Desktop table */}
        <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card lg:block">
          <table className="w-full text-left text-sm">
            <thead className="bg-sbi-navy text-white">
              <tr>
                <th className="w-1/4 px-5 py-3.5 text-xs font-bold uppercase tracking-wider">
                  What Exists Today
                </th>
                <th className="px-5 py-3.5 text-xs font-bold uppercase tracking-wider">
                  What It Actually Does
                </th>
                <th className="px-5 py-3.5 text-xs font-bold uppercase tracking-wider">
                  Where CounterPilot Differs
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPETITORS.map((c, i) => (
                <tr key={c.exists} className={i % 2 ? "bg-surface-muted/50" : ""}>
                  <td className="px-5 py-5 align-top font-bold text-sbi-navy">{c.exists}</td>
                  <td className="px-5 py-5 align-top text-slate-600">{c.does}</td>
                  <td className="px-5 py-5 align-top">
                    <span className="flex gap-2 text-slate-700">
                      <ArrowRight size={15} className="mt-1 shrink-0 text-sbi-accent" />
                      {c.differs}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="space-y-4 lg:hidden">
          {COMPETITORS.map((c) => (
            <div key={c.exists} className="card p-5">
              <h3 className="font-bold text-sbi-navy">{c.exists}</h3>
              <p className="mt-2 text-sm text-slate-600">{c.does}</p>
              <div className="mt-3 flex gap-2 rounded-lg bg-sbi-accent/8 p-3 text-sm text-slate-700">
                <ArrowRight size={15} className="mt-0.5 shrink-0 text-sbi-accent" />
                {c.differs}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
