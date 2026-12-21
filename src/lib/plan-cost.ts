import { dailyGB } from './plan-match';
import type { VerifiedPackage } from '../data/verified-package';

type Terms = Pick<VerifiedPackage,'priceVnd'|'durationDays'|'dataAllowance'|'dataPerDay'>;

export function prepaidBasis(plan:Terms) {
  const {priceVnd:price, durationDays:days, dataAllowance, dataPerDay} = plan;
  if (!Number.isSafeInteger(days) || days < 1 || !Number.isSafeInteger(price) || price < 1) return null;
  const daily = dailyGB(dataPerDay);
  const shared = dataAllowance?.trim().match(/^(\d+(?:[.,]\d+)?)\s*(GB|MB)$/i);
  if (dataPerDay && !daily || dataAllowance && !shared || Boolean(shared) === Boolean(daily)) return null;
  const gb = shared ? Number(shared[1].replace(',','.')) / (shared[2].toUpperCase()==='MB' ? 1000 : 1) : (daily ?? 0) * days;
  if (!Number.isFinite(gb) || gb <= 0) return null;
  return { price, days, daily, gb, perDay:Math.round(price / days) };
}

export function costAtUsage(price:number, gb:number, percent:number) {
  if (![price,gb,percent].every(Number.isFinite) || price<=0 || gb<=0 || percent<1 || percent>100) return null;
  const used=gb*percent/100;
  return {used, perGB:Math.round(price/used)};
}
