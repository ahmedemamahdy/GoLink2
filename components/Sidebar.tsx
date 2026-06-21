"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  LinkIcon,
  Sparkles,
  ShieldCheck,
  MessageSquare,
  Users,
  FileText,
  Landmark,
  Plug,
  ExternalLink,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { StringKey } from "@/lib/i18n";
import Logo from "./Logo";
import { creator } from "@/lib/mock-data";

const items: { href: string; key: StringKey; icon: React.ElementType }[] = [
  { href: "/dashboard", key: "nav_dashboard", icon: LayoutDashboard },
  { href: "/dashboard/links", key: "nav_links", icon: LinkIcon },
  { href: "/dashboard/services", key: "nav_services", icon: Sparkles },
  { href: "/dashboard/compliance", key: "nav_compliance", icon: ShieldCheck },
  { href: "/dashboard/messages", key: "nav_messages", icon: MessageSquare },
  { href: "/dashboard/clients", key: "nav_clients", icon: Users },
  { href: "/dashboard/invoices", key: "nav_invoices", icon: FileText },
  { href: "/dashboard/bank", key: "nav_bank", icon: Landmark },
  { href: "/dashboard/zatca", key: "nav_zatca", icon: Plug },
];

export default function Sidebar() {
  const { t } = useApp();
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-64 shrink-0 flex-col border-e border-slate-100 bg-white">
      <div className="px-5 py-5">
        <Link href="/dashboard">
          <Logo />
        </Link>
      </div>

      <nav className="flex-1 space-y-1 px-3 no-scrollbar overflow-y-auto">
        {items.map(({ href, key, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                active
                  ? "bg-ink text-brand shadow-sm"
                  : "text-slate-600 hover:bg-brand-mint hover:text-ink"
              }`}
            >
              <Icon className="h-[18px] w-[18px]" />
              {t(key)}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-slate-100 p-3">
        <Link
          href={`/u/${creator.handle}`}
          target="_blank"
          className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-ink hover:bg-brand-mint transition"
        >
          <ExternalLink className="h-[18px] w-[18px]" />
          {t("view_public_page")}
        </Link>
      </div>
    </aside>
  );
}
