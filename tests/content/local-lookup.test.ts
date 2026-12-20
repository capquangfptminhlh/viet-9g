import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';

const page = readFileSync('src/data/tra-cuu-dia-phuong.html', 'utf8');
const raw = page.match(/<script type="application\/json" id="vn-data">([\s\S]+?)<\/script>/)?.[1];
if (!raw) throw new Error('Missing local lookup data');
type Province = [label: string, anchor: string];
type Place = [label: string, code: string, type: number, formerProvince: string];
const [provinces, places]: [Record<string, Province>, Place[]] = JSON.parse(raw);

// Exercise the exact inline code, without a second copy of the parser in tests.
const source = page.match(/<script>\s*\(\(\)=>\{([\s\S]+?)\n const advice=/)?.[1];
const readHash = page.match(/function readQuestion\(hash\)\{[\s\S]+?\n \}/)?.[0];
if (!source || !readHash) throw new Error('Missing local question helpers');
type Match = { c: string; label: string };
const { parseLocalQuestion, lookup, readQuestion } = runInNewContext(
  source + '\n' + readHash + '\n;({ parseLocalQuestion, lookup, readQuestion })',
  {document: {querySelector: () => ({querySelector: () => ({textContent: raw, maxLength: 110})})}},
) as {
  parseLocalQuestion: (input: string) => {place: string; need: string; code: string};
  lookup: (input: string) => {matches: Match[]; selected: Match | null};
  readQuestion: (hash: string) => string;
};

describe('Local lookup table dated 18 December 2026', () => {
  it('keeps historical names separate and resolves every entry to a current province', () => {
    expect(Object.keys(provinces)).toHaveLength(34);
    expect(places).toHaveLength(4164);
    expect([0, 1, 2, 3, 4].map(type => places.filter(r => r[2] === type).length))
      .toEqual([34, 63, 696, 3321, 50]);
    expect(places.every(([name, code]) => name.trim() && Object.hasOwn(provinces, code))).toBe(true);
    for (const [name, kind, target] of [
      ['Tỉnh Hà Giang', 1, 'tuyen-quang'],
      ['Thành phố Phú Quốc', 2, 'an-giang'],
      ['Quận 2', 4, 'ho-chi-minh'],
    ] as const) {
      const row = places.find(r => r[0] === name && r[2] === kind);
      expect(row && provinces[row[1]][1]).toBe(target);
    }
  });

  it('offers a unique, accessible section per province even without JavaScript', () => {
    const targets = Object.values(provinces).map(([, slug]) => slug);
    expect(new Set(targets).size).toBe(34);
    for (const anchor of targets) {
      expect(page).toContain('href="#' + anchor + '"');
      expect(page.split('id="' + anchor + '"')).toHaveLength(2);
    }
    expect(page).toContain('<noscript>');
    expect(page).not.toContain('\uFFFD');
    expect(page).toContain('Copyright (c) 2021 Thang Le Quoc');
    expect(page).toContain('Vùng phủ sóng, tốc độ và gói áp dụng cho từng SIM cần được kiểm tra riêng.');
  });

  it('keeps the search in the browser, without collecting phone numbers or OTPs', () => {
    expect(page).toMatch(/<input type="search" id="vn-query"/);
    expect(page).not.toMatch(/<form[^>]*\baction=|<input[^>]*\bname=|<script[^>]*\bsrc=/i);
    expect(page).not.toMatch(/\b(fetch|sendBeacon|XMLHttpRequest|localStorage|sessionStorage)\b/);
  });

  it('keeps all qualified local names searchable, including former provinces', () => {
    const missing = places.filter(([label, code, type, former]) => {
      const region = former || provinces[code][0].replace(/^(Thành phố|Tỉnh) /, '');
      const place = type < 2 || label.startsWith('Tỉnh ') ? label : label + ', ' + region;
      const result = lookup(place);
      return !result.matches.some(r => r.c === code && r.label === label)
        || (result.selected && result.selected.c !== code);
    });
    expect(missing).toEqual([]);
    expect(lookup('Phường Sài Gòn, TP.HCM').selected?.label).toBe('Phường Sài Gòn');
    expect(lookup('Hà Tây').selected).toBeNull();
    expect(lookup('Ha Giang').selected?.c).toBe('08');
    expect(lookup('Q2 TP.HCM').selected?.c).toBe('79');
  });

  it('reads full questions and preserves accented names, partial input and package codes', () => {
    const query = 'ở Hà Giang làm sao biết SIM đăng ký được sd150 Viettel?';
    expect(parseLocalQuestion(readQuestion('#q=' + encodeURIComponent(query))))
      .toEqual({place:'Hà Giang',need:'sim',code:'SD150'});
    expect(parseLocalQuestion('đi Di Linh một ngày dùng gói Viettel nào'))
      .toEqual({place:'Di Linh',need:'short',code:''});
    expect(parseLocalQuestion('doi esim viettel o dau gan Ha Noi'))
      .toEqual({place:'Ha Noi',need:'esim',code:''});
    for (const place of ['Ô Môn', 'Di Linh', 'SIM Viettel ở Hà Nội']) {
      expect(parseLocalQuestion(place)).toEqual({place,need:'',code:''});
    }
    for (const hash of ['#ha-noi', '#q=%E0', '#q=%3Cscript%3E', '#q=' + 'x'.repeat(111)]) {
      expect(readQuestion(hash)).toBe('');
    }
  });
});
