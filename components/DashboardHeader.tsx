"use client";

import Link from "next/link";
import { Accessibility, LogOut } from "lucide-react";
import { useApp } from "@/context/AppContext";
import LangToggle from "./LangToggle";
import { creator } from "@/lib/mock-data";

export default function DashboardHeader() {
  const { t, logout } = useApp();
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-100 bg-white/80 px-6 py-3 backdrop-blur">
      <div>
        <p className="text-xs font-medium text-slate-400">{t("brand")} · {t("workspace")}</p>
        <p className="text-sm font-bold text-slate-800">{creator.name}</p>
      </div>
      <div className="flex items-center gap-2.5">
        <button
          className="hidden items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-600 hover:border-ink hover:text-ink sm:inline-flex"
          title={t("accessibility")}
        >
          <Accessibility className="h-4 w-4" />
          AA
        </button>
        <LangToggle />
        <Link
          href="/"
          onClick={logout}
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-600 hover:border-rose-300 hover:text-rose-500"
          title={t("logout")}
        >
          <LogOut className="h-4 w-4" />
        </Link>
        <div className="grid h-9 w-9 place-items-center rounded-full bg-ink text-sm font-bold text-brand">
          {creator.avatar}
        </div>
      </div>
    </header>
  );
}
