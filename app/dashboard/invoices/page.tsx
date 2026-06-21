"use client";

import { useState } from "react";
import { Plus, X, FileText, ShieldCheck } from "lucide-react";
import { PageTitle, Card, StatusChip, PrimaryButton } from "@/components/ui";
import Price from "@/components/Price";
import { useApp } from "@/context/AppContext";
import { invoices, clients, services, bi, VAT_RATE } from "@/lib/mock-data";

export default function InvoicesPage() {
  const { t, lang } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [serviceId, setServiceId] = useState(services[0].id);
  const [amount, setAmount] = useState("12.000");

  const subtotal = parseFloat(amount) || 0;
  const tax = subtotal * VAT_RATE;
  const total = subtotal + tax;

  return (
    <div>
      <PageTitle
        titleKey="invoices_title"
        action={
          <button
            onClick={() => setShowForm((v) => !v)}
            className="inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-bold text-brand hover:bg-ink-dark"
          >
            {showForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            {t("new_invoice")}
          </button>
        }
      />

      {/* New invoice form */}
      {showForm && (
        <Card className="mb-6">
          <h2 className="mb-5 font-extrabold text-slate-900">{t("create_invoice")}</h2>
          <div className="grid gap-6 md:grid-cols-[1fr_300px]">
            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">{t("client")}</label>
                <select className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-ink">
                  {clients.map((c) => (
                    <option key={c.id}>{bi(c.name, lang)}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">{t("service")}</label>
                <select
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-ink"
                >
                  {services.map((s) => (
                    <option key={s.id} value={s.id}>
                      {bi(s.title, lang)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                  {t("amount")} (KWD)
                </label>
                <input
                  type="number"
                  step="0.001"
                  min="0"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-ink"
                />
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-mint px-3 py-1.5 text-xs font-bold text-ink ring-1 ring-brand/20">
                  <ShieldCheck className="h-3.5 w-3.5" /> {t("myfatoorah")}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-mint px-3 py-1.5 text-xs font-bold text-ink ring-1 ring-brand/20">
                  <ShieldCheck className="h-3.5 w-3.5" /> ZATCA · زاتكا
                </span>
              </div>
            </div>

            {/* Totals */}
            <div className="h-fit rounded-2xl border border-slate-100 bg-[var(--bg)] p-5">
              <Row label={t("subtotal")} kwd={subtotal} />
              <Row label={`${t("tax")} (15%)`} kwd={tax} />
              <div className="my-3 border-t border-slate-200" />
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-800">{t("total")}</span>
                <Price kwd={total} size="md" className="text-end" />
              </div>
              <p className="mt-2 text-xs text-slate-400">{t("auto_tax_note")}</p>
              <PrimaryButton full className="mt-4" onClick={() => setShowForm(false)}>
                {t("create_invoice")}
              </PrimaryButton>
            </div>
          </div>
        </Card>
      )}

      {/* Invoice table */}
      <Card className="!p-0 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-xs font-bold uppercase tracking-wide text-slate-400">
              <th className="px-5 py-3 text-start">{t("invoice_no")}</th>
              <th className="px-5 py-3 text-start">{t("client")}</th>
              <th className="hidden px-5 py-3 text-start sm:table-cell">{t("service")}</th>
              <th className="px-5 py-3 text-start">{t("amount")}</th>
              <th className="hidden px-5 py-3 text-start md:table-cell">{t("date")}</th>
              <th className="px-5 py-3 text-end">{t("status")}</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((inv) => (
              <tr key={inv.id} className="border-b border-slate-50 transition hover:bg-slate-50/60">
                <td className="px-5 py-4">
                  <span className="inline-flex items-center gap-2 font-bold text-slate-800">
                    <FileText className="h-4 w-4 text-ink" /> {inv.number}
                  </span>
                </td>
                <td className="px-5 py-4 text-slate-700">{bi(inv.client, lang)}</td>
                <td className="hidden px-5 py-4 text-slate-500 sm:table-cell">{bi(inv.service, lang)}</td>
                <td className="px-5 py-4">
                  <Price kwd={inv.amountKwd} size="sm" />
                </td>
                <td className="hidden px-5 py-4 text-slate-500 md:table-cell">{inv.date}</td>
                <td className="px-5 py-4 text-end">
                  <StatusChip status={inv.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

function Row({ label, kwd }: { label: string; kwd: number }) {
  return (
    <div className="flex items-center justify-between py-1.5">
      <span className="text-sm text-slate-500">{label}</span>
      <Price kwd={kwd} size="sm" className="text-end" />
    </div>
  );
}
