import { PlanId } from "@/context/AppContext";
import { StringKey } from "./i18n";

// Pro pricing (per month, in KWD)
export const PRO_MONTHLY_KWD = 10.0;
export const PRO_YEARLY_KWD = 9.0; // per month, billed annually (cheaper)
export const ADVOCATE_KWD = 7.5; // 25% off monthly Pro, first 6 months

export interface PlanFeature {
  key: StringKey;
  included: boolean;
}

export interface PlanDef {
  id: "free" | "pro" | "advocate";
  nameKey: StringKey;
  descKey: StringKey;
  features: PlanFeature[];
}

export const plans: PlanDef[] = [
  {
    id: "free",
    nameKey: "plan_free",
    descKey: "plan_free_desc",
    features: [
      { key: "feat_bio", included: true },
      { key: "feat_3_inv", included: true },
      { key: "feat_archive", included: false },
      { key: "feat_badge", included: false },
      { key: "feat_tax", included: false },
      { key: "feat_priority", included: false },
    ],
  },
  {
    id: "pro",
    nameKey: "plan_pro",
    descKey: "plan_pro_desc",
    features: [
      { key: "feat_bio", included: true },
      { key: "feat_unlimited_inv", included: true },
      { key: "feat_archive", included: true },
      { key: "feat_badge", included: true },
      { key: "feat_tax", included: true },
      { key: "feat_priority", included: true },
    ],
  },
  {
    id: "advocate",
    nameKey: "plan_advocate",
    descKey: "plan_advocate_desc",
    features: [
      { key: "feat_all_pro", included: true },
      { key: "feat_badge", included: true },
      { key: "feat_tax", included: true },
      { key: "feat_priority", included: true },
    ],
  },
];

// Resolve the per-month KWD price for a chosen plan + billing cycle.
export function planMonthlyKwd(planId: PlanId): number | null {
  switch (planId) {
    case "free":
      return 0;
    case "pro-monthly":
      return PRO_MONTHLY_KWD;
    case "pro-yearly":
      return PRO_YEARLY_KWD;
    case "advocate":
      return ADVOCATE_KWD;
    default:
      return null;
  }
}
