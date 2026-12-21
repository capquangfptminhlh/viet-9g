import type { VerifiedPackage } from './verified-package';

const singleDay = 'cách-đăng-ký-4g-viettel-1-ngày-siêu-tốc-giá-rẻ';

export const GUIDE_LINKS: Record<string, string[]> = {
  'đăng-ký-mạng-viettel-tháng-ưu-đãi-khủng-nhất': ['sd90', 'sd100', 'sd120', 'sd150'],
  'gói-combo-viettel-data-thoại-rẻ-nhất': ['c150s', '5g280b'],
  'gói-cước-4g-viettel-không-giới-hạn-dung-lượng': ['sd120', 'sd150'],
  [singleDay]: ['st5k-1-ngay', '5g10'],
  'gói-4g-viettel-rẻ-nhất-cho-học-sinh-sinh-viên': ['sd90', 'sd100'],
  'cach-dang-ky-mang-viettel-cho-sim-moi-kich-hoat': ['sd90', 'sd120'],
  'cú-pháp-kiểm-tra-dung-lượng-data-4g-viettel-còn-lại': ['sd100', 'sd120'],
  'cach-kiem-tra-tai-khoan-chinh': ['v120b', 'sd120'],
  'cach-huy-gia-han-4g-viettel': ['v120b', 'mxh120'],
};

export type GuidePackageLink = {
  href: string;
  label: string;
};

/** Returns only editorial package links backed by the supplied verified package list. */
export function getGuidePackageLinks(slug: string, verifiedPackages: VerifiedPackage[]): GuidePackageLink[] {
  const packagesById = new Map(verifiedPackages.map((pkg) => [pkg.id, pkg]));

  return (Object.hasOwn(GUIDE_LINKS, slug) ? GUIDE_LINKS[slug] : []).flatMap((id) => {
    const pkg = packagesById.get(id);
    return pkg && (slug !== singleDay || pkg.durationDays === 1) ? [{ href: `/goi-cuoc/${id}`, label: pkg.name }] : [];
  });
}

const localDay = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' });

/** A direct Viettel citation must match a current offer checked on the same Vietnamese calendar day. */
export function citesCurrentOffers(
  body: string,
  reviewed: Date | undefined,
  offers: readonly VerifiedPackage[],
): boolean {
  if (!reviewed || !Number.isFinite(reviewed.getTime())) return false;
  const urls = [...body.matchAll(/\]\((https:\/\/www\.viettel\.vn\/vx\/di-dong\/goi-data\/[A-Z0-9]+)\)/g)];
  const date = localDay.format(reviewed);
  return urls.length > 0 && urls.every(([, url]) => offers.some(pkg =>
    pkg.sourceUrl === url && localDay.format(new Date(pkg.updatedAt)) === date
  ));
}
