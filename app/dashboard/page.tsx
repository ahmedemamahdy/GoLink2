"use client";

import Link from "next/link";
import {
  BadgeCheck,
  Wallet,
  TrendingUp,
  FileText,
  Eye,
  Link2,
  Layers,
  Plus,
  Settings2,
  ExternalLink,
  Inbox,
  Megaphone,
  Sparkles,
} from "lucide-react";
import StatCard from "@/components/StatCard";
import Price from "@/components/Price";
import { useApp } from "@/context/AppContext";
import { creator, stats } from "@/lib/mock-data";

export default function DashboardHome() {
  const { t, advocatePending } = useApp();

  return (
    <div className="space-y-7">
      {/* Welcome banner */}
      <div className="overflow-hidden rounded-2xl gl-gradient p-6 text-white shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold">{t("welcome_back")} 👋</h1>
            <p className="mt-1.5 flex items-center gap-2 text-sm text-white/85">
              <Sparkles className="h-4 w-4" /> {t("optimize_nudge")}
            </p>
          </div>
          <Link
            href="/dashboard/links"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-bold text-ink transition hover:bg-brand-dark"
          >
            <Settings2 className="h-4 w-4" /> {t("qa_manage_links")}
          </Link>
        </div>
      </div>

      {advocatePending && (
        <div className="flex items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-3.5 text-sm font-semibold text-amber-800">
          <Megaphone className="h-5 w-5 shrink-0" />
          {t("advocate_banner")}
        </div>
      )}

      {/* Top stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label={t("stat_verification")} icon={<BadgeCheck className="h-4 w-4" />} accent>
          <div className="flex items-center gap-1.5">
            <span className="text-lg font-extrabold text-ink">{t("verified")}</span>
            <BadgeCheck className="h-5 w-5 text-ink" />
          </div>
          <p className="mt-0.5 text-xs text-slate-500">{t("expires")} {creator.verifyExpiry}</p>
        </StatCard>

        <StatCard label={t("stat_pending")} icon={<Wallet className="h-4 w-4" />}>
          <Price kwd={stats.pendingKwd} size="lg" />
        </StatCard>

        <StatCard label={t("stat_revenue")} icon={<TrendingUp className="h-4 w-4" />}>
          <Price kwd={stats.revenueKwd} size="lg" />
        </StatCard>

        <StatCard label={t("stat_invoices")} icon={<FileText className="h-4 w-4" />}>
          <span className="text-3xl font-extrabold text-slate-900">{stats.totalInvoices}</span>
        </StatCard>
      </div>

      {/* Recent activity + quick actions */}
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
          <h2 className="font-extrabold text-slate-900">{t("recent_activity")}</h2>
          <div className="mt-6 flex flex-col items-center justify-center py-10 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-slate-50 text-slate-300">
              <Inbox className="h-7 w-7" />
            </span>
            <p className="mt-4 font-bold text-slate-700">{t("no_activity")}</p>
            <p className="mt-1 max-w-xs text-sm text-slate-400">{t("no_activity_sub")}</p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
          <h2 className="font-extrabold text-slate-900">{t("quick_actions")}</h2>
          <div className="mt-4 space-y-2.5">
            <QuickAction href="/dashboard/invoices" icon={<Plus className="h-4 w-4" />} label={t("qa_new_invoice")} />
            <QuickAction href="/dashboard/links" icon={<Settings2 className="h-4 w-4" />} label={t("qa_manage_links")} />
            <QuickAction
              href={`/u/${creator.handle}`}
              icon={<ExternalLink className="h-4 w-4" />}
              label={t("view_public_page")}
              external
            />
          </div>
        </div>
      </div>

      {/* Bottom stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label={t("stat_reads")} icon={<Eye className="h-4 w-4" />}>
          <span className="text-3xl font-extrabold text-slate-900">{stats.totalReads.toLocaleString()}</span>
        </StatCard>
        <StatCard label={t("stat_active_links")} icon={<Link2 className="h-4 w-4" />}>
          <span className="text-3xl font-extrabold text-slate-900">{stats.activeLinks}</span>
        </StatCard>
        <StatCard label={t("stat_total_links")} icon={<Layers className="h-4 w-4" />}>
          <span className="text-3xl font-extrabold text-slate-900">{stats.totalLinks}</span>
        </StatCard>
      </div>
    </div>
  );
}

function QuickAction({
  href,
  icon,
  label,
  external,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  external?: boolean;
}) {
  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      className="flex items-center gap-3 rounded-xl border border-slate-100 bg-[var(--bg)] px-4 py-3 text-sm font-bold text-slate-700 transition hover:border-ink hover:text-ink"
    >
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink text-brand">{icon}</span>
      {label}
    </Link>
  );
}
