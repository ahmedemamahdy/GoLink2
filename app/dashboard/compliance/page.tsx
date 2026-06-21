"use client";

import { BadgeCheck, ShieldCheck, Archive, Download, Building2, FileCheck2 } from "lucide-react";
import { PageTitle, Card } from "@/components/ui";
import VerifiedBadge from "@/components/VerifiedBadge";
import { useApp } from "@/context/AppContext";
import { creator, archive } from "@/lib/mock-data";

export default function CompliancePage() {
  const { t } = useApp();
  return (
    <div>
      <PageTitle titleKey="compliance_title" />

      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        {/* Badge status */}
        <Card className="flex flex-col justify-between bg-brand-mint border-brand/20">
          <div>
            <div className="flex items-center gap-2 text-ink">
              <BadgeCheck className="h-5 w-5" />
              <h2 className="font-extrabold">{t("badge_status")}</h2>
            </div>
            <p className="mt-4 text-2xl font-extrabold text-ink">{t("badge_active")}</p>
            <p className="mt-1 text-sm text-slate-600">
              {t("expires")} {creator.verifyExpiry}
            </p>
          </div>
          <div className="mt-5">
            <VerifiedBadge />
          </div>
        </Card>

        {/* Frameworks */}
        <Card>
          <h2 className="mb-4 font-extrabold text-slate-900">{t("frameworks")}</h2>
          <div className="space-y-3">
            <FrameworkRow title={t("fw_kw")} status={t("fw_registered")} />
            <FrameworkRow title={t("fw_sa")} status={t("fw_connected")} />
          </div>
        </Card>
      </div>

      {/* Archive */}
      <Card className="mt-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-ink text-brand">
              <Archive className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-extrabold text-slate-900">{t("archive_title")}</h2>
              <p className="text-sm text-slate-500">{t("archive_sub")}</p>
            </div>
          </div>
          <button className="inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-bold text-brand hover:bg-ink-dark">
            <Download className="h-4 w-4" /> {t("export_audit")}
          </button>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {archive.map((a) => (
            <div
              key={a.year}
              className={`rounded-xl border p-4 text-center ${
                a.records > 0 ? "border-brand/20 bg-brand-mint" : "border-slate-100 bg-slate-50/60"
              }`}
            >
              <p className="text-xs font-semibold text-slate-400">{t("year")}</p>
              <p className="text-lg font-extrabold text-slate-900">{a.year}</p>
              <p className={`mt-1 text-xs font-bold ${a.records > 0 ? "text-ink" : "text-slate-300"}`}>
                {a.records} {t("records")}
              </p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function FrameworkRow({ title, status }: { title: string; status: string }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-[var(--bg)] px-4 py-3">
      <div className="flex items-center gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-white text-ink ring-1 ring-slate-100">
          <ShieldCheck className="h-4 w-4" />
        </span>
        <p className="text-sm font-bold text-slate-800">{title}</p>
      </div>
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200">
        <FileCheck2 className="h-3.5 w-3.5" /> {status}
      </span>
    </div>
  );
}
