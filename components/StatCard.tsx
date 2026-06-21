import React from "react";

interface StatCardProps {
  label: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  accent?: boolean;
  hint?: string;
}

export default function StatCard({ label, icon, children, accent = false, hint }: StatCardProps) {
  return (
    <div
      className={`rounded-2xl border p-5 shadow-card transition ${
        accent ? "border-brand/20 bg-brand-mint" : "border-slate-100 bg-white"
      }`}
    >
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        {icon && (
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand text-ink">
            {icon}
          </span>
        )}
      </div>
      <div className="mt-2.5">{children}</div>
      {hint && <p className="mt-1 text-xs text-slate-400">{hint}</p>}
    </div>
  );
}
