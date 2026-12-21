import type { VerifiedPackage } from '../data/verified-package';

export type PlanChoice = Pick<VerifiedPackage, 'priceVnd' | 'durationDays' | 'dataPerDay'>;
export type PlanFilter = { days: number; budget: number; daily: number };

export function dailyGB(value?: string): number | null {
  const m = value?.match(/^\s*(\d+(?:[.,]\d+)?)\s*GB\s*\/\s*ngày\s*$/iu);
  return m ? Number(m[1].replace(',', '.')) : null;
}

export function matchesPlan(plan: PlanChoice, filter: PlanFilter): boolean {
  const daily = dailyGB(plan.dataPerDay);
  return (!filter.days || plan.durationDays === filter.days)
    && (!filter.budget || plan.priceVnd <= filter.budget)
    && (!filter.daily || (daily !== null && daily >= filter.daily));
}

export function availableAnswer(sources: string[], current: Set<string>) {
  return sources.length > 0 && sources.every(source => {
    try {
      const url = new URL(source);
      if (url.protocol !== 'https:' || url.username || url.password) return false;
      if (!/(^|\.)viettel\.vn$/.test(url.hostname)) return false;
      return !url.pathname.includes('/goi-data/') || current.has(source);
    } catch { return false; }
  });
}
