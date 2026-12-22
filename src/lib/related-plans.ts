import type { VerifiedPackage } from '../data/verified-package';
import { packageHubs } from '../data/package-hubs';
import { reviewedBasis } from './reviewed-cost';

function comparisonRow(plan: VerifiedPackage) {
  if (!/^[a-z0-9-]+$/.test(plan.id) ||
      (plan.status !== 'active' && plan.status !== 'eligibility_required')) return null;
  return reviewedBasis(plan);
}

/** Only compare routes present in the current, verified build of the catalog. */
export function planComparison(plan: VerifiedPackage, routes: readonly VerifiedPackage[]) {
  const current = comparisonRow(plan);
  if (!current || !routes.some(p => p.id === plan.id && p.code === plan.code &&
    p.category === plan.category && comparisonRow(p))) return null;

  // A long-term or data offer can also be tagged 5G. Prefer its actual group.
  const hubs = packageHubs.filter(hub => hub.matches(plan));
  const hub = hubs.find(item => item.slug !== '5g') ?? hubs[0];
  const alternatives = routes.flatMap(item => {
    if (item.id === plan.id || item.code === plan.code || item.category !== plan.category ||
        item.durationDays !== current.days) return [];
    const row = comparisonRow(item);
    if (!row) return [];
    return [{ ...row, difference: row.price - current.price }];
  }).sort((a,b) =>
    Math.abs(a.difference) - Math.abs(b.difference) ||
    Math.abs(a.gb - current.gb) - Math.abs(b.gb - current.gb) ||
    a.code.localeCompare(b.code)
  ).slice(0, 3);
  return { current, hub, alternatives };
}
