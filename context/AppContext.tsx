"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { Lang, StringKey, t as translate } from "@/lib/i18n";

export type PlanId = "free" | "pro-monthly" | "pro-yearly" | "advocate";

interface AppState {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  dir: "rtl" | "ltr";
  t: (key: StringKey) => string;
  loggedIn: boolean;
  login: () => void;
  logout: () => void;
  plan: PlanId;
  setPlan: (p: PlanId) => void;
  advocatePending: boolean;
  setAdvocatePending: (v: boolean) => void;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [loggedIn, setLoggedIn] = useState(false);
  const [plan, setPlan] = useState<PlanId>("pro-yearly");
  const [advocatePending, setAdvocatePending] = useState(false);

  // Restore persisted state
  useEffect(() => {
    try {
      const sl = localStorage.getItem("gl_lang") as Lang | null;
      if (sl === "en" || sl === "ar") setLangState(sl);
      if (localStorage.getItem("gl_logged_in") === "1") setLoggedIn(true);
      const sp = localStorage.getItem("gl_plan") as PlanId | null;
      if (sp) setPlan(sp);
      if (localStorage.getItem("gl_advocate_pending") === "1") setAdvocatePending(true);
    } catch {}
  }, []);

  const dir: "rtl" | "ltr" = lang === "ar" ? "rtl" : "ltr";

  // Reflect language + direction on <html>
  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute("lang", lang);
    html.setAttribute("dir", dir);
  }, [lang, dir]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("gl_lang", l);
    } catch {}
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === "en" ? "ar" : "en");
  }, [lang, setLang]);

  const login = useCallback(() => {
    setLoggedIn(true);
    try {
      localStorage.setItem("gl_logged_in", "1");
    } catch {}
  }, []);

  const logout = useCallback(() => {
    setLoggedIn(false);
    try {
      localStorage.removeItem("gl_logged_in");
    } catch {}
  }, []);

  const setPlanPersist = useCallback((p: PlanId) => {
    setPlan(p);
    try {
      localStorage.setItem("gl_plan", p);
    } catch {}
  }, []);

  const setAdvocatePersist = useCallback((v: boolean) => {
    setAdvocatePending(v);
    try {
      if (v) localStorage.setItem("gl_advocate_pending", "1");
      else localStorage.removeItem("gl_advocate_pending");
    } catch {}
  }, []);

  const t = useCallback((key: StringKey) => translate(key, lang), [lang]);

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        dir,
        t,
        loggedIn,
        login,
        logout,
        plan,
        setPlan: setPlanPersist,
        advocatePending,
        setAdvocatePending: setAdvocatePersist,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
