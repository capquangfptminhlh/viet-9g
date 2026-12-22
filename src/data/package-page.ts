import type { VerifiedPackage } from './verified-package';

/** Take optional conditions only from the currently valid facts for this offer. */
export function packageSummary(pkg: VerifiedPackage) {
  const price = pkg.priceVnd.toLocaleString('vi-VN') + 'đ';
  const quota = pkg.dataAllowance ?? pkg.dataPerDay!;
  const cutoff = pkg.durationDays === 1 && pkg.benefits.includes('Chỉ dùng đến 24 giờ của ngày đăng ký.');
  const billing = pkg.eligibility.find(text => text.startsWith('Chu kỳ ' + pkg.durationDays + ' ngày áp dụng cho thuê bao trả trước.'));
  const term = cutoff ? 'trong ngày' : pkg.durationDays + ' ngày';
  const title = 'Gói ' + pkg.code + ' Viettel – ' + price + ', ' + quota + ' ' + (cutoff ? term : 'trong ' + term + (billing ? ' trả trước' : ''));
  const lead = 'Gói ' + pkg.code + ' Viettel có giá ' + price + ', ' +
    (cutoff ? 'cấp ' + quota + ' đến 24 giờ của ngày đăng ký.' :
    'cấp ' + quota + (billing ? '. ' + billing : (pkg.dataAllowance ? ' cho cả kỳ ' : ' trong ') + term + '.'));
  const next = 'Kiểm tra điều kiện trên My Viettel trước khi đăng ký.';
  return {title, lead, description: lead.length <= 103 ? lead + ' ' + next : lead};
}

export interface PackagePageFact {
  label: string;
  value: string;
}

export interface PackagePageModel {
  title: string;
  facts: PackagePageFact[];
  benefits: string[];
  eligibility: string[];
  sourceUrl: string;
  updatedAt: string;
  priceValidUntil: string;
  registration?: { syntax: string; smsNumber: 290 };
}

export function getPackagePageModel(pkg: VerifiedPackage): PackagePageModel {
  return {
    title: `Gói ${pkg.code} Viettel`,
    facts: [
      { label: 'Giá', value: `${pkg.priceVnd.toLocaleString('vi-VN')}đ / ${pkg.durationDays} ngày` },
      { label: 'Dung lượng', value: pkg.dataAllowance ?? pkg.dataPerDay! },
      ...(pkg.dataAllowance && pkg.dataPerDay ? [{ label: 'Ưu đãi mỗi ngày', value: pkg.dataPerDay }] : []),
    ],
    benefits: pkg.benefits,
    eligibility: pkg.eligibility,
    sourceUrl: pkg.sourceUrl,
    updatedAt: pkg.updatedAt,
    priceValidUntil: pkg.priceValidUntil,
    ...(pkg.registration ? { registration: { syntax: pkg.registration.syntax, smsNumber: pkg.registration.smsNumber } } : {}),
  };
}
