"use client";

import { Languages } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function LangToggle({ light = false }: { light?: boolean }) {
  const { lang, toggleLang } = useApp();
  return (
    <button
      onClick={toggleLang}
      aria-label="Toggle language"
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-semibold transition ${
        light
          ? "border-white/30 text-white hover:bg-white/10"
          : "border-slate-200 text-slate-700 hover:border-ink hover:text-ink bg-white"
      }`}
    >
      <Languages className="h-4 w-4" />
      {lang === "en" ? "العربية" : "English"}
    </button>
  );
}
