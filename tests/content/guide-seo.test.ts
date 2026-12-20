import { describe, it, expect } from 'vitest';
import { articleInfo } from '../../src/lib/article-info';
import { resolveGuideLink } from '../../src/lib/guide-links';

describe('Guide metadata and navigation', () => {
  it('accepts the government newspaper by exact hostname only', () => {
    const urls = ['https://baochinhphu.vn/article.htm', 'https://fakebaochinhphu.vn/post',
      'https://baochinhphu.vn.example.org/post', 'https://user@baochinhphu.vn/post',
      'https://other.baochinhphu.vn/post', 'https://baochinhphu.vn/'];
    const body = urls.map(url => '[Nguồn](' + url + ')').join('\n');
    expect(articleInfo({slug:'news', body, data:{}}).citations).toEqual([urls[0]]);
  });
  it('keeps live detail links and routes missing ones to their group', () => {
    const path = '/goi-cuoc/sd70?ref=guide#help';
    expect(resolveGuideLink(path, new Set(['sd70']))).toBe(path);
    expect(resolveGuideLink(path, new Set())).toBe('/goi-cuoc/data?ref=guide#help');
    expect(resolveGuideLink('https://tracuugoicuoc.com/goi-cuoc/v90b/', new Set())).toBe('/goi-cuoc/combo');
    expect(resolveGuideLink('/posts/cach-kiem-tra-dung-luong-data-viettel-con-lai',new Set())).toContain('/posts/cú-pháp');
  });
  it('leaves third party links, fragments and SMS actions untouched', () => {
    for (const path of ['https://example.com/goi-cuoc/sd70','//example.com/goi-cuoc/sd70','#section','sms:290','/bad%XY']) {
      expect(resolveGuideLink(path,new Set())).toBe(path);
    }
  });
  it('does not treat images or lookalike domains as citations', () => {
    const body = '# Kiểm tra data\n[1](https://viettel.vn/news) [2](https://viettel.vn/news) ![3](https://viettel.vn/img) [4](https://fakeviettel.vn/x)';
    const item = articleInfo({slug:'test',body,data:{}});
    expect(item.citations).toEqual(['https://viettel.vn/news']);
    expect(item.title).toBe('Kiểm tra data');
  });
  it('recognizes incomplete metadata and suppresses superseded content', () => {
    expect(articleInfo({slug:'test',body:'---\ntitle: aaa',data:{}}).incomplete).toBe(true);
    const entry = {slug:'cú-pháp-kiểm-tra-dung-lượng-data-4g-viettel-còn-lại',body:'Đại lý chính thức [1](https://viettel.vn/old)',data:{}};
    expect(articleInfo(entry).guide?.steps.length).toBeGreaterThan(0);
    expect(articleInfo(entry).citations).toEqual([]);
    expect(articleInfo({...entry, body:'# Bài đã sửa'}).guide).toBeUndefined();
  });
});
