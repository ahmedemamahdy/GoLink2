"use client";

import { useState } from "react";
import { Plug, PlugZap, CheckCircle2, RefreshCw, ShieldCheck } from "lucide-react";
import { PageTitle, Card } from "@/components/ui";
import { useApp } from "@/context/AppContext";

export default function ZatcaPage() {
  const { t } = useApp();
  const [connected, setConnected] = useState(true);

  return (
    <div>
      <PageTitle titleKey="zatca_title" subKey="zatca_sub" />

      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <Card>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span
                className={`grid h-12 w-12 place-items-center rounded-xl ${
                  connected ? "bg-ink text-brand" : "bg-slate-300 text-white"
                }`}
              >
                {connected ? <PlugZap className="h-6 w-6" /> : <Plug className="h-6 w-6" />}
              </span>
              <div>
                <h2 className="font-extrabold text-slate-900">ZATCA · زاتكا</h2>
                <p className="text-sm text-slate-500">{t("connection_status")}</p>
              </div>
            </div>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold ring-1 ${
                connected
                  ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
                  : "bg-slate-100 text-slate-500 ring-slate-200"
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              {connected ? t("connected") : t("disconnected")}
            </span>
          </div>

          {connected && (
            <div className="mt-6 space-y-3">
              <Detail label={t("vat_number")} value="310 1234 5600 0003" />
              <Detail label={t("device_id")} value="GL-ZATCA-001-KSA" />
              <Detail label={t("last_sync")} value="2026-06-21 · 08:42" />
            </div>
          )}

          <button
            onClick={() => setConnected((v) => !v)}
            className={`mt-6 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
              connected
                ? "border border-rose-200 text-rose-600 hover:bg-rose-50"
                : "bg-ink text-brand hover:bg-ink-dark"
            }`}
          >
            <RefreshCw className="h-4 w-4" />
            {connected ? t("disconnect") : t("reconnect")}
          </button>
        </Card>

        {/* MyFatoorah companion */}
        <Card className="flex flex-col justify-between bg-brand-mint border-brand/20">
          <div>
            <div className="flex items-center gap-2 text-ink">
              <ShieldCheck className="h-5 w-5" />
              <h2 className="font-extrabold">{t("myfatoorah")}</h2>
            </div>
            <p className="mt-4 text-xl font-extrabold text-ink">{t("connected")}</p>
            <p className="mt-1 text-sm text-slate-600">
              {t("integrations")} · {t("last_sync")} 2026-06-21
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-slate-50 pb-3">
      <span className="text-sm text-slate-500">{label}</span>
      <span className="font-mono text-xs font-bold text-slate-800">{value}</span>
    </div>
  );
}
