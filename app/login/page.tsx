"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Mail, Lock } from "lucide-react";
import Logo from "@/components/Logo";
import LangToggle from "@/components/LangToggle";
import LinkInBio from "@/components/LinkInBio";
import { PrimaryButton } from "@/components/ui";
import { useApp } from "@/context/AppContext";

export default function LoginPage() {
  const { t, login } = useApp();
  const router = useRouter();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    login();
    router.push("/dashboard");
  }

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-2">
      {/* Left: form */}
      <div className="flex min-h-screen flex-col">
        <header className="flex items-center justify-between px-6 py-4">
          <Link href="/"><Logo /></Link>
          <LangToggle />
        </header>
        <div className="flex flex-1 items-center justify-center px-6 py-10">
          <div className="w-full max-w-sm">
            <h1 className="text-2xl font-extrabold text-slate-900">{t("login_title")}</h1>
            <p className="mt-1 text-sm text-slate-500">{t("login_sub")}</p>
            <form onSubmit={submit} className="mt-7 space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">{t("email")}</label>
                <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3.5 focus-within:border-ink">
                  <Mail className="h-4 w-4 text-slate-400" />
                  <input type="email" defaultValue="ahmed@email.com" className="flex-1 bg-transparent py-2.5 text-sm outline-none" />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">{t("password")}</label>
                <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3.5 focus-within:border-ink">
                  <Lock className="h-4 w-4 text-slate-400" />
                  <input type="password" defaultValue="password" className="flex-1 bg-transparent py-2.5 text-sm outline-none" />
                </div>
              </div>
              <PrimaryButton full type="submit">
                {t("login")} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </PrimaryButton>
            </form>
            <p className="mt-4 text-center text-xs text-slate-400">{t("any_credentials")}</p>
            <p className="mt-6 text-center text-sm text-slate-500">
              {t("no_account")}{" "}
              <Link href="/signup" className="font-bold text-ink">{t("signup_free")}</Link>
            </p>
          </div>
        </div>
      </div>

      {/* Right: brand panel with preview */}
      <div className="relative hidden items-center justify-center gl-gradient p-10 lg:flex">
        <div className="w-full max-w-xs">
          <LinkInBio compact />
        </div>
      </div>
    </div>
  );
}
