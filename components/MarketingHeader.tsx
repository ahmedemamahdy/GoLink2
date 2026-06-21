"use client";

import Link from "next/link";
import Logo from "./Logo";
import LangToggle from "./LangToggle";
import { useApp } from "@/context/AppContext";

export default function MarketingHeader() {
  const { t } = useApp();
  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
        <Link href="/">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
          <a href="#features" className="hover:text-ink transition">{t("nav_features")}</a>
          <a href="#pricing" className="hover:text-ink transition">{t("nav_pricing")}</a>
          <a href="#faq" className="hover:text-ink transition">{t("nav_faq")}</a>
        </nav>
        <div className="flex items-center gap-2.5">
          <LangToggle />
          <Link
            href="/login"
            className="hidden rounded-full px-3.5 py-1.5 text-sm font-semibold text-slate-700 hover:text-ink sm:inline-block"
          >
            {t("login")}
          </Link>
          <Link
            href="/signup"
            className="rounded-full bg-ink px-4 py-2 text-sm font-bold text-brand shadow-sm transition hover:bg-ink-dark"
          >
            {t("signup_free")}
          </Link>
        </div>
      </div>
    </header>
  );
}
