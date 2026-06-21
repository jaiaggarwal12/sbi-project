import { cn } from "@/lib/utils";

export function Logo({
  className,
  variant = "dark",
}: {
  className?: string;
  variant?: "dark" | "light";
}) {
  const text = variant === "light" ? "text-white" : "text-sbi-navy";
  const sub = variant === "light" ? "text-white/60" : "text-slate-400";
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-sbi-blue to-sbi-accent shadow-soft">
        <span className="absolute inset-0 rounded-xl ring-1 ring-white/30" />
        <CompassMark />
      </span>
      <span className="leading-tight">
        <span className={cn("block text-[15px] font-extrabold tracking-tight", text)}>
          Counter<span className="text-sbi-accent">Pilot</span>
        </span>
        <span className={cn("block text-[10px] font-semibold uppercase tracking-[0.18em]", sub)}>
          Agentic Adoption
        </span>
      </span>
    </div>
  );
}

function CompassMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="relative">
      <circle cx="12" cy="12" r="9" stroke="white" strokeWidth="1.6" opacity="0.85" />
      <path
        d="M12 5.5l2.2 4.3 4.3 2.2-4.3 2.2L12 18.5l-2.2-4.3L5.5 12l4.3-2.2L12 5.5z"
        fill="white"
      />
    </svg>
  );
}
