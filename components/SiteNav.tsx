"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Logo } from "./Logo";
import { cn } from "@/lib/utils";

interface NavItem {
  href: string;
  label: string;
}

const PRODUCT: NavItem[] = [
  { href: "/teller", label: "Teller Terminal" },
  { href: "/mirror", label: "Mirror Engine" },
  { href: "/mandate", label: "Mandate Engine" },
  { href: "/dashboard", label: "Consent Ledger" },
  { href: "/recall", label: "Recall Engine" },
];

const CASE: NavItem[] = [
  { href: "/pitch", label: "One-Page Pitch" },
  { href: "/business", label: "Business Case" },
  { href: "/landscape", label: "Competitive Landscape" },
  { href: "/compliance", label: "Compliance & Trust" },
  { href: "/roadmap", label: "Roadmap & Risk" },
];

const ALL = [
  { href: "/", label: "Overview" },
  { href: "/demo", label: "Jury Demo" },
  ...PRODUCT,
  ...CASE,
];

export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="shrink-0" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          <TopLink href="/" label="Overview" exact pathname={pathname} />
          <TopLink href="/demo" label="Jury Demo" pathname={pathname} />
          <Dropdown label="Product" items={PRODUCT} pathname={pathname} />
          <Dropdown label="The Case" items={CASE} pathname={pathname} />
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/demo" className="btn-accent px-4 py-2 text-sm">
            Run Demo
          </Link>
        </div>

        <button
          className="rounded-lg p-2 text-sbi-navy lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="max-h-[70vh] overflow-y-auto border-t border-slate-200 bg-white px-4 py-3 lg:hidden">
          <MobileGroup title="" items={ALL.slice(0, 2)} pathname={pathname} onNavigate={() => setOpen(false)} />
          <MobileGroup title="Product" items={PRODUCT} pathname={pathname} onNavigate={() => setOpen(false)} />
          <MobileGroup title="The Case" items={CASE} pathname={pathname} onNavigate={() => setOpen(false)} />
        </div>
      )}
    </header>
  );
}

function TopLink({
  href,
  label,
  pathname,
  exact,
}: {
  href: string;
  label: string;
  pathname: string;
  exact?: boolean;
}) {
  const active = exact ? pathname === href : pathname.startsWith(href);
  return (
    <Link
      href={href}
      className={cn(
        "rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors",
        active
          ? "bg-sbi-blue text-white shadow-soft"
          : "text-slate-600 hover:bg-surface-muted hover:text-sbi-blue"
      )}
    >
      {label}
    </Link>
  );
}

function Dropdown({
  label,
  items,
  pathname,
}: {
  label: string;
  items: NavItem[];
  pathname: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const groupActive = items.some((i) => pathname.startsWith(i.href));

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors",
          groupActive
            ? "bg-sbi-blue text-white shadow-soft"
            : "text-slate-600 hover:bg-surface-muted hover:text-sbi-blue"
        )}
      >
        {label}
        <ChevronDown size={15} className={cn("transition-transform", open && "rotate-180")} />
      </button>

      {open && (
        <div className="absolute left-0 top-full w-60 pt-2">
          <div className="overflow-hidden rounded-xl border border-slate-100 bg-white p-1.5 shadow-card">
            {items.map((i) => {
              const active = pathname.startsWith(i.href);
              return (
                <Link
                  key={i.href}
                  href={i.href}
                  className={cn(
                    "block rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors",
                    active
                      ? "bg-sbi-accent/10 text-sbi-blue"
                      : "text-slate-600 hover:bg-surface-muted hover:text-sbi-blue"
                  )}
                >
                  {i.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function MobileGroup({
  title,
  items,
  pathname,
  onNavigate,
}: {
  title: string;
  items: NavItem[];
  pathname: string;
  onNavigate: () => void;
}) {
  return (
    <div className="mb-3">
      {title && <p className="label mb-1.5 px-1">{title}</p>}
      <div className="grid grid-cols-2 gap-2">
        {items.map((l) => {
          const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
          return (
            <Link
              key={l.href}
              href={l.href}
              onClick={onNavigate}
              className={cn(
                "rounded-lg px-3 py-2.5 text-sm font-semibold",
                active ? "bg-sbi-blue text-white" : "bg-surface-muted text-slate-700"
              )}
            >
              {l.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
