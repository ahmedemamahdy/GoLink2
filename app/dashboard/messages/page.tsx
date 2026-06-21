"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { PageTitle, Card } from "@/components/ui";
import { useApp } from "@/context/AppContext";
import { threads, bi } from "@/lib/mock-data";

export default function MessagesPage() {
  const { t, lang } = useApp();
  const [active, setActive] = useState(threads[0].id);
  const current = threads.find((x) => x.id === active)!;

  return (
    <div>
      <PageTitle titleKey="messages_title" />
      <Card className="!p-0 overflow-hidden">
        <div className="grid h-[520px] grid-cols-1 md:grid-cols-[280px_1fr]">
          {/* Thread list */}
          <div className="border-e border-slate-100 overflow-y-auto">
            <p className="px-4 py-3 text-xs font-bold uppercase tracking-wide text-slate-400">
              {t("inbox")}
            </p>
            {threads.map((th) => (
              <button
                key={th.id}
                onClick={() => setActive(th.id)}
                className={`flex w-full items-center gap-3 border-s-2 px-4 py-3 text-start transition ${
                  active === th.id ? "border-brand bg-brand-mint/50" : "border-transparent hover:bg-slate-50"
                }`}
              >
                <span
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-bold text-white"
                  style={{ backgroundColor: th.avatarColor }}
                >
                  {bi(th.name, lang)[0]}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <p className="truncate text-sm font-bold text-slate-800">{bi(th.name, lang)}</p>
                    <span className="text-[11px] text-slate-400">{th.time}</span>
                  </div>
                  <p className="truncate text-xs text-slate-500">{bi(th.preview, lang)}</p>
                </div>
                {th.unread && <span className="h-2 w-2 shrink-0 rounded-full bg-ink" />}
              </button>
            ))}
          </div>

          {/* Conversation */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-3">
              <span
                className="grid h-9 w-9 place-items-center rounded-full text-sm font-bold text-white"
                style={{ backgroundColor: current.avatarColor }}
              >
                {bi(current.name, lang)[0]}
              </span>
              <p className="font-bold text-slate-800">{bi(current.name, lang)}</p>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto bg-[var(--bg)] p-5">
              <Bubble text={bi(current.preview, lang)} />
              <Bubble me text={lang === "ar" ? "تمام! سأرسل الفاتورة الآن." : "Great! I'll send the invoice now."} />
              <Bubble text={lang === "ar" ? "شكراً جزيلاً 🙏" : "Thank you so much 🙏"} />
            </div>
            <div className="flex items-center gap-2 border-t border-slate-100 p-3">
              <input
                placeholder="…"
                className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-ink"
              />
              <button className="grid h-10 w-10 place-items-center rounded-xl bg-ink text-brand hover:bg-ink-dark">
                <Send className="h-4 w-4 rtl:rotate-180" />
              </button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

function Bubble({ text, me }: { text: string; me?: boolean }) {
  return (
    <div className={`flex ${me ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm shadow-sm ${
          me ? "bg-ink text-brand" : "bg-white text-slate-700"
        }`}
      >
        {text}
      </div>
    </div>
  );
}
