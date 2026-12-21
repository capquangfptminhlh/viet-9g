import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { getPackageRoutes } from '../../src/data/package-routes';
import { guideRedirects } from '../../src/data/guide-redirects.mjs';

describe('sitemap and canonical routing', () => {
  it('redirects the legacy sitemap URL to the generated Astro sitemap index', () => {
    const vercel = JSON.parse(fs.readFileSync(path.resolve('vercel.json'), 'utf8'));

    expect(vercel.redirects).toContainEqual({
      source: '/sitemap.xml',
      destination: '/sitemap-index.xml',
      permanent: true,
    });
  });

  it('does not ship the stale static sitemap inventory', () => {
    expect(fs.existsSync(path.resolve('public/sitemap.xml'))).toBe(false);
  });

  it('generates RSS from the current content collection instead of a stale static URL inventory', () => {
    expect(fs.existsSync(path.resolve('public/rss.xml'))).toBe(false);

    const rssEndpoint = fs.readFileSync(path.resolve('src/pages/rss.xml.ts'), 'utf8');
    expect(rssEndpoint).toContain("getCollection('posts')");
    expect(rssEndpoint).toContain('`/posts/${post.slug}`');
    expect(rssEndpoint).not.toContain('đăng-ký-sd135-viettel');
    expect(rssEndpoint).not.toContain('gói-cước-viettel-xem-tiktok-youtube-facebook-miễn-phí-data');
  });

  it('links the news archive directly to canonical no-trailing-slash post URLs', () => {
    const newsPage = fs.readFileSync(path.resolve('src/pages/tin-tuc.astro'), 'utf8');

    expect(newsPage).toContain('href={`/posts/${item.slug}`}');
    expect(newsPage).not.toContain('href={`/posts/${item.slug}/`}');
  });

  it('permanently consolidates known thin duplicate and migrated legacy routes and removes their source pages', () => {
    const vercel = JSON.parse(fs.readFileSync(path.resolve('vercel.json'), 'utf8'));
    const expected = [
      ['/posts/topic-b1-esim-5g-tuong-thich', '/posts/esim-5g-kich-hoat-quet-qr'],
      ['/posts/topic-b1-esim-kich-hoat-ket-noi', '/posts/esim-5g-kich-hoat-quet-qr'],
      ['/posts/topic-b1-esim-quet-qr-buoc-dau', '/posts/esim-5g-kich-hoat-quet-qr'],
      ['/posts/topic-b1-iphone-chon-4g-5g-volte', '/posts/cai-dat-4g-5g-volte-iphone-viettel'],
      ['/posts/topic-b1-roaming-nhat-che-do-mang', '/posts/viettel-roaming-nhat-ban-khong-co-mang'],
      ['/posts/topic-b1-roaming-bat-data-truoc-khi-di', '/posts/data-roaming-viettel-iphone-android'],
      ['/posts/topic-b1-iphone-data-roaming-duong-dan', '/posts/data-roaming-viettel-iphone-android'],
      ['/posts/topic-b1-android-data-roaming-duong-dan', '/posts/data-roaming-viettel-iphone-android'],
      ['/posts/topic-b1-roaming-khoi-dong-lai-may', '/posts/data-roaming-viettel-iphone-android'],
      ['/posts/gói-cước-viettel-xem-tiktok-youtube-facebook-miễn-phí-data', '/goi-cuoc/mang-xa-hoi'],
      ['/posts/hướng-dẫn-hủy-gói-cước-viettel-tránh-trừ-tiền-tự-động', '/posts/cach-huy-gia-han-4g-viettel'],
      ['/posts/đăng-ký-sd135-viettel', '/posts/dang-ky-sd135-viettel'],
      ['/posts/cách-đăng-ký-mạng-viettel-cho-sim-mới-kích-hoạt', '/posts/cach-dang-ky-mang-viettel-cho-sim-moi-kich-hoat'],
      ['/posts/lỗi-đăng-ký-4g-viettel-không-thành-công-và-cách-khắc-phục', '/posts/loi-dang-ky-4g-viettel-khong-thanh-cong-va-cach-khac-phuc'],
      ['/posts/dang-ky-sd70-viettel', '/posts/b4-review-05-a'],
    ];

    for (const [source, destination] of expected) {
      expect(vercel.redirects).toContainEqual({ source: encodeURI(source), destination, permanent: true });
      const markdown = path.resolve('src/content/posts', `${source.split('/').pop()}.md`);
      expect(fs.existsSync(markdown)).toBe(false);
    }
  });

  it('permanently consolidates GSC-discovered retired package URLs instead of leaving them as crawlable 404s', () => {
    const vercel = JSON.parse(fs.readFileSync(path.resolve('vercel.json'), 'utf8'));
    const expected = [
      ['/goi-cuoc/12mxh120', '/goi-cuoc/mang-xa-hoi'],
      ['/goi-cuoc/6mxh120', '/goi-cuoc/mang-xa-hoi'],
      ['/goi-cuoc/st5k', '/goi-cuoc'],
      ['/goi-cuoc/st70k', '/goi-cuoc'],
      ['/goi-cuoc/st90k', '/goi-cuoc'],
      ['/goi-cuoc/v150b', '/goi-cuoc/combo'],
      ['/goi-cuoc/v200b', '/goi-cuoc/combo'],
      ['/posts/đăng-ký-st5k-viettel', '/goi-cuoc'],
      ['/posts/đăng-ký-st90k-viettel', '/goi-cuoc'],
      ['/posts/đăng-ký-v200b-viettel', '/goi-cuoc/combo'],
    ];

    for (const [source, destination] of expected) {
      expect(vercel.redirects).toContainEqual({ source: encodeURI(source), destination, permanent: true });
    }
  });

  it('routes historical plan URLs directly to the primary guide for that exact code', () => {
    const { redirects } = JSON.parse(fs.readFileSync(path.resolve('vercel.json'), 'utf8'));
    const sources = new Set(redirects.map(({ source }) => source));
    const codes = ['5g135', '5g150', '5g160b', '5g180b', 'sd70', 'sd135', 'v90b', 'v120b', 'v160b', 'mxh100', 'mxh120', 'mxh150'];
    for (const code of codes) {
      const matches = redirects.filter(({ source }) => source === `/goi-cuoc/${code}`);
      expect(matches).toHaveLength(1);
      const [{ destination, permanent }] = matches;
      expect(permanent).toBe(true);
      expect(destination).toMatch(/^\/posts\/b4-review-\d{2}-a$/);
      expect(sources.has(destination)).toBe(false);
      expect(Object.hasOwn(guideRedirects, destination.slice('/posts/'.length))).toBe(false);
      const article = fs.readFileSync(path.resolve('src/content', destination.slice(1) + '.md'), 'utf8');
      expect(article).toMatch(new RegExp(`^title:.*\\b${code}\\b`, 'im'));
    }
    for (const { destination } of redirects) expect(sources.has(destination)).toBe(false);
  });

  it('never redirects a live package detail page', () => {
    const { redirects } = JSON.parse(fs.readFileSync(path.resolve('vercel.json'), 'utf8'));
    const active = getPackageRoutes(undefined, new Date('2026-12-21T07:00:00Z'));
    expect(active.length).toBeGreaterThan(0);
    const sources = new Set(redirects.map(({ source }) => source));
    for (const { id } of active) expect(sources.has(`/goi-cuoc/${id.toLowerCase()}`)).toBe(false);
  });

  it('keeps the migrated GSC support owners as ASCII canonical source files', () => {
    const migratedOwners = [
      'dang-ky-sd135-viettel.md',
      'cach-dang-ky-mang-viettel-cho-sim-moi-kich-hoat.md',
      'loi-dang-ky-4g-viettel-khong-thanh-cong-va-cach-khac-phuc.md',
    ];

    for (const file of migratedOwners) {
      expect(fs.existsSync(path.resolve('src/content/posts', file))).toBe(true);
    }
  });

  it('enables render-time normalization for Markdown internal links', () => {
    const config = fs.readFileSync(path.resolve('astro.config.mjs'), 'utf8');
    expect(config).toContain("import rehypeNormalizeInternalLinks from './src/markdown/rehype-normalize-internal-links.mjs';");
    expect(config).toContain('rehypePlugins: [rehypeNormalizeInternalLinks]');
  });

  it('links the package index directly to verified package canonical owners', () => {
    const packageIndex = fs.readFileSync(path.resolve('src/pages/goi-cuoc/index.astro'), 'utf8');
    expect(packageIndex).toContain("import { getPackageRoutes } from '../../data/package-routes';");
    expect(packageIndex).toContain('href={`/goi-cuoc/${pkg.id.toLowerCase()}`}');
  });
});
