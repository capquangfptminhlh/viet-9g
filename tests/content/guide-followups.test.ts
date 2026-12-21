import { describe, expect, it } from 'vitest';
import { articleInfo } from '../../src/lib/article-info';
import followups from '../../src/data/guide-followups.json';
import groups from '../../src/data/guide-reading-groups.json';
import { isPrimaryGuide } from '../../src/data/guide-redirects.mjs';

describe('Hướng dẫn liên quan', () => {
  it('keeps individual answer anchors, distinct questions and HTTPS sources', () => {
    expect(new Set(followups.map(x => x.id)).size).toBe(followups.length);
    expect(new Set(followups.map(x => x.question)).size).toBe(followups.length);
    for (const x of followups) {
      expect(isPrimaryGuide(x)).toBe(true);
      expect(x.sources.length).toBeGreaterThan(0);
      expect(x.sources.every(url => new URL(url).protocol === 'https:')).toBe(true);
      expect(x.answer.trim().length).toBeGreaterThan(80);
    }
  });
  it('links related guides without self-only lists or redirects', () => {
    for (const group of groups) {
      expect(new Set(group).size).toBeGreaterThan(1);
      expect(group.every(slug => isPrimaryGuide({slug}))).toBe(true);
    }
  });
  it('uses the monthly comparison guide for superseded sales copy', () => {
    const info = articleInfo({slug:'đăng-ký-mạng-viettel-tháng-ưu-đãi-khủng-nhất', data:{}, body:'Đại lý/CTV chính thức'});
    expect(info.guide?.answer).toContain('chu kỳ');
    expect(info.title).toContain('theo tháng');
  });
  it('recognizes an official hardware support URL without accepting lookalikes', () => {
    const source = 'https://www.tp-link.com/vn/support/faq/';
    const body = '[Nguồn](' + source + ') [Giả](https://www.tp-link.com.example.org/vn/)';
    expect(articleInfo({slug:'wifi', data:{}, body}).citations).toEqual([source]);
  });
});
