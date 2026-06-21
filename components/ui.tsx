"use client";

import { cn } from "@/lib/utils";
import {
  BookOpen,
  CreditCard,
  Landmark,
  Receipt,
  type LucideIcon,
} from "lucide-react";
import type { MandateStatus } from "@/lib/types";

const ICONS: Record<string, LucideIcon> = {
  Receipt,
  Landmark,
  CreditCard,
  BookOpen,
};

export function TxnIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICONS[name] ?? Receipt;
  return <Icon className={className} />;
}

export function SectionLabel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full bg-sbi-accent/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-sbi-blue",
        className
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-sbi-accent" />
      {children}
    </span>
  );
}

const STATUS_STYLES: Record<MandateStatus, { cls: string; label: string }> = {
  active: { cls: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200", label: "Active" },
  executed: { cls: "bg-sbi-accent/10 text-sbi-blue ring-1 ring-sbi-accent/30", label: "Executed" },
  revoked: { cls: "bg-rose-50 text-rose-700 ring-1 ring-rose-200", label: "Revoked" },
  expired: { cls: "bg-slate-100 text-slate-500 ring-1 ring-slate-200", label: "Expired" },
};

export function StatusBadge({ status }: { status: MandateStatus }) {
  const s = STATUS_STYLES[status];
  return (
    <span className={cn("chip", s.cls)}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {s.label}
    </span>
  );
}

export function Stat({
  value,
  label,
  accent,
}: {
  value: string;
  label: string;
  accent?: boolean;
}) {
  return (
    <div className="card p-5">
      <div
        className={cn(
          "text-2xl font-extrabold tracking-tight sm:text-3xl",
          accent ? "text-sbi-accent" : "text-sbi-navy"
        )}
      >
        {value}
      </div>
      <div className="mt-1 text-sm font-medium text-slate-500">{label}</div>
    </div>
  );
}
