"use client";

import { useState } from "react";
import { Check, X, Megaphone, Star } from "lucide-react";
import { useApp, PlanId } from "@/context/AppContext";
import {
  plans,
  PRO_MONTHLY_KWD,
  PRO_YEARLY_KWD,
  ADVOCATE_KWD,
} from "@/lib/plans";
import { fmtKWD, fmtSAR } from "@/lib/mock-data";

function MonthPrice({ kwd, strike }: { kwd: number; strike?: number }) {
  return (
    <div>
      <div className="flex items-baseline gap-1">
        {strike !== undefined && (
          <span className="text-base font-semibold text-slate-300 line-through">
            {strike} KD
          </span>
        )}
        <span className="text-4xl font-extrabold text-slate-900">{kwd}</span>
        <span className="text-lg font-bold text-slate-500">KD</span>
        <span className="text-sm font-medium text-slate-400">/mo</span>
      </div>
      <p className="mt-1 text-xs font-medium text-slate-400">
        {fmtKWD(kwd)} · {fmtSAR(kwd)}
      </p>
    </div>
  );
}

export default function PricingCards({
  onChoose,
  yearly: yearlyProp,
  onToggle,
}: {
  onChoose?: (plan: PlanId) => void;
  yearly?: boolean;
  onToggle?: (yearly: boolean) => void;
}) {
  const { t } = useApp();
  const [yearlyState, setYearlyState] = useState(true);
  const yearly = yearlyProp ?? yearlyState;
  const setYearly = (v: boolean) => {
    onToggle ? onToggle(v) : setYearlyState(v);
  };

  const proKwd = yearly ? PRO_YEARLY_KWD : PRO_MONTHLY_KWD;
  const proPlanId: PlanId = yearly ? "pro-yearly" : "pro-monthly";

  return (
    <div>
      {/* Billing toggle */}
      <div className="mb-8 flex items-center justify-center">
        <div className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white p-1 shadow-sm">
          <button
            onClick={() => setYearly(false)}
            className={`rounded-full px-4 py-1.5 text-sm font-bold transition ${
              !yearly ? "bg-ink text-brand" : "text-slate-500"
            }`}
          >
            {t("billing_monthly")}
          </button>
          <button
            onClick={() => setYearly(true)}
            className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-bold transition ${
              yearly ? "bg-ink text-brand" : "text-slate-500"
            }`}
          >
            {t("billing_yearly")}
            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                yearly ? "bg-white/20 text-white" : "bg-emerald-100 text-emerald-700"
              }`}
            >
              {t("save_badge")}
            </span>
          </button>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {/* FREE */}
        <PlanCard
          name={t("plan_free")}
          desc={t("plan_free_desc")}
          features={plans[0].features}
          cta={() => onChoose?.("free")}
        >
          <div className="text-4xl font-extrabold text-slate-900">
            {t("free_forever")}
          </div>
          <p className="mt-1 text-xs font-medium text-transparent">.</p>
        </PlanCard>

        {/* PRO */}
        <PlanCard
          name={t("plan_pro")}
          desc={t("plan_pro_desc")}
          features={plans[1].features}
          highlight
          badge={
            <span className="inline-flex items-center gap-1 rounded-full bg-ink px-2.5 py-1 text-[11px] font-bold text-brand">
              <Star className="h-3 w-3" /> {t("most_popular")}
            </span>
          }
          cta={() => onChoose?.(proPlanId)}
        >
          <MonthPrice kwd={proKwd} />
          <p className="mt-1 text-xs font-medium text-slate-400">
            {yearly ? t("billed_annually") : " "}
          </p>
        </PlanCard>

        {/* ADVOCATE */}
        <PlanCard
          name={t("plan_advocate")}
          desc={t("plan_advocate_desc")}
          features={plans[2].features}
          advocate
          badge={
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-1 text-[11px] font-bold text-amber-950">
              <Megaphone className="h-3 w-3" /> {t("advocate_tag")}
            </span>
          }
          cta={() => onChoose?.("advocate")}
        >
          <MonthPrice kwd={ADVOCATE_KWD} strike={PRO_MONTHLY_KWD} />
          <p className="mt-1 text-xs font-semibold text-amber-600">
            {t("then_standard")} · {t("monthly_only")}
          </p>
        </PlanCard>
      </div>
    </div>
  );
}

function PlanCard({
  name,
  desc,
  features,
  children,
  cta,
  highlight,
  advocate,
  badge,
}: {
  name: string;
  desc: string;
  features: { key: any; included: boolean }[];
  children: React.ReactNode;
  cta: () => void;
  highlight?: boolean;
  advocate?: boolean;
  badge?: React.ReactNode;
}) {
  const { t } = useApp();
  return (
    <div
      className={`relative flex flex-col rounded-2xl border bg-white p-6 shadow-card transition hover:-translate-y-1 ${
        highlight
          ? "border-brand ring-2 ring-brand/20"
          : advocate
          ? "border-amber-300 ring-2 ring-amber-200/60 bg-gradient-to-b from-amber-50/40 to-white"
          : "border-slate-100"
      }`}
    >
      {badge && <div className="absolute -top-3 start-6">{badge}</div>}
      <h3 className="text-lg font-extrabold text-slate-900">{name}</h3>
      <p className="mt-1 min-h-[40px] text-sm text-slate-500">{desc}</p>
      <div className="my-4 min-h-[72px]">{children}</div>
      <ul className="mb-6 space-y-2.5">
        {features.map((f) => (
          <li key={f.key} className="flex items-center gap-2.5 text-sm">
            {f.included ? (
              <Check className="h-4 w-4 shrink-0 text-ink" />
            ) : (
              <X className="h-4 w-4 shrink-0 text-slate-300" />
            )}
            <span className={f.included ? "text-slate-700" : "text-slate-400"}>
              {t(f.key)}
            </span>
          </li>
        ))}
      </ul>
      <button
        onClick={cta}
        className={`mt-auto w-full rounded-xl py-2.5 text-sm font-bold transition ${
          highlight
            ? "bg-ink text-brand hover:bg-ink-dark"
            : advocate
            ? "bg-amber-400 text-amber-950 hover:bg-amber-500"
            : "border border-slate-200 text-slate-800 hover:border-ink hover:text-ink"
        }`}
      >
        {t("choose_plan")}
      </button>
    </div>
  );
}
