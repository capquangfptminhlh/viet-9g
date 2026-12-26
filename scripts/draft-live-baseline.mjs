// Public reads only. A failed observation holds review without disguising a valid local build.
import assert from 'node:assert/strict';

const site = 'https://www.tracuugoicuoc.com';
const sample = '/posts/cach-do-toc-do-4g-5g-viettel';
const urls = [sample, '/images/viettel-4g-speed-banner.jpg', '/robots.txt', '/sitemap-index.xml', '/sitemap-0.xml', '/rss.xml'];

export function assessBaseline(documents, canonical) {
  assert.equal(new URL(canonical).origin, site);
  const page = documents[sample];
  assert(page.includes('<h1>') && page.includes('src="'+urls[1]+'"'), 'Sample article or image missing');
  assert.equal(page.match(/<link\b[^>]*rel="canonical"[^>]*>/gi)?.length,1,'Sample canonical count');
  assert(page.includes('rel="canonical" href="'+site+sample+'"'), 'Unexpected sample canonical');
  assert(documents['/robots.txt'].includes(site+'/sitemap-index.xml'),'Sitemap not advertised');
  assert(documents['/sitemap-index.xml'].includes(site+'/sitemap-0.xml'),'Missing child sitemap');
  const list = (path, tag) => {
    const items = Array.from(documents[path].matchAll(new RegExp('<'+tag+'(?: [^>]*)?>([^<]+)</'+tag+'>','g')), m=>m[1].trim().replace(/\/$/, ''));
    assert(items.includes(site+sample), 'Existing article missing in '+path);
    assert(!items.includes(canonical), 'Candidate may already be live in '+path);
    return items.length;
  };
  return {sitemapEntries:list('/sitemap-0.xml','loc'),rssGuids:list('/rss.xml','guid')};
}

export async function observeLiveBaseline(canonical) {
  const documents = {}, http = {};
  const results = await Promise.allSettled(urls.map(async path => {
    // No PR-supplied host, path, credentials, headers or redirect destination.
    const response = await fetch(site+path, {redirect:'manual',signal:AbortSignal.timeout(12000)});
    http[path] = response.status;
    assert.equal(response.status,200,'Unexpected status for '+path);
    if (path === urls[1]) {
      const data = new Uint8Array(await response.arrayBuffer());
      assert(data.length>2 && data[0]===255 && data[1]===216, 'Invalid sample JPEG');
    } else documents[path]=await response.text();
  }));
  const observation = {observed_at:new Date().toISOString(), sample:site+sample, http};
  try {
    const failed = results.find(x=>x.status==='rejected');
    if (failed) throw failed.reason;
    return {...observation,...assessBaseline(documents,canonical),status:'VERIFIED'};
  } catch (err) {
    return {...observation,status:'HOLD',reason:err.message.split('\n')[0].slice(0,160)};
  }
}
