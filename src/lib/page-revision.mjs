/** Only accept recorded dates. File timestamps and build time are not editorial evidence.
 * @param {...(string | undefined)} dates
 */
export function latestRevision(...dates) {
  let latest;
  for (const value of dates) {
    if (value === undefined) continue;
    const time = Date.parse(value);
    if (!/^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z)?$/.test(value) ||
        !Number.isFinite(time) || new Date(time).toISOString().slice(0, 10) !== value.slice(0, 10)) {
      throw new Error('Invalid page revision date: ' + value);
    }
    if (!latest || time > Date.parse(latest)) latest = value;
  }
  return latest;
}

/** Validate the static BaseLayout output, never links or dates quoted in the article body.
 * @param {{url: string}} item
 * @param {string} html
 */
export function sitemapEntry(item, html) {
  const head = html.split('</head>', 1)[0];
  const canonicals = [...head.matchAll(/<link\s+rel="canonical"\s+href="([^"]+)"/g)];
  const robots = head.match(/<meta\s+name="robots"\s+content="([^"]+)"/i)?.[1];
  if (canonicals.length !== 1 || new URL(canonicals[0][1]).href !== new URL(item.url).href ||
      !robots || /\b(?:noindex|none)\b/i.test(robots)) {
    throw new Error('Non-canonical or blocked sitemap page: ' + item.url);
  }
  const date = head.match(/<meta\s+property="article:modified_time"\s+content="([^"]+)"/)?.[1];
  const lastmod = latestRevision(date);
  return lastmod ? { ...item, lastmod } : item;
}
