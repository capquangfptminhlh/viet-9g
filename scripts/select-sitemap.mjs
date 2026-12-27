import assert from 'node:assert/strict';

// Select complete entries from the locally generated Astro XML. Do not re-create
// loc, lastmod or namespace declarations. Retired paths drop out automatically.
export function selectSitemap(xml, paths) {
  const keep = new Set(paths);
  assert(keep.size > 0 && keep.size === paths.length, 'Empty or duplicate path list');
  for (const path of keep) {
    assert(/^\/(?!\/)[^?#\s]*$/.test(path), 'Invalid path');
  }

  const found = new Set();
  let entries = 0;
  const result = xml.replace(/<url>[\s\S]*?<\/url>/g, entry => {
    entries++;
    const loc = entry.match(/<loc>([^<]+)<\/loc>/)?.[1];
    assert(loc, 'Missing sitemap URL');
    const url = new URL(loc);
    assert(url.origin === 'https://www.tracuugoicuoc.com' && !url.search && !url.hash, 'Invalid canonical URL');
    if (!keep.has(url.pathname)) return '';
    assert(!found.has(url.pathname), 'Duplicate canonical URL');
    found.add(url.pathname);
    return entry;
  });
  assert(entries && entries === xml.split('<loc>').length - 1, 'Unexpected sitemap format');
  return found.size ? result : null;
}
