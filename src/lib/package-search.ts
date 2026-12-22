import type { VerifiedPackage } from '../data/verified-package';
import { plainText } from './guide-search';

const dayCounts: Record<string, number> = { ngay: 1, tuan: 7, thang: 30, nam: 360 };

// Compare the numeric facts, never a substring of a marketing description.
export function searchPackages(plans: readonly VerifiedPackage[], input: string): VerifiedPackage[] {
  if (!input.trim()) return [...plans];
  const query = plainText(input.replace(/\b\d{1,3}(?:[., \u00a0]\d{3})+(?!\d)/g, n => n.replace(/\D/g, '')));
  if (!query) return [];
  const text = query.replace(/\b(?:goi|cuoc|dang ky|viettel|gia|mang|tra truoc|internet)\b/g, ' ')
    .replace(/\s+/g, ' ').trim();
  const code = plans.find(p => plainText(p.code) === text);
  if (code) return [code];

  const conditions: ((p: VerifiedPackage) => boolean)[] = [];
  const other = text
    .replace(/\b(?:(duoi|tren|toi da|den|khong qua) )?(\d+)\s*(k|nghin|ngan|d|dong|vnd)\b/g,
      (_, limit, value, unit) => {
        const price = Number(value) * (['k','nghin','ngan'].includes(unit) ? 1000 : 1);
        conditions.push(p => limit === 'duoi' ? p.priceVnd < price : limit === 'tren' ? p.priceVnd > price
          : limit ? p.priceVnd <= price : p.priceVnd === price);
        return ' ';
      })
    .replace(/\b\d{4,}\b/g, amount => {
      conditions.push(p => p.priceVnd === Number(amount));
      return ' ';
    })
    .replace(/\b(\d+(?: \d+)?)\s*(gb|mb)(?: (ngay|ky))?\b/g, (_, n, unit, period) => {
      const amount = n + ' ' + unit;
      conditions.push(p => plainText(p.dataLimit).replace(/(\d)(gb|mb)/g,'$1 $2').replace(/ ngay$/, '') === amount
        && (!period || Boolean(p.dataPerDay) === (period === 'ngay')));
      return ' ';
    })
    .replace(/\b(?:(\d+|mot)\s*)?(ngay|tuan|thang|nam)\b/g, (_, n, period) => {
      const days = (n && n !== 'mot' ? Number(n) : 1) * dayCounts[period];
      conditions.push(p => p.durationDays === days);
      return ' ';
    })
    .replace(/\b(4g|data|5g|combo)\b/g, term => {
      conditions.push(p => term === '5g' ? p.code.includes('5G') : p.category === (term === 'combo' ? 'combo' : 'data'));
      return ' ';
    }).replace(/\s+/g, ' ').trim();
  if (other) {
    const exact = plans.find(p => plainText(p.code) === other);
    if (exact) conditions.push(p => p === exact);
    else if (/^[a-z]+$/.test(other)) conditions.push(p => plainText(p.code).startsWith(other));
    else return [];
  }
  return conditions.length ? plans.filter(p => conditions.every(matches => matches(p))) : [];
}
