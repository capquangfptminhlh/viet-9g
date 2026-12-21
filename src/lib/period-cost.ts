export type PeriodPlan = { price: number; days: number; quota: string; code: string; path: string };

/** Compare whole prepaid periods, including any unused days in the final period. */
export function periodCost(plan: PeriodPlan, daysNeeded: number, budget: number) {
  if (!Number.isSafeInteger(daysNeeded) || daysNeeded < 1 || daysNeeded > 365 ||
      !Number.isSafeInteger(budget) || budget < 0 ||
      !Number.isSafeInteger(plan.price) || plan.price < 1 ||
      !Number.isSafeInteger(plan.days) || plan.days < 1) return null;
  const count = Math.ceil(daysNeeded / plan.days);
  const total = count * plan.price;
  if (!Number.isSafeInteger(total)) return null;
  return { ...plan, count, total, balance: budget - total, unused: count * plan.days - daysNeeded };
}

export function comparePeriods(plans: PeriodPlan[], days: number, budget: number) {
  return plans.flatMap(plan => periodCost(plan, days, budget) ?? [])
    .sort((a, b) => a.total - b.total || a.count - b.count || a.code.localeCompare(b.code, 'vi'));
}
