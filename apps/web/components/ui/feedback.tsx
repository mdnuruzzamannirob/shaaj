import type { ReactNode } from "react";

const tones = {
  success: "bg-success-surface text-success",
  warning: "bg-warning-surface text-warning",
  danger: "bg-destructive-surface text-destructive",
  info: "bg-info-surface text-info",
  neutral: "bg-neutral-surface text-neutral",
} as const;

type Tone = keyof typeof tones;

export function StatusLabel({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <span className={`inline-flex w-fit items-center rounded-sm px-2 py-1 text-sm font-semibold ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function Alert({
  tone,
  title,
  children,
  urgent = false,
}: { tone: Tone; title: string; children?: ReactNode; urgent?: boolean }) {
  return (
    <div role={urgent ? "alert" : undefined} className={`grid gap-1 rounded-lg p-4 ${tones[tone]}`}>
      <p className="font-semibold">{title}</p>
      {children}
    </div>
  );
}

export function ProgressMessage({ children }: { children: ReactNode }) {
  return (
    <p role="status" className="flex items-center gap-2 text-sm text-muted-foreground">
      <span aria-hidden="true" className="size-4 rounded-full border-2 border-current border-e-transparent motion-safe:animate-spin" />
      {children}
    </p>
  );
}

export function EmptyState({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="grid gap-2 rounded-lg border border-border bg-surface p-6">
      <p className="font-semibold">{title}</p>
      {children}
    </div>
  );
}

export function Skeleton({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`block rounded-sm bg-hover motion-safe:animate-pulse ${className}`} />;
}
