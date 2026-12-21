import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import PackageHub from '../../src/components/PackageHub';
import { getPackageHub, groupPackagesForHub, type PackageHubSlug } from '../../src/data/package-hubs';
import { getPackageRoutes } from '../../src/data/package-routes';
import { reviewedBasis } from '../../src/lib/reviewed-cost';

const active = getPackageRoutes(undefined, new Date('2026-12-21T07:00:00Z'));

function renderHub(slug: PackageHubSlug, plans = active) {
  const hub = getPackageHub(slug)!;
  return renderToStaticMarkup(createElement(PackageHub, { hub, packages: groupPackagesForHub(hub, plans) }));
}

describe('4G data guide', () => {
  it('links an actual price and allowance for each exact period before the table', () => {
    const html = renderHub('data');
    const intro = html.split('<table')[0];
    expect(intro).toContain('Gói cước 4G Viettel');
    expect(intro).toContain('Cách đăng ký 4G Viettel qua tin nhắn');
    expect(intro).toContain('href="#tinh-so-ngay"');
    expect(intro).toContain('href="/goi-cuoc#theo-data"');
    expect(intro).toContain('href="#giai-dap-2463"');
    expect(intro).toContain('id="bang-goi-data"');
    expect(html).not.toContain('href="sms:');
    for (const days of [1, 7, 30]) {
      const cheapest = active.filter(p => p.category === 'data' && p.durationDays === days && reviewedBasis(p))
        .sort((a, b) => a.priceVnd - b.priceVnd)[0];
      const card = intro.split('href="/goi-cuoc#ky-' + days + '-ngay"')[1].split('</li>')[0];
      expect(card).toContain('href="/goi-cuoc/' + cheapest.id + '"');
      expect(card).toContain(cheapest.code);
      expect(card).toContain(cheapest.priceVnd.toLocaleString('vi-VN'));
      expect(card).toContain(cheapest.dataPerDay ?? cheapest.dataAllowance + ' cả kỳ');
    }
  });

  it('omits unavailable periods, empty catalogs and non-data hubs', () => {
    const weekly = renderHub('data', active.filter(p => p.durationDays === 7));
    expect(weekly).toContain('#ky-7-ngay');
    expect(weekly).not.toContain('#ky-1-ngay');
    expect(weekly).not.toContain('#ky-30-ngay');
    const empty = renderHub('data', []);
    expect(empty).toContain('đang chờ xác minh');
    for (const html of [empty, renderHub('combo')]) {
      expect(html).not.toContain('id="chon-ky"');
      expect(html).not.toContain('#tinh-so-ngay');
      expect(html).not.toContain('id="bang-goi-data"');
    }
  });
});
