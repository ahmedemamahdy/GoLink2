"use client";

import {
  Instagram,
  Music2,
  Youtube,
  Twitter,
  Ghost,
  Link as LinkIcon,
  Globe,
  ArrowUpRight,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import VerifiedBadge from "./VerifiedBadge";
import { creator, socialLinks, services, bi } from "@/lib/mock-data";

const iconMap = {
  instagram: Instagram,
  tiktok: Music2,
  youtube: Youtube,
  twitter: Twitter,
  snapchat: Ghost,
  link: LinkIcon,
  globe: Globe,
};

/**
 * The public link-in-bio profile. Read-only visitor view.
 * `compact` is used for the in-dashboard live preview (no outer page chrome).
 */
export default function LinkInBio({ compact = false }: { compact?: boolean }) {
  const { t, lang } = useApp();
  const visibleLinks = socialLinks.filter((l) => l.active);

  return (
    <div className={`mx-auto w-full ${compact ? "max-w-[300px]" : "max-w-md"}`}>
      {/* Cover + avatar */}
      <div className="relative">
        <div className="gl-lime h-28 w-full rounded-t-2xl" />
        <div className="absolute inset-x-0 -bottom-10 flex justify-center">
          <div className="grid h-20 w-20 place-items-center rounded-full border-4 border-white bg-ink text-2xl font-extrabold text-brand shadow-md">
            {creator.avatar}
          </div>
        </div>
      </div>

      <div className="rounded-b-2xl bg-white px-5 pb-7 pt-12 text-center shadow-card">
        <div className="flex items-center justify-center gap-2">
          <h1 className="text-xl font-extrabold text-slate-900">{bi(creator.displayName, lang)}</h1>
        </div>
        <div className="mt-2 flex justify-center">
          <VerifiedBadge size="sm" label={t("verified_creator")} />
        </div>
        <p className="mx-auto mt-3 max-w-xs text-sm text-slate-500">{bi(creator.bio, lang)}</p>

        {/* Social icon row */}
        <div className="mt-5 flex items-center justify-center gap-3">
          {visibleLinks.slice(0, 5).map((l) => {
            const Icon = iconMap[l.icon];
            return (
              <span
                key={l.id}
                className="grid h-9 w-9 place-items-center rounded-full bg-brand-mint text-ink transition hover:bg-ink hover:text-brand cursor-pointer"
                title={bi(l.label, lang)}
              >
                <Icon className="h-4 w-4" />
              </span>
            );
          })}
        </div>

        {/* Link buttons */}
        <div className="mt-6 space-y-3">
          {visibleLinks.map((l) => {
            const Icon = iconMap[l.icon];
            return (
              <button
                key={l.id}
                className="group flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-start text-sm font-semibold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:border-ink hover:shadow-card"
              >
                <Icon className="h-4 w-4 text-ink" />
                <span className="flex-1">{bi(l.label, lang)}</span>
                <ArrowUpRight className="h-4 w-4 text-slate-300 transition group-hover:text-ink" />
              </button>
            );
          })}
        </div>

        {/* Services — display only, no booking through the platform */}
        <div className="mt-7 text-start">
          <h2 className="mb-3 text-sm font-extrabold uppercase tracking-wide text-slate-500">
            {t("nav_services")}
          </h2>
          <div className="space-y-3">
            {services.slice(0, compact ? 2 : 4).map((s) => (
              <div
                key={s.id}
                className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm"
              >
                <p className="text-sm font-bold text-slate-900">{bi(s.title, lang)}</p>
                <p className="mt-0.5 text-xs text-slate-500">{bi(s.desc, lang)}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-7 text-center text-xs text-slate-400">{t("powered_by")}</p>
      </div>
    </div>
  );
}
