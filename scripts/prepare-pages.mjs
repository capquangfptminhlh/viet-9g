// Run from the root of the Astro project after its checks and build.
import { guideRedirects } from '../src/data/guide-redirects.mjs';
import assert from 'node:assert/strict';
import { selectSitemap } from './select-sitemap.mjs';
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve, sep } from 'node:path';

const out = resolve(process.argv[2] || 'build/cloudflare');
assert(!existsSync(out), 'Use a new, empty output path for each build.');
const website = join(out, 'www');
const apex = join(out, 'apex');
const conf = JSON.parse(readFileSync('vercel.json', 'utf8'));
assert(conf.trailingSlash === false && conf.cleanUrls === true);
assert(Object.keys(conf).every(k => ['cleanUrls','trailingSlash','redirects','buildCommand'].includes(k)), 'Check new routing options');
const files = new Set();
for (const entry of readdirSync('dist', {recursive:true, withFileTypes:true})) {
  if (entry.isDirectory()) continue;
  assert(entry.isFile(), 'Unexpected special file');
  const source = join(entry.parentPath, entry.name);
  const rel = source.slice('dist'.length + 1).split(sep).join('/');
  if (rel === 'CNAME') continue;
  assert(!/(^|\/)\.|(^|\/)(_worker\.js|_redirects|_headers|_routes\.json)$|\.(?:pem|key|env|map)$/i.test(rel), 'Unexpected public file ' + rel);
  // Pages serves /item for item.html, but /item/ for item/index.html.
  const target = rel.replace(/\/index\.html$/, '.html');
  assert(!files.has(target), 'Duplicate asset: ' + target);
  files.add(target);
  const dest = join(website, target);
  mkdirSync(dirname(dest), { recursive:true });
  copyFileSync(source, dest);
}
assert(files.has('index.html') && files.has('404.html'));
const rules = new Map();
for (const [from, to] of Object.entries(guideRedirects)) {
  const source = '/posts/' + from;
  const target = '/posts/' + to;
  assert(!files.has(source.slice(1) + '.html') && files.has(target.slice(1) + '.html'), 'Invalid guide redirect ' + source);
  for (const path of [source, source + '/']) rules.set(path, target + ' 308');
}
for (const {source, destination, permanent} of conf.redirects) {
  assert(permanent === true);
  assert([source,destination].every(s => /^\/(?!\/)[^\s?#*:]+$/u.test(s)));
  // Never mask a reactivated package or send a retired URL through another redirect.
  const oldPath = decodeURIComponent(source.slice(1));
  assert(!files.has(oldPath) && !files.has(oldPath + '.html'), 'Redirect shadows a page ' + source);
  assert(files.has(destination.slice(1)) || files.has(destination.slice(1) + '.html'), 'Missing ' + destination);
  for (const path of [source, source + '/']) {
    assert(!rules.has(path) && path !== destination);
    rules.set(path, destination + ' 308');
  }
}
const sitemap = readFileSync('dist/sitemap-0.xml', 'utf8');
const slugs = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]));
for (const url of slugs) {
  assert.equal(url.origin, 'https://www.tracuugoicuoc.com');
  const path = url.pathname;
  assert(!rules.has(path), 'Redirect conflicts with sitemap ' + path);
  assert(files.has(path === '/' ? 'index.html' : decodeURIComponent(path.slice(1)) + '.html'), 'Missing URL ' + path);
}
// A stable reporting group in Search Console. New pages stay in the primary sitemap.
const group = 'sitemap-20261227';
assert(!files.has(group + '.xml'), 'Sitemap name collision');
const paths = readFileSync(join('data', group + '.txt'), 'utf8').trim().split(/\r?\n/);
const selected = selectSitemap(sitemap, paths);
if (selected) {
  writeFileSync(join(website, group + '.xml'), selected);
  files.add(group + '.xml');
}
writeFileSync(join(website, '_redirects'), [...rules].map(([a,b]) => a + ' ' + b + '\n').join(''));
writeFileSync(join(website, '_headers'), 'https://:project.pages.dev/*\n  X-Robots-Tag: noindex\nhttps://:version.:project.pages.dev/*\n  X-Robots-Tag: noindex\n');
mkdirSync(apex, {recursive:true});
writeFileSync(join(apex, '_redirects'), '/* https://www.tracuugoicuoc.com/:splat 308\n');
writeFileSync(join(apex, '404.html'), '<!doctype html><meta charset="utf-8"><title>Tra cứu gói cước</title><a href="https://www.tracuugoicuoc.com/">Tra cứu gói cước</a>');
console.log({canonical:slugs.length, files:files.size, redirects:rules.size, out});
