"use client";

import React from "react";
import { useApp } from "@/context/AppContext";
import { StringKey } from "@/lib/i18n";

export function PageTitle({
  titleKey,
  subKey,
  action,
}: {
  titleKey: StringKey;
  subKey?: StringKey;
  action?: React.ReactNode;
}) {
  const { t } = useApp();
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">{t(titleKey)}</h1>
        {subKey && <p className="mt-1 text-sm text-slate-500">{t(subKey)}</p>}
      </div>
      {action}
    </div>
  );
}

export function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-2xl border border-slate-100 bg-white p-6 shadow-card ${className}`}>
      {children}
    </div>
  );
}

export function StatusChip({ status }: { status: "paid" | "pending" | "overdue" }) {
  const { t } = useApp();
  const styles = {
    paid: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    pending: "bg-amber-50 text-amber-700 ring-amber-200",
    overdue: "bg-rose-50 text-rose-700 ring-rose-200",
  }[status];
  const key = (status === "paid" ? "paid" : status === "pending" ? "pending" : "overdue") as StringKey;
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ring-1 ${styles}`}>
      {t(key)}
    </span>
  );
}

export function PrimaryButton({
  children,
  onClick,
  type = "button",
  className = "",
  full = false,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
  full?: boolean;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-bold text-brand shadow-sm transition hover:bg-ink-dark ${
        full ? "w-full" : ""
      } ${className}`}
    >
      {children}
    </button>
  );
}
