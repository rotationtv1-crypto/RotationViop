import type { ReactNode } from "react";

export const fieldClass =
  "w-full rounded-xl border border-line bg-card px-3 text-sm text-ink outline-none focus:border-signal";

export const btnPrimary =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full bg-signal px-4 text-sm font-semibold text-signal-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal disabled:opacity-50";

export const btnGhost =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full bg-card px-4 text-sm font-medium text-ink ring-1 ring-line focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal disabled:opacity-50";

export function Mark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="9" fill="var(--color-signal)" />
      <circle cx="16" cy="16" r="7.2" fill="none" stroke="var(--color-signal-ink)" strokeWidth="1.7" />
      <circle cx="16" cy="16" r="3" fill="none" stroke="var(--color-brass-soft)" strokeWidth="1.7" />
    </svg>
  );
}

export function Wordmark() {
  return (
    <span className="flex items-center gap-2.5">
      <Mark />
      <span className="leading-none">
        <span className="block font-serif text-lg text-rail-fg">RotationCall</span>
        <span className="mt-0.5 block text-xs tracking-widest text-rail-muted">DESK</span>
      </span>
    </span>
  );
}

export function PageHeader({
  eyebrow,
  title,
  lede,
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
}) {
  return (
    <header className="mb-6">
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-widest text-signal">{eyebrow}</p>
      ) : null}
      <h1 className="mt-1 text-3xl text-ink sm:text-4xl">{title}</h1>
      {lede ? <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">{lede}</p> : null}
    </header>
  );
}

export function ProBadge() {
  return (
    <span className="inline-flex items-center rounded-full bg-brass-soft px-2 py-0.5 text-xs font-semibold tracking-widest text-brass">
      Pro
    </span>
  );
}

export function ModeBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-full bg-signal-soft px-2.5 py-1 text-xs font-semibold tracking-widest text-signal">
      {label}
    </span>
  );
}

export function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-card bg-card p-4 ring-1 ring-line sm:p-5 ${className}`}>{children}</section>;
}
