import type { VerifiedPackage } from '../data/verified-package';

// Durations are contractual days. A "year" is the specific 360-day offer.
const groups = [
  { id: 'goi-ngay', title: 'Gói ngày', includes: (days: number) => days < 7 },
  { id: 'goi-tuan', title: 'Gói tuần', includes: (days: number) => days === 7 },
  { id: 'goi-duoi-thang', title: 'Dưới một tháng', includes: (days: number) => days > 7 && days < 30 },
  { id: 'goi-thang', title: 'Gói tháng', includes: (days: number) => days === 30 },
  { id: 'goi-dai-ky', title: 'Gói dài kỳ', includes: (days: number) => days > 30 && days < 360 },
  { id: 'goi-nam', title: 'Gói năm', includes: (days: number) => days === 360 },
  { id: 'goi-tren-360-ngay', title: 'Trên 360 ngày', includes: (days: number) => days > 360 },
];

export function planSections(plans: VerifiedPackage[]) {
  return groups.flatMap(({ id, title, includes }) => {
    const members = plans.filter(p => Number.isSafeInteger(p.durationDays) && p.durationDays > 0 && includes(p.durationDays));
    if (!members.length) return [];
    const days = [...new Set(members.map(p => p.durationDays))].sort((a,b) => a - b);
    return [{ id, title, daysLabel: days.join(', ') + ' ngày', plans: members }];
  });
}

/** Keep the first card in each former period range addressable from older bookmarks. */
export function oldPeriodAnchors(plans: VerifiedPackage[]) {
  const anchors = new Map<string, string>();
  for (const plan of plans) {
    const d = plan.durationDays;
    const key = d === 1 ? 'ky-1' : d < 30 ? 'ky-2' : d === 30 ? 'ky-3' : 'ky-4';
    if (!anchors.has(key)) anchors.set(key, plan.id);
  }
  return new Map([...anchors].map(([anchor, id]) => [id, anchor]));
}

export function allowanceGroups(plans: VerifiedPackage[]) {
  const shared = plans.filter(p => !p.dataPerDay && p.dataAllowance);
  return [...new Set(shared.map(p => p.dataAllowance!))].map(label => ({
    label,
    matches: shared.filter(p => p.dataAllowance === label),
  }));
}
