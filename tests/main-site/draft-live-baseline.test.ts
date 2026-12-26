import { expect, it } from 'vitest';
import { assessBaseline } from '../../scripts/draft-live-baseline.mjs';

const origin = 'https://www.tracuugoicuoc.com';
const path = '/posts/cach-do-toc-do-4g-5g-viettel';
const canonical = origin+'/posts/candidate';
const pages = {
  [path]: '<link rel="canonical" href="'+origin+path+'"><h1>Title</h1><img src="/images/viettel-4g-speed-banner.jpg">',
  '/robots.txt': 'Sitemap: '+origin+'/sitemap-index.xml',
  '/sitemap-index.xml': '<loc>'+origin+'/sitemap-0.xml</loc>',
  '/sitemap-0.xml': '<loc>'+origin+path+'</loc>',
  '/rss.xml': '<guid isPermaLink="true">'+origin+path+'</guid>',
};
it('requires the live template in the feed and sitemap', () => {
  expect(assessBaseline(pages,canonical)).toEqual({sitemapEntries:1,rssGuids:1});
  expect(()=>assessBaseline({...pages,'/rss.xml':'<html>error</html>'},canonical)).toThrow();
});
it('holds duplicate and off-domain candidates', () => {
  expect(()=>assessBaseline({...pages,'/sitemap-0.xml':pages['/sitemap-0.xml']+'<loc>'+canonical+'/</loc>'},canonical)).toThrow();
  expect(()=>assessBaseline(pages,'https://example.invalid/posts/a')).toThrow();
});
