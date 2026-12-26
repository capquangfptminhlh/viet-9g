// Build the same Astro project and Cloudflare www files in isolation. No upload.
import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { appendFileSync, copyFileSync, mkdirSync, writeFileSync, mkdtempSync, readFileSync, rmSync, symlinkSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { observeLiveBaseline } from './draft-live-baseline.mjs';
import { draftDirectory, stageDraft } from './draft-candidate.mjs';

const arg = process.argv[2];
assert(arg && draftDirectory([arg + '/article.md']) === arg);
const root = process.cwd();
const temp = mkdtempSync(join(tmpdir(), 'editorial-preview-'));
const read = path => readFileSync(path, 'utf8');
const hash = path => createHash('sha256').update(readFileSync(path)).digest('hex');
const run = (cmd, args) => execFileSync(cmd, args, {stdio:'inherit'});
const origin = 'http://127.0.0.1:4387';
const { chromium } = createRequire(import.meta.url)(join(execFileSync('npm', ['root','-g'], {encoding:'utf8'}).trim(), 'playwright'));
let server, browser;
try {
  run('git', ['checkout-index','--all','--prefix=' + temp + '/']);
  symlinkSync(join(root,'node_modules'), join(temp,'node_modules'), 'dir');
  process.chdir(temp);
  const { slug, path, canonical, image } = stageDraft(arg);
  console.log('DRAFT_ONLY', slug, process.env.PR_HEAD_SHA, 'publication HOLD');
  run('npm', ['run','build']);
  run('node', ['scripts/verify-latest-editorial-links.mjs']);
  run('node', ['scripts/prepare-pages.mjs', 'qa-pages']);
  const www = 'qa-pages/www';
  const html = www + path + '.html';
  assert.equal(hash(html), hash('dist' + path + '/index.html'));
  assert.equal(hash(www + image), hash(arg + '/illustration.svg'));
  assert.equal(read(www + '/sitemap-0.xml').split('<loc>' + canonical + '</loc>').length, 2);
  assert.equal(read(www + '/rss.xml').split('<link>' + canonical + '</link>').length, 2);
  const links = [...read(arg + '/article.md').matchAll(/\]\((\/(?!\/)[^\s)]+)\)/g)];
  for (const [,href] of links) {
    const local = decodeURIComponent(new URL(href,origin).pathname);
    assert(!local.split('/').includes('..'));
    read(www + (local === '/' ? '/index' : local) + '.html');
  }
  server = spawn('node_modules/.bin/astro', ['preview','--host','127.0.0.1','--port','4387'], {stdio:'inherit'});
  for (let n=0; n<60; n++) {
    assert.equal(server.exitCode, null, 'Astro preview stopped');
    if (await fetch(origin + path).then(r=>r.ok,()=>false)) break;
    await delay(500);
  }
  browser = await chromium.launch({headless:true});
  const records = [];
  for (const width of [390,1280]) {
    const page = await browser.newPage({viewport:{width,height:844}});
    await page.route('**/*', route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
    const response = await page.goto(origin + path);
    assert.equal(response.status(), 200);
    assert.equal(await page.locator('h1').count(),1);
    assert((await page.locator('h1').innerText()).trim());
    assert(await page.locator('meta[name="description"]').getAttribute('content'));
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'),canonical);
    assert.equal(await page.locator('meta[name="robots"][content*="noindex" i]').count(),0);
    assert(await page.locator('script[type="application/ld+json"]').count());
    const cta = page.locator('a[href="/goi-cuoc"]').filter({hasText:'Xem danh mục gói'}).first();
    const checkImage = async selector => {
      const img = page.locator(selector);
      assert.equal(await img.count(),1);
      await img.scrollIntoViewIfNeeded({timeout:5000});
      const box = await img.evaluate(async el => {
        await document.fonts.ready;
        await el.decode();
        const {width:w,height:h} = el.getBoundingClientRect();
        return {w,h,fit:getComputedStyle(el).objectFit,overflow:document.documentElement.scrollWidth-innerWidth,
          ratio:el.naturalWidth/el.naturalHeight};
      });
      assert(box.w>0 && box.h>0 && box.overflow<=0);
      assert(box.fit==='contain' || Math.abs(box.w/box.h-box.ratio)<0.02, 'Image may crop');
      return box;
    };
    const hero = await checkImage('img[src="'+image+'"]');
    const height = (await cta.boundingBox())?.height;
    assert(height>=48, 'Article CTA below 48px');
    await page.goto(origin + '/tin-tuc');
    const card = page.locator('#guide-cards a[href="'+path+'"]');
    if (!await card.isVisible()) await page.locator('#guide-query').fill(await card.locator('h3').textContent());
    const thumbnail = await checkImage('#guide-cards a[href="'+path+'"] img[src="'+image+'"]');
    records.push({width,hero,thumbnail,ctaHeight:height});
    await page.close();
  }
  const baseline = await observeLiveBaseline(canonical);
  console.log('LIVE_BASELINE', JSON.stringify(baseline));
  const evidence = {baseline,head:process.env.PR_HEAD_SHA,canonical,markdown:hash(arg+'/article.md'),html:hash(html),
    svg:hash(www+image),internalLinks:links.length,records,publication:'HOLD'};
  // Keep a portable, allowlisted copy of the actual candidate, never a deploy bundle.
  const out = join(root, '.website-os/out/draft-review');
  mkdirSync(join(out,'images/guides'), {recursive:true});
  const files = {
    'article.html': html,
    'template.html': www + '/posts/cach-do-toc-do-4g-5g-viettel.html',
    'listing.html': www + '/tin-tuc.html',
    'sitemap.xml': www + '/sitemap-0.xml',
    'rss.xml': www + '/rss.xml',
    [image.slice(1)]: www + image,
  };
  const hashes = {};
  for (const [name, source] of Object.entries(files)) {
    const dest = join(out,name);
    copyFileSync(source,dest);
    hashes[name] = hash(dest);
    assert.equal(hashes[name],hash(source));
  }
  writeFileSync(join(out,'review.json'),JSON.stringify({
    ...evidence, hashes, observed_at:new Date().toISOString(), scope:'DRAFT_ONLY',
  },null,2)+'\n');
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT,'draft=true\n');
  console.log('DRAFT_QA_PASS', JSON.stringify(evidence));
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY,
    '\n### Draft preview only · publication HOLD\n\n    '+JSON.stringify(evidence)+'\n\nK0 ownership, editorial approval, central checks and live deployment remain separate.\n');
} finally {
  server?.kill();
  await browser?.close();
  process.chdir(root);
  rmSync(temp,{recursive:true,force:true});
}
