import { fmtKWD, fmtSAR } from "@/lib/mock-data";

interface PriceProps {
  kwd: number;
  size?: "sm" | "md" | "lg";
  className?: string;
  inline?: boolean;
}

/**
 * Dual-currency price. Always renders BOTH KWD and SAR side by side.
 * KWD is the primary figure; SAR is shown beneath / beside it.
 */
export default function Price({ kwd, size = "md", className = "", inline = false }: PriceProps) {
  const sizes = {
    sm: { main: "text-sm font-semibold", sub: "text-[11px]" },
    md: { main: "text-base font-bold", sub: "text-xs" },
    lg: { main: "text-2xl font-extrabold", sub: "text-sm" },
  }[size];

  if (inline) {
    return (
      <span className={`whitespace-nowrap ${className}`}>
        <span className={sizes.main}>{fmtKWD(kwd)}</span>
        <span className={`${sizes.sub} text-slate-400`}> / {fmtSAR(kwd)}</span>
      </span>
    );
  }

  return (
    <span className={`inline-flex flex-col leading-tight ${className}`}>
      <span className={`${sizes.main} text-slate-900`}>{fmtKWD(kwd)}</span>
      <span className={`${sizes.sub} text-slate-400 font-medium`}>{fmtSAR(kwd)}</span>
    </span>
  );
}
