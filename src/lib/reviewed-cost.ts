import type { VerifiedPackage } from '../data/verified-package';
import review from '../data/plan-source-review.json';
import { reviewedCatalog } from './plan-review';
import { costAtUsage, prepaidBasis } from './plan-cost';

const dateVN = new Intl.DateTimeFormat('vi-VN', {
  timeZone: 'Asia/Ho_Chi_Minh', day: '2-digit', month: '2-digit', year: 'numeric',
});

/** Accept only current offers from getPackageRoutes, against the same reviewed catalog. */
export function reviewedBasis(plan: VerifiedPackage) {
  if (!reviewedCatalog || !/^[A-Z0-9]+$/.test(plan.code) ||
      !plan.sourceUrl.endsWith('/' + plan.code) ||
      plan.dataLimit !== (plan.dataAllowance ?? plan.dataPerDay)) return null;
  const proof = review.checks.find(c => c.verified && c.url === plan.sourceUrl &&
    c.price === plan.priceVnd && c.days === plan.durationDays && c.quota === plan.dataLimit);
  if (!proof) return null;
  const checked = Date.parse(proof.checked);
  if (!(Date.parse(plan.updatedAt) <= checked && checked < Date.parse(plan.priceValidUntil))) return null;
  const basis = prepaidBasis(plan);
  if (!basis) return null;
  const full = costAtUsage(basis.price, basis.gb, 100);
  const half = costAtUsage(basis.price, basis.gb, 50);
  if (!full || !half) return null;
  // Duration alone does not establish midnight expiry or a postpaid billing cycle.
  // Copy only the matching, still-current condition from this offer's catalog facts.
  const cycleNote = basis.days === 1
    ? plan.benefits.find(text => text === 'Chỉ dùng đến 24 giờ của ngày đăng ký.')
    : plan.eligibility.find(text => text ===
      `Chu kỳ ${basis.days} ngày áp dụng cho thuê bao trả trước. Thuê bao trả sau tính theo tháng.`);
  return {
    ...basis, perGB: full.perGB, halfPerGB: half.perGB, cycleNote,
    checked: proof.checked, checkedVN: dateVN.format(checked),
    code: plan.code, quota: proof.quota, source: proof.url, path: '/goi-cuoc/' + plan.id,
  };
}

export type CostRow = NonNullable<ReturnType<typeof reviewedBasis>>;

export function planCitation(row: CostRow, site: URL) {
  if (row.cycleNote) {
    const detail = row.days === 1
      ? 'Ví dụ, đăng ký lúc 22 giờ thì còn khoảng 2 giờ sử dụng.'
      : `Chi phí trả trước bình quân ${row.perDay.toLocaleString('vi-VN')} đồng/ngày.`;
    return `TraCuuGoiCuoc.com. Gói ${row.code} Viettel có giá ${row.price.toLocaleString('vi-VN')} đồng, ` +
      `gồm ${row.quota}. ${row.cycleNote} ${detail}\n` +
      `Nguồn Viettel đối chiếu ngày ${row.checkedVN} tại ${row.source}\n` +
      `Phép tính tại ${new URL(row.path, site).href}`;
  }
  return 'TraCuuGoiCuoc.com. Gói ' + row.code + ' Viettel có giá ' +
    row.price.toLocaleString('vi-VN') + ' đồng cho ' + row.days + ' ngày, bình quân ' +
    row.perDay.toLocaleString('vi-VN') + ' đồng/ngày. Đối chiếu ngày ' + row.checkedVN +
    '. ' + new URL(row.path, site).href;
}

/** The CSV and visible table use the same reviewed rows. BOM for Vietnamese Excel. */
export function costCsv(rows: CostRow[], site: URL) {
  if (!rows.length) return '';
  const records = [
    ['Mã gói', 'Chu kỳ (ngày)', 'Giá gói (đồng)', 'Hạn mức', 'Bình quân (đồng/ngày)',
     'Đồng/GB khi dùng hết', 'Đồng/GB khi dùng 50%', 'Ngày đối chiếu (giờ Việt Nam)',
     'Điều kiện thời hạn', 'Nguồn Viettel', 'Phép tính của TraCuuGoiCuoc.com'],
    ...rows.map(r => [r.code, r.days, r.price, r.quota, r.perDay, r.perGB, r.halfPerGB,
      r.checkedVN, r.cycleNote ?? '', r.source, new URL(r.path, site).href]),
  ];
  return '\uFEFF' + records.map(record =>
    record.map(value => '"' + String(value).replaceAll('"', '""') + '"').join(',')
  ).join('\r\n') + '\r\n';
}
