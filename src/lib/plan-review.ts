import { createHash } from 'node:crypto';
import raw from '../../data/package-catalog.v1.json?raw';
import review from '../data/plan-source-review.json';
import type { VerifiedPackage } from '../data/verified-package';

export const reviewedCatalog = createHash('sha256').update(raw.replaceAll('\r\n','\n')).digest('hex') === review.catalog;

export function hasCurrentReview(slug: string, sources: string[], offers: VerifiedPackage[]) {
  const guide = review.guides.find(x => x.slug === slug);
  if (!reviewedCatalog || !guide?.codes.length) return false;
  const urls = sources.filter(s=>s.includes('/goi-data/'));
  return urls.length === guide.codes.length && guide.codes.every(code => {
    const pkg = offers.find(x=>x.code===code);
    return pkg && urls.includes(pkg.sourceUrl) && review.checks.some(c=>c.url===pkg.sourceUrl && c.verified);
  });
}
