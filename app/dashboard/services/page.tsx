"use client";

import { Plus, Pencil, Sparkles } from "lucide-react";
import { PageTitle, Card } from "@/components/ui";
import { useApp } from "@/context/AppContext";
import { services, bi } from "@/lib/mock-data";

export default function ServicesPage() {
  const { t, lang } = useApp();
  return (
    <div>
      <PageTitle
        titleKey="services_title"
        subKey="services_sub"
        action={
          <button className="inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-bold text-brand hover:bg-ink-dark">
            <Plus className="h-4 w-4" /> {t("add_service")}
          </button>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {services.map((s) => (
          <Card key={s.id} className="flex flex-col">
            <div className="flex items-start justify-between gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-mint text-ink">
                <Sparkles className="h-5 w-5" />
              </span>
              <button className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 hover:bg-slate-50 hover:text-ink">
                <Pencil className="h-4 w-4" />
              </button>
            </div>
            <h3 className="mt-4 font-extrabold text-slate-900">{bi(s.title, lang)}</h3>
            <p className="mt-1 flex-1 text-sm text-slate-500">{bi(s.desc, lang)}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
