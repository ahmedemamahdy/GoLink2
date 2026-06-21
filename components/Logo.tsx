import { useApp } from "@/context/AppContext";

/** Brand chain-link mark (the "GO" of GoLink). */
export function ChainMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 70 40" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* two interlocking rounded links */}
      <rect x="4" y="9.5" width="38" height="21" rx="10.5" stroke="currentColor" strokeWidth="5.5" />
      <rect x="28" y="9.5" width="38" height="21" rx="10.5" stroke="currentColor" strokeWidth="5.5" />
    </svg>
  );
}

export default function Logo({ light = false }: { light?: boolean }) {
  const { t } = useApp();
  return (
    <span className="inline-flex items-center gap-2 select-none">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-ink shadow-sm">
        <ChainMark className="h-4 w-[26px]" />
      </span>
      <span className={`text-lg font-extrabold tracking-tight ${light ? "text-white" : "text-ink"}`}>
        {t("brand")}
      </span>
    </span>
  );
}
