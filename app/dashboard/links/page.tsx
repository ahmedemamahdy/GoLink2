"use client";

import { useState } from "react";
import Link from "next/link";
import {
  GripVertical,
  Plus,
  ExternalLink,
  Eye,
  EyeOff,
  Instagram,
  Music2,
  Youtube,
  Ghost,
  Link as LinkIcon,
} from "lucide-react";
import { PageTitle, Card, PrimaryButton } from "@/components/ui";
import LinkInBio from "@/components/LinkInBio";
import { useApp } from "@/context/AppContext";
import { creator, socialLinks, bi } from "@/lib/mock-data";

const iconMap: Record<string, React.ElementType> = {
  instagram: Instagram,
  tiktok: Music2,
  youtube: Youtube,
  snapchat: Ghost,
  link: LinkIcon,
};

export default function LinksPage() {
  const { t, lang } = useApp();
  const [links, setLinks] = useState(socialLinks);

  const toggle = (id: string) =>
    setLinks((prev) => prev.map((l) => (l.id === id ? { ...l, active: !l.active } : l)));

  return (
    <div>
      <PageTitle
        titleKey="nav_links"
        action={
          <Link
            href={`/u/${creator.handle}`}
            target="_blank"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-ink hover:border-ink"
          >
            <ExternalLink className="h-4 w-4" /> {t("view_public_page")}
          </Link>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          {/* Edit profile */}
          <Card>
            <h2 className="mb-4 font-extrabold text-slate-900">{t("edit_profile")}</h2>
            <div className="flex items-center gap-4">
              <div className="grid h-16 w-16 place-items-center rounded-full bg-ink text-xl font-extrabold text-brand">
                {creator.avatar}
              </div>
              <div className="flex-1 space-y-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-500">{t("display_name")}</label>
                  <input
                    defaultValue={bi(creator.displayName, lang)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-ink"
                  />
                </div>
              </div>
            </div>
            <div className="mt-3">
              <label className="mb-1 block text-xs font-semibold text-slate-500">{t("bio")}</label>
              <textarea
                rows={2}
                defaultValue={bi(creator.bio, lang)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-ink"
              />
            </div>
          </Card>

          {/* Links list */}
          <Card>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-extrabold text-slate-900">{t("your_links")}</h2>
              <button className="inline-flex items-center gap-1.5 rounded-lg bg-brand-mint px-3 py-1.5 text-sm font-bold text-ink hover:bg-ink hover:text-brand transition">
                <Plus className="h-4 w-4" /> {t("add_link")}
              </button>
            </div>
            <div className="space-y-2.5">
              {links.map((l) => {
                const Icon = iconMap[l.icon] ?? LinkIcon;
                return (
                  <div
                    key={l.id}
                    className={`flex items-center gap-3 rounded-xl border px-3.5 py-3 transition ${
                      l.active ? "border-slate-200 bg-white" : "border-slate-100 bg-slate-50/60"
                    }`}
                  >
                    <GripVertical className="h-4 w-4 cursor-grab text-slate-300" />
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-mint text-ink">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-slate-800">{bi(l.label, lang)}</p>
                      <p className="truncate text-xs text-slate-400">{l.url}</p>
                    </div>
                    <span className="hidden text-xs font-medium text-slate-400 sm:block">
                      {l.clicks.toLocaleString()} ·{" "}
                      {l.active ? t("active") : t("hidden")}
                    </span>
                    <button
                      onClick={() => toggle(l.id)}
                      className={`grid h-8 w-8 place-items-center rounded-lg transition ${
                        l.active ? "bg-ink text-brand" : "bg-slate-200 text-slate-500"
                      }`}
                      title={l.active ? t("hidden") : t("active")}
                    >
                      {l.active ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                    </button>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Live preview */}
        <div className="lg:sticky lg:top-4 lg:self-start">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-extrabold uppercase tracking-wide text-slate-500">
              {t("live_preview")}
            </h2>
            <Link href={`/u/${creator.handle}`} target="_blank" className="text-xs font-bold text-ink">
              {t("view_public_page")} →
            </Link>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-[var(--bg)] p-4">
            <LinkInBio compact />
          </div>
        </div>
      </div>
    </div>
  );
}
