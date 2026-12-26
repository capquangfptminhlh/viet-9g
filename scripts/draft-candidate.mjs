import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

export function draftDirectory(paths) {
  const dirs = new Set();
  for (const path of paths) {
    if (!path.startsWith('docs/editorial-drafts/')) continue;
    const match = path.match(/^(docs\/editorial-drafts\/\d{4}-\d\d-\d\d-(?:07|13|20))\//);
    assert(match, 'Unexpected draft directory');
    dirs.add(match[1]);
  }
  assert(dirs.size <= 1, 'Inspect only one scheduled draft per PR');
  return [...dirs][0];
}

export function candidate(article, research) {
  const front = article.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  assert(front, 'Draft needs YAML front matter');
  const owners = [...research.matchAll(/canonical đề xuất:\s*(?:https:\/\/www\.tracuugoicuoc\.com)?\/posts\/([a-z0-9]+(?:-[a-z0-9]+)*)(?=\s|$|\.(?:md)?(?:\s|$))/giu)];
  assert.equal(owners.length, 1, 'Specify one Canonical đề xuất: /posts/<slug> in research.md');
  const slug = owners[0][1];
  assert.match(slug, /^[a-z0-9-]+$/);
  const image = '/images/guides/' + slug + '.svg';
  const meta = front[1];
  assert.match(meta, /^title: +\S/m);
  assert.match(meta, /^description: +\S/m);
  assert.match(meta, /^date: +\d{4}-\d{2}-\d{2}\s*$/m);
  assert(meta.split(/\r?\n/).includes('illustration: ' + image), 'Set illustration: ' + image);
  const path = '/posts/' + slug;
  return { slug, image, path, canonical: 'https://www.tracuugoicuoc.com' + path };
}

// The caller supplies a disposable checkout. Never replace a published file.
export function stageDraft(dir) {
  const read = name => readFileSync(dir + '/' + name, 'utf8');
  const article = read('article.md');
  const info = candidate(article, read('research.md'));
  const svg = read('illustration.svg');
  assert(/^\s*<svg\s/.test(svg) && !/<(?:script|foreignObject)\b|\bon\w+\s*=|<!DOCTYPE/i.test(svg), 'Expected static SVG');
  mkdirSync('public/images/guides', {recursive:true});
  writeFileSync('src/content' + info.path + '.md', article, {flag:'wx'});
  writeFileSync('public' + info.image, svg, {flag:'wx'});
  return info;
}
