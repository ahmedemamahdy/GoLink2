"use client";

import { Plus, Mail } from "lucide-react";
import { PageTitle, Card } from "@/components/ui";
import Price from "@/components/Price";
import { useApp } from "@/context/AppContext";
import { clients, bi } from "@/lib/mock-data";

export default function ClientsPage() {
  const { t, lang } = useApp();
  return (
    <div>
      <PageTitle
        titleKey="clients_title"
        action={
          <button className="inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-bold text-brand hover:bg-ink-dark">
            <Plus className="h-4 w-4" /> {t("add_client")}
          </button>
        }
      />
      <Card className="!p-0 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-start text-xs font-bold uppercase tracking-wide text-slate-400">
              <th className="px-5 py-3 text-start">{t("client_name")}</th>
              <th className="px-5 py-3 text-start">{t("contact")}</th>
              <th className="px-5 py-3 text-start">{t("invoices_count")}</th>
              <th className="px-5 py-3 text-end">{t("total_billed")}</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((c) => (
              <tr key={c.id} className="border-b border-slate-50 transition hover:bg-slate-50/60">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-mint text-sm font-bold text-ink">
                      {bi(c.name, lang)[0]}
                    </span>
                    <span className="font-bold text-slate-800">{bi(c.name, lang)}</span>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <span className="inline-flex items-center gap-1.5 text-slate-500">
                    <Mail className="h-3.5 w-3.5" /> {c.contact}
                  </span>
                </td>
                <td className="px-5 py-4 font-semibold text-slate-700">{c.invoices}</td>
                <td className="px-5 py-4 text-end">
                  <Price kwd={c.totalKwd} size="sm" className="text-end" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
