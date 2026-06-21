"use client";

import { Landmark, BadgeCheck, Pencil, CalendarClock } from "lucide-react";
import { PageTitle, Card } from "@/components/ui";
import { useApp } from "@/context/AppContext";

export default function BankPage() {
  const { t } = useApp();
  return (
    <div>
      <PageTitle titleKey="bank_title" subKey="bank_sub" />

      <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <Card>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-ink text-brand">
                <Landmark className="h-5 w-5" />
              </span>
              <h2 className="font-extrabold text-slate-900">Boubyan Bank</h2>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200">
              <BadgeCheck className="h-3.5 w-3.5" /> {t("verified_account")}
            </span>
          </div>

          <div className="mt-6 space-y-4">
            <Detail label={t("account_holder")} value="Ahmed Al-Saleh" />
            <Detail label={t("bank_name")} value="Boubyan Bank — Kuwait" />
            <Detail label={t("iban")} value="KW81 BBYN 0000 0000 0012 3456 7890" mono />
          </div>

          <button className="mt-6 inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-700 hover:border-ink hover:text-ink">
            <Pencil className="h-4 w-4" /> {t("edit")}
          </button>
        </Card>

        <Card className="flex flex-col justify-between bg-brand-mint border-brand/20">
          <div>
            <div className="flex items-center gap-2 text-ink">
              <CalendarClock className="h-5 w-5" />
              <h2 className="font-extrabold">{t("payout_schedule")}</h2>
            </div>
            <p className="mt-4 text-2xl font-extrabold text-ink">{t("weekly")}</p>
            <p className="mt-1 text-sm text-slate-600">Every Sunday · كل أحد</p>
          </div>
        </Card>
      </div>
    </div>
  );
}

function Detail({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex items-center justify-between border-b border-slate-50 pb-3">
      <span className="text-sm text-slate-500">{label}</span>
      <span className={`text-sm font-bold text-slate-800 ${mono ? "font-mono text-xs" : ""}`}>{value}</span>
    </div>
  );
}
