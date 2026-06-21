import { BadgeCheck } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function VerifiedBadge({
  size = "md",
  label,
}: {
  size?: "sm" | "md";
  label?: string;
}) {
  const { t } = useApp();
  const text = label ?? t("hero_badge");
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-brand-mint text-ink font-semibold ring-1 ring-brand/20 ${
        size === "sm" ? "px-2.5 py-1 text-xs" : "px-3 py-1.5 text-sm"
      }`}
    >
      <BadgeCheck className={size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4"} />
      {text}
    </span>
  );
}
