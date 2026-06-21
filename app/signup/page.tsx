"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight,
  ArrowLeft,
  CreditCard,
  CheckCircle2,
  Lock,
  Megaphone,
  Youtube,
  Sparkles,
} from "lucide-react";
import Logo from "@/components/Logo";
import LangToggle from "@/components/LangToggle";
import PricingCards from "@/components/PricingCards";
import Price from "@/components/Price";
import { PrimaryButton } from "@/components/ui";
import { useApp, PlanId } from "@/context/AppContext";
import { planMonthlyKwd } from "@/lib/plans";
import { services, bi } from "@/lib/mock-data";

type Step = "plan" | "checkout" | "collab" | "collab-done" | "account" | "onboarding";

function SignupFlow() {
  const { t, lang, login, setPlan, setAdvocatePending } = useApp();
  const router = useRouter();
  const params = useSearchParams();
  const initialPlan = (params.get("plan") as PlanId) || null;

  const [chosen, setChosen] = useState<PlanId | null>(initialPlan);
  const [step, setStep] = useState<Step>(initialPlan ? planFirstStep(initialPlan) : "plan");
  const [handle, setHandle] = useState("ahmed");
  const [selectedServices, setSelectedServices] = useState<string[]>(["s1", "s2"]);

  function planFirstStep(p: PlanId): Step {
    if (p === "free") return "account";
    if (p === "advocate") return "collab";
    return "checkout";
  }

  function pickPlan(p: PlanId) {
    setChosen(p);
    setPlan(p);
    if (p === "advocate") setAdvocatePending(true);
    setStep(planFirstStep(p));
  }

  function finish() {
    login();
    router.push("/dashboard");
  }

  const stepIndex = ["plan", "account", "onboarding"].indexOf(
    step === "checkout" || step === "collab" || step === "collab-done" ? "plan" : step
  );

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      {/* top bar */}
      <header className="border-b border-slate-100 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3.5">
          <Link href="/"><Logo /></Link>
          <LangToggle />
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-10">
        <Stepper step={step} t={t} />

        {/* STEP: choose plan */}
        {step === "plan" && (
          <div>
            <h1 className="mb-2 text-center text-2xl font-extrabold text-slate-900">
              {t("choose_your_plan")}
            </h1>
            <p className="mb-8 text-center text-sm text-slate-500">{t("pricing_sub")}</p>
            <PricingCards onChoose={pickPlan} />
          </div>
        )}

        {/* STEP: checkout (Pro) */}
        {step === "checkout" && chosen && (
          <Panel title={t("checkout")}>
            <div className="grid gap-8 md:grid-cols-[1fr_300px]">
              <div className="space-y-4">
                <Field label={t("name_on_card")} placeholder="Ahmed Al-Saleh" />
                <Field label={t("card_number")} placeholder="4242 4242 4242 4242" icon={<CreditCard className="h-4 w-4" />} />
                <div className="grid grid-cols-2 gap-4">
                  <Field label={t("expiry")} placeholder="12 / 28" />
                  <Field label={t("cvc")} placeholder="123" />
                </div>
                <p className="flex items-center gap-1.5 text-xs text-slate-400">
                  <Lock className="h-3.5 w-3.5" /> {t("mock_payment_note")}
                </p>
                <PrimaryButton full onClick={() => setStep("account")}>
                  {t("pay_now")} · <Price kwd={planMonthlyKwd(chosen) ?? 0} size="sm" inline className="text-brand" />
                </PrimaryButton>
              </div>
              <OrderSummary plan={chosen} />
            </div>
          </Panel>
        )}

        {/* STEP: collab video (Advocate) */}
        {step === "collab" && (
          <Panel title={t("collab_video")}>
            <div className="grid gap-8 md:grid-cols-[1fr_300px]">
              <div className="space-y-4">
                <div className="flex items-start gap-3 rounded-xl bg-amber-50 p-4 text-sm text-amber-800 ring-1 ring-amber-200">
                  <Megaphone className="mt-0.5 h-5 w-5 shrink-0" />
                  <p>{t("plan_advocate_desc")}</p>
                </div>
                <Field label={t("collab_url")} placeholder="https://instagram.com/reel/…" icon={<Youtube className="h-4 w-4" />} />
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-700">{t("collab_notes")}</label>
                  <textarea
                    rows={3}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-ink"
                    placeholder="…"
                  />
                </div>
                <PrimaryButton full onClick={() => setStep("collab-done")}>
                  {t("submit_for_review")}
                </PrimaryButton>
              </div>
              <OrderSummary plan="advocate" />
            </div>
          </Panel>
        )}

        {/* STEP: collab confirmation */}
        {step === "collab-done" && (
          <Panel title="">
            <div className="mx-auto max-w-md py-6 text-center">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand-mint">
                <CheckCircle2 className="h-9 w-9 text-ink" />
              </div>
              <h2 className="mt-5 text-xl font-extrabold text-slate-900">{t("advocate_thanks_t")}</h2>
              <p className="mt-3 text-sm text-slate-600">{t("advocate_thanks_b")}</p>
              <PrimaryButton full onClick={() => setStep("account")} className="mt-6">
                {t("continue")} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </PrimaryButton>
            </div>
          </Panel>
        )}

        {/* STEP: create account */}
        {step === "account" && (
          <Panel title={t("create_account")}>
            <div className="mx-auto max-w-md space-y-4">
              <Field label={t("full_name")} placeholder="Ahmed Al-Saleh" />
              <Field label={t("email")} placeholder="you@email.com" />
              <Field label={t("password")} placeholder="••••••••" type="password" />
              <PrimaryButton full onClick={() => setStep("onboarding")}>
                {t("continue")} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </PrimaryButton>
              <p className="text-center text-sm text-slate-500">
                {t("already_have")}{" "}
                <Link href="/login" className="font-bold text-ink">{t("login")}</Link>
              </p>
            </div>
          </Panel>
        )}

        {/* STEP: onboarding wizard */}
        {step === "onboarding" && (
          <Panel title={t("onboarding")}>
            <div className="mx-auto max-w-lg space-y-7">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">{t("choose_handle")}</label>
                <div className="flex items-center rounded-xl border border-slate-200 px-3.5 focus-within:border-ink">
                  <span className="text-sm text-slate-400">golink.com/u/</span>
                  <input
                    value={handle}
                    onChange={(e) => setHandle(e.target.value.replace(/[^a-z0-9_]/gi, "").toLowerCase())}
                    className="flex-1 bg-transparent py-2.5 text-sm font-semibold outline-none"
                  />
                </div>
                <p className="mt-1 text-xs text-slate-400">{t("handle_hint")}</p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">{t("add_social_links")}</label>
                <div className="space-y-2">
                  {["Instagram", "TikTok", "YouTube"].map((s) => (
                    <input
                      key={s}
                      placeholder={`${s} URL`}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-ink"
                    />
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">{t("pick_services")}</label>
                <div className="grid gap-2 sm:grid-cols-2">
                  {services.map((s) => {
                    const on = selectedServices.includes(s.id);
                    return (
                      <button
                        key={s.id}
                        onClick={() =>
                          setSelectedServices((prev) =>
                            on ? prev.filter((x) => x !== s.id) : [...prev, s.id]
                          )
                        }
                        className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-3 text-start text-sm transition ${
                          on ? "border-brand bg-brand-mint" : "border-slate-200 bg-white hover:border-ink/40"
                        }`}
                      >
                        <div>
                          <p className="font-bold text-slate-800">{bi(s.title, lang)}</p>
                          <p className="mt-0.5 text-xs text-slate-500">{bi(s.desc, lang)}</p>
                        </div>
                        {on && <Sparkles className="h-4 w-4 shrink-0 text-ink" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <PrimaryButton full onClick={finish}>
                {t("finish_setup")} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </PrimaryButton>
            </div>
          </Panel>
        )}

        {/* back link */}
        {step !== "plan" && step !== "onboarding" && (
          <button
            onClick={() => setStep("plan")}
            className="mx-auto mt-6 flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" /> {t("back")}
          </button>
        )}
      </main>
    </div>
  );
}

function Stepper({ step, t }: { step: Step; t: (k: any) => string }) {
  const labels = [t("choose_your_plan"), t("create_account"), t("onboarding")];
  const active =
    step === "plan" ? 0 : step === "account" ? 1 : step === "onboarding" ? 2 : 0;
  return (
    <div className="mx-auto mb-10 flex max-w-md items-center justify-between">
      {labels.map((l, i) => (
        <div key={i} className="flex flex-1 items-center">
          <div className="flex flex-col items-center">
            <div
              className={`grid h-8 w-8 place-items-center rounded-full text-sm font-bold transition ${
                i <= active ? "bg-ink text-brand" : "bg-slate-200 text-slate-500"
              }`}
            >
              {i + 1}
            </div>
          </div>
          {i < labels.length - 1 && (
            <div className={`mx-2 h-0.5 flex-1 ${i < active ? "bg-ink" : "bg-slate-200"}`} />
          )}
        </div>
      ))}
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl rounded-2xl border border-slate-100 bg-white p-7 shadow-card">
      {title && <h1 className="mb-6 text-xl font-extrabold text-slate-900">{title}</h1>}
      {children}
    </div>
  );
}

function Field({
  label,
  placeholder,
  type = "text",
  icon,
}: {
  label: string;
  placeholder?: string;
  type?: string;
  icon?: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold text-slate-700">{label}</label>
      <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3.5 focus-within:border-ink">
        {icon && <span className="text-slate-400">{icon}</span>}
        <input
          type={type}
          placeholder={placeholder}
          className="flex-1 bg-transparent py-2.5 text-sm outline-none"
        />
      </div>
    </div>
  );
}

function OrderSummary({ plan }: { plan: PlanId }) {
  const { t } = useApp();
  const kwd = planMonthlyKwd(plan) ?? 0;
  const isAdvocate = plan === "advocate";
  const isYearly = plan === "pro-yearly";
  return (
    <div className="h-fit rounded-2xl border border-slate-100 bg-[var(--bg)] p-5">
      <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
        {t("plan_pro")} {isAdvocate && `· ${t("plan_advocate")}`}
      </p>
      <div className="mt-3">
        <Price kwd={kwd} size="lg" />
        <p className="mt-1 text-xs text-slate-400">
          {isYearly ? t("billed_annually") : t("per_month")}
        </p>
      </div>
      {isAdvocate && (
        <p className="mt-4 rounded-lg bg-amber-100 px-3 py-2 text-xs font-semibold text-amber-800">
          {t("then_standard")}
        </p>
      )}
    </div>
  );
}

export default function SignupPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-slate-400">…</div>}>
      <SignupFlow />
    </Suspense>
  );
}
