import { it, expect } from 'vitest';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

it('checks Unicode guide paths, exact sitemap identity and the one-article rule', () => {
  const cwd = mkdtempSync(join(tmpdir(), 'guide-release-'));
  const git = (...args: string[]) => execFileSync('git', args, {cwd, encoding:'utf8'}).trim();
  const slug = 'đăng-ký-gói';
  const env = {...process.env, PR_BASE_SHA: '', PR_HEAD_SHA: ''};
  const check = () => execFileSync(process.execPath, [resolve('scripts/verify-article-release.mjs')], {cwd, env, encoding:'utf8', stdio:'pipe'});
  const path = '/posts/' + slug;
  const canonical = 'https://www.tracuugoicuoc.com/posts/' + encodeURIComponent(slug);
  const put = (file: string, text: string) => writeFileSync(join(cwd,file), text);
  try {
    for (const dir of ['.website-os/evidence','src/content/posts','dist/posts','dist/tin-tuc']) mkdirSync(join(cwd,dir),{recursive:true});
    git('init','-q');
    git('config','user.name','Integration test');
    git('config','user.email','test@example.invalid');
    git('commit','-qm','base','--allow-empty');
    env.PR_BASE_SHA = git('rev-parse','HEAD');
    put('src/content/posts/'+slug+'.md','fixture '.repeat(255));
    git('add','src'); git('commit','-qm','unicode');
    env.PR_HEAD_SHA = git('rev-parse','HEAD');
    expect(check).toThrow(/record missing/);
    put('.website-os/evidence/editorial-decision-record.yml', [
      'decision: PASS','scope: ARTICLE_MAINTENANCE','existing_template_mobile_verified: true',
      'canonical_url: '+canonical,'source_references:','  - https://example.invalid/article'
    ].join('\n'));
    put('dist'+path+'.html','<meta name="description" content="fixture"><link rel="canonical" href="'+canonical+'"><h1>Fixture</h1>');
    put('dist/tin-tuc/index.html',path);
    put('dist/sitemap.xml','<loc>'+canonical+'-other</loc>');
    expect(check).toThrow(/missing in sitemap/);
    put('dist/sitemap.xml','<loc>'+canonical+'</loc>');
    expect(check()).toContain('one substantive article');
    put('src/content/posts/b.md','second');
    git('add','src'); git('commit','-qm','two');
    env.PR_HEAD_SHA=git('rev-parse','HEAD');
    expect(check).toThrow(/only one reviewed article/);
  } finally {
    rmSync(cwd, {recursive:true, force:true});
  }
}, 60000);
