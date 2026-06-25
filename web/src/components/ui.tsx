"use client";

import type { ReactNode, ButtonHTMLAttributes } from "react";
import type { TxState } from "@/hooks/useWriteTx";

/* ------------------------------------------------------------------ Card */

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-md border border-white/10 bg-ink-800 shadow-lg shadow-black/30 ${className}`}>
      {children}
    </div>
  );
}

export function CardHeader({
  title,
  subtitle,
  action,
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-dashed border-white/10 px-5 py-4">
      <div className="min-w-0">
        <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-brass-300">
          {title}
        </h2>
        {subtitle ? (
          <p className="mt-1 text-xs text-text-400">{subtitle}</p>
        ) : null}
      </div>
      {action}
    </div>
  );
}

export function CardBody({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`px-5 py-4 ${className}`}>{children}</div>;
}

/* ----------------------------------------------------------------- Badge */

type Tone = "green" | "amber" | "indigo" | "zinc" | "red";

const TONES: Record<Tone, string> = {
  green: "bg-emerald-500/10 text-emerald-300 ring-emerald-400/25",
  amber: "bg-brass-500/15 text-brass-300 ring-brass-500/30",
  indigo: "bg-steel-500/15 text-steel-300 ring-steel-500/30",
  zinc: "bg-white/5 text-text-400 ring-white/10",
  red: "bg-seal-600/15 text-seal-300 ring-seal-600/35",
};

export function Badge({
  children,
  tone = "zinc",
}: {
  children: ReactNode;
  tone?: Tone;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${TONES[tone]}`}
    >
      {children}
    </span>
  );
}

/* ---------------------------------------------------------------- Button */

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
};

export function Button({
  variant = "primary",
  className = "",
  children,
  ...rest
}: ButtonProps) {
  const styles: Record<string, string> = {
    primary: "bg-seal-600 text-text-100 hover:bg-seal-500 disabled:bg-seal-600/30",
    secondary:
      "border border-white/10 bg-ink-700 text-text-100 hover:border-brass-500/40 hover:bg-ink-700/70 disabled:bg-ink-700/30",
    ghost: "bg-transparent text-text-400 hover:bg-white/5",
  };
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-sm px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:text-text-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass-300/50 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950 ${styles[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

/* ----------------------------------------------------------- Form fields */

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium text-text-400">{label}</span>
      {children}
      {hint ? <span className="mt-1 block text-xs text-text-600">{hint}</span> : null}
    </label>
  );
}

const inputBase =
  "w-full rounded-sm border border-white/10 bg-ink-900 px-3 py-2 text-sm text-text-100 placeholder:text-text-600 focus:border-brass-500/60 focus:outline-none focus:ring-1 focus:ring-brass-500/30";

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`${inputBase} ${props.className ?? ""}`} />;
}

export function Textarea(
  props: React.TextareaHTMLAttributes<HTMLTextAreaElement>,
) {
  return (
    <textarea
      {...props}
      className={`${inputBase} resize-y ${props.className ?? ""}`}
    />
  );
}

/* ---------------------------------------------------------- Tx status UI */

const TX_LABEL: Record<TxState, string> = {
  idle: "",
  wallet: "Waiting for wallet…",
  pending: "Confirming on-chain…",
  confirmed: "Confirmed",
  failed: "Failed",
};

const TX_TONE: Record<TxState, Tone> = {
  idle: "zinc",
  wallet: "amber",
  pending: "indigo",
  confirmed: "green",
  failed: "red",
};

export function TxStatus({
  state,
  error,
  hash,
  explorerBase,
}: {
  state: TxState;
  error?: string | null;
  hash?: `0x${string}`;
  explorerBase?: string;
}) {
  if (state === "idle" && !error) return null;
  return (
    <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
      <Badge tone={TX_TONE[state]}>
        {(state === "wallet" || state === "pending") && <Spinner />}
        {state === "failed" && error ? error : TX_LABEL[state]}
      </Badge>
      {hash && explorerBase ? (
        <a
          href={`${explorerBase}/tx/${hash}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-brass-300 underline underline-offset-2 hover:text-brass-300/80"
        >
          View tx
        </a>
      ) : null}
    </div>
  );
}

export function Spinner() {
  return (
    <span className="inline-block h-3 w-3 animate-spin rounded-full border-2 border-current border-t-transparent" />
  );
}

export function Notice({
  tone = "zinc",
  children,
}: {
  tone?: Tone;
  children: ReactNode;
}) {
  return (
    <div className={`rounded-sm px-3 py-2 text-xs ring-1 ring-inset ${TONES[tone]}`}>
      {children}
    </div>
  );
}

export function Stat({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="rounded-sm bg-ink-900 px-3 py-2">
      <div className="text-[11px] uppercase tracking-wide text-text-600">{label}</div>
      <div className="mt-0.5 text-sm font-medium text-text-100 break-words">{value}</div>
    </div>
  );
}
