export type PeriodPlan = { price: number; days: number; quota: string; code: string; path: string };

export type UsagePlan = PeriodPlan & { gb: number; daily: number | null };

// One peak day replaces a normal day. Its date is unknown, so check the
// longest used period with that peak in it, including when the final period is shorter.
export function supportsUsage(plan: UsagePlan, days: number, mbPerDay: number, peakMB = mbPerDay) {
  if (!Number.isSafeInteger(days) || days < 1 || days > 365 ||
      !Number.isSafeInteger(mbPerDay) || mbPerDay < 0 ||
      !Number.isSafeInteger(peakMB) || peakMB < mbPerDay || peakMB > 100000 ||
      !Number.isSafeInteger(plan.days) || plan.days < 1 ||
      !Number.isFinite(plan.gb) || plan.gb <= 0 ||
      (plan.daily !== null && (!Number.isFinite(plan.daily) || plan.daily <= 0))) return false;
  const used = Math.min(days, plan.days);
  const periodMB = mbPerDay * (used - 1) + peakMB;
  return (plan.daily === null || peakMB <= plan.daily * 1000) && periodMB <= plan.gb * 1000;
}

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
