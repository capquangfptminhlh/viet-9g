import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { getPackageRoutes } from '../../src/data/package-routes';
import PackageCard from '../../src/components/PackageCard';
import DynamicPostPage from '../../src/components/DynamicPostPage';

it('renders GB/290 as a separate dealer action on every December card and landing page', () => {
  const packages = getPackageRoutes(undefined, new Date('2026-12-18T03:00:00Z'));
  expect(packages).toHaveLength(38);
  for (const pkg of packages) {
    expect(pkg.registration).toBeUndefined();
    const card = renderToStaticMarkup(createElement(PackageCard, {
      pkg, onSelect: () => {}, onOpenDetails: () => {},
    }));
    const detail = renderToStaticMarkup(createElement(DynamicPostPage, { pkg }));
    for (const html of [card, detail]) {
      expect(html.match(/href="sms:[^"]+"/g), pkg.code).toEqual(['href="sms:290?body=' + pkg.code + '%20GB"']);
      expect(html).toContain(pkg.code + ' GB gửi 290');
      expect(html).toContain('đại lý');
      expect(html).not.toContain('Cú pháp được nêu trong nguồn');
    }
    expect(card).toContain('href="/goi-cuoc/' + pkg.id + '"');
  }
}, 30000);
