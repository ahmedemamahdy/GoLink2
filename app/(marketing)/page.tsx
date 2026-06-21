"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight,
  FileText,
  Calculator,
  Archive,
  BadgeCheck,
  LinkIcon,
  Users,
  ShieldAlert,
  Sparkles,
  Star,
} from "lucide-react";
import MarketingHeader from "@/components/MarketingHeader";
import Logo from "@/components/Logo";
import LinkInBio from "@/components/LinkInBio";
import PricingCards from "@/components/PricingCards";
import VerifiedBadge from "@/components/VerifiedBadge";
import { useApp, PlanId } from "@/context/AppContext";
import { StringKey } from "@/lib/i18n";

export default function LandingPage() {
  const { t } = useApp();
  const router = useRouter();

  const choosePlan = (plan: PlanId) => {
    router.push(`/signup?plan=${plan}`);
  };

  return (
    <div className="min-h-screen">
      <MarketingHeader />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-32 end-[-10%] h-96 w-96 rounded-full bg-brand-mint blur-3xl" />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
          <div>
            <VerifiedBadge />
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-5xl">
              {t("hero_title")}
            </h1>
            <p className="mt-5 max-w-lg text-lg text-slate-600">{t("hero_sub")}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-base font-bold text-brand shadow-sm transition hover:bg-ink-dark"
              >
                {t("signup_free")}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
              <a
                href="#pricing"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-base font-bold text-slate-700 transition hover:border-ink hover:text-ink"
              >
                {t("see_pricing")}
              </a>
            </div>
            <p className="mt-6 text-sm font-medium text-slate-400">{t("trusted_by")}</p>
          </div>

          {/* Phone mockup */}
          <div className="relative mx-auto w-full max-w-sm">
            <div className="animate-floaty rounded-[2.5rem] border-8 border-slate-900 bg-slate-900 p-2 gl-phone-shadow">
              <div className="overflow-hidden rounded-[2rem] bg-slate-50">
                <div className="max-h-[560px] overflow-y-auto no-scrollbar p-3">
                  <LinkInBio compact />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-5">
          <Kicker>{t("problem_kicker")}</Kicker>
          <h2 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight text-slate-900">
            {t("problem_title")}
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-rose-100 bg-rose-50/40 p-6">
              <div className="flex items-center gap-2 text-rose-600">
                <ShieldAlert className="h-5 w-5" />
                <h3 className="font-extrabold">{t("problem_kw_title")}</h3>
              </div>
              <p className="mt-3 text-sm text-slate-600">{t("problem_kw_body")}</p>
            </div>
            <div className="rounded-2xl border border-amber-100 bg-amber-50/40 p-6">
              <div className="flex items-center gap-2 text-amber-600">
                <ShieldAlert className="h-5 w-5" />
                <h3 className="font-extrabold">{t("problem_sa_title")}</h3>
              </div>
              <p className="mt-3 text-sm text-slate-600">{t("problem_sa_body")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-20">
        <div className="mx-auto max-w-6xl px-5">
          <Kicker>{t("features_kicker")}</Kicker>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
            {t("features_title")}
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <Feature icon={FileText} title="f_invoicing_t" body="f_invoicing_b" />
            <Feature icon={Calculator} title="f_tax_t" body="f_tax_b" />
            <Feature icon={Archive} title="f_archive_t" body="f_archive_b" />
            <Feature icon={BadgeCheck} title="f_badge_t" body="f_badge_b" highlight />
            <Feature icon={LinkIcon} title="f_bio_t" body="f_bio_b" />
            <Feature icon={Users} title="f_clients_t" body="f_clients_b" />
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-5xl px-5 text-center">
          <Kicker center>{t("how_kicker")}</Kicker>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
            {t("how_title")}
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <Step n={1} title="how_1_t" body="how_1_b" />
            <Step n={2} title="how_2_t" body="how_2_b" />
            <Step n={3} title="how_3_t" body="how_3_b" />
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="text-center">
            <Kicker center>{t("pricing_kicker")}</Kicker>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
              {t("pricing_title")}
            </h2>
            <p className="mt-2 text-slate-500">{t("pricing_sub")}</p>
          </div>
          <div className="mt-10">
            <PricingCards onChoose={choosePlan} />
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section className="bg-ink py-16 text-white">
        <div className="mx-auto grid max-w-5xl gap-8 px-5 text-center sm:grid-cols-3">
          <ProofStat value="2,400+" label="proof_creators" />
          <ProofStat value="18,000+" label="proof_invoices" />
          <ProofStat value="100%" label="proof_archived" />
        </div>
        <div className="mx-auto mt-14 grid max-w-6xl gap-5 px-5 md:grid-cols-3">
          <Testimonial
            name="Sara A."
            role="Lifestyle · Kuwait"
            quote="Getting compliant used to terrify me. GoLink issues my invoices and keeps everything audit-ready — I just create."
          />
          <Testimonial
            name="Khalid M."
            role="Tech · Riyadh"
            quote="ZATCA invoicing in two clicks. Brands trust the verified badge instantly. This paid for itself in a week."
          />
          <Testimonial
            name="Dana R."
            role="Beauty · Jeddah"
            quote="One link for everything, dual currency, and the compliance side handled. Exactly what creators here needed."
          />
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20">
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="text-center text-3xl font-extrabold tracking-tight text-slate-900">
            {t("faq_title")}
          </h2>
          <div className="mt-10 space-y-4">
            <Faq q="faq_q1" a="faq_a1" />
            <Faq q="faq_q2" a="faq_a2" />
            <Faq q="faq_q3" a="faq_a3" />
            <Faq q="faq_q4" a="faq_a4" />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-100 bg-white py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 md:flex-row">
          <div>
            <Logo />
            <p className="mt-2 text-sm text-slate-500">{t("footer_tagline")}</p>
          </div>
          <div className="flex items-center gap-6 text-sm font-medium text-slate-500">
            <a href="#features" className="hover:text-ink">{t("nav_features")}</a>
            <a href="#pricing" className="hover:text-ink">{t("nav_pricing")}</a>
            <a href="#faq" className="hover:text-ink">{t("nav_faq")}</a>
            <Link href="/login" className="hover:text-ink">{t("login")}</Link>
          </div>
        </div>
        <p className="mt-8 text-center text-xs text-slate-400">© 2026 GoLink. {t("footer_tagline")}</p>
      </footer>
    </div>
  );
}

function Kicker({ children, center }: { children: React.ReactNode; center?: boolean }) {
  return (
    <span
      className={`inline-block rounded-full bg-brand-mint px-3 py-1 text-xs font-bold uppercase tracking-wide text-ink ${
        center ? "mx-auto" : ""
      }`}
    >
      {children}
    </span>
  );
}

function Feature({
  icon: Icon,
  title,
  body,
  highlight,
}: {
  icon: React.ElementType;
  title: StringKey;
  body: StringKey;
  highlight?: boolean;
}) {
  const { t } = useApp();
  return (
    <div
      className={`rounded-2xl border p-6 shadow-card transition hover:-translate-y-1 ${
        highlight ? "border-brand/30 bg-brand-mint" : "border-slate-100 bg-white"
      }`}
    >
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-ink text-brand">
        <Icon className="h-5 w-5" />
      </span>
      <h3 className="mt-4 font-extrabold text-slate-900">{t(title)}</h3>
      <p className="mt-2 text-sm text-slate-600">{t(body)}</p>
    </div>
  );
}

function Step({ n, title, body }: { n: number; title: StringKey; body: StringKey }) {
  const { t } = useApp();
  return (
    <div className="relative">
      <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl gl-gradient text-xl font-extrabold text-white">
        {n}
      </div>
      <h3 className="mt-5 font-extrabold text-slate-900">{t(title)}</h3>
      <p className="mt-2 text-sm text-slate-600">{t(body)}</p>
    </div>
  );
}

function ProofStat({ value, label }: { value: string; label: StringKey }) {
  const { t } = useApp();
  return (
    <div>
      <p className="text-4xl font-extrabold">{value}</p>
      <p className="mt-1 text-sm font-medium text-white/80">{t(label)}</p>
    </div>
  );
}

function Testimonial({ name, role, quote }: { name: string; role: string; quote: string }) {
  return (
    <div className="rounded-2xl bg-white/10 p-6 ring-1 ring-white/15 backdrop-blur">
      <div className="flex gap-0.5 text-amber-300">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-current" />
        ))}
      </div>
      <p className="mt-4 text-sm leading-relaxed text-white/90">“{quote}”</p>
      <div className="mt-4 flex items-center gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-white/20 text-sm font-bold">
          {name[0]}
        </span>
        <div>
          <p className="text-sm font-bold">{name}</p>
          <p className="text-xs text-white/70">{role}</p>
        </div>
      </div>
    </div>
  );
}

function Faq({ q, a }: { q: StringKey; a: StringKey }) {
  const { t } = useApp();
  return (
    <details className="group rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
      <summary className="flex cursor-pointer items-center justify-between font-bold text-slate-800">
        {t(q)}
        <Sparkles className="h-4 w-4 text-ink transition group-open:rotate-90" />
      </summary>
      <p className="mt-3 text-sm text-slate-600">{t(a)}</p>
    </details>
  );
}
