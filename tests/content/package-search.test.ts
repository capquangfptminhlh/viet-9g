import { describe, expect, it } from 'vitest';
import { loadPackageCatalog } from '../../src/data/package-catalog';
import { getVerifiedPackages } from '../../src/data/verified-package';
import corpus from '../../src/data/guide-search-index.json';
import { guideSearch, plainText } from '../../src/lib/guide-search';
import { searchPackages } from '../../src/lib/package-search';

const plans = getVerifiedPackages(loadPackageCatalog(), new Date('2026-12-21T07:00:00Z'));
const find = guideSearch(corpus);
const codes = (q: string) => searchPackages(plans, q).map(p => p.code);

describe('Homepage package search', () => {
  it('uses exact codes and keeps the 5G family distinct from similarly named packages', () => {
    expect(plans).toHaveLength(38);
    for (const plan of plans) expect(codes(plan.code.toLowerCase())).toEqual([plan.code]);
    expect(codes('Gói SD90 Viettel')).toEqual(['SD90']);
    expect(codes('5g')).toEqual(plans.filter(p => p.code.includes('5G')).map(p => p.code));
    expect(codes('5G15')).toEqual([]);
    expect(codes('  ')).toHaveLength(plans.length);
  });

  it('matches Vietnamese currency with full numeric prices rather than parts of codes', () => {
    for (const query of ['5k','5 K','5 ngàn','5 nghìn','5000','5.000đ','5 000 VND']) {
      expect(codes(query), query).toEqual(['ST5K']);
    }
    for (const query of ['90.000đ','90k','90,000 VND','90.000 ₫']) expect(codes(query), query).toEqual(['SD90']);
    expect(codes('70k')).toEqual(['5G70']);
    expect(codes('1.080.000đ')).toEqual(['12SD90']);
  });

  it('combines duration and budget without suggesting a shorter pass', () => {
    expect(codes('1 tháng 70K')).toEqual([]);
    expect(codes('gói 4g viettel 1 tháng 70k')).toEqual([]);
    expect(codes('gói 4g viettel 90k tháng')).toEqual(['SD90']);
    expect(codes('30 ngay duoi 100k')).toEqual(['SD90']);
    expect(codes('1 tuần tối đa 40k')).toEqual(['ST30K','5G40']);
    expect(codes('đăng ký 4g viettel 1 ngày 5k')).toEqual(['ST5K']);
    expect(codes('1 tháng')).toEqual(codes('30 ngày'));
    expect(codes('3 ngày')).toEqual(plans.filter(p => p.durationDays === 3).map(p => p.code));
  });

  it('preserves the distinction between a daily data cap and a shared allowance', () => {
    expect(codes('500MB')).toEqual(['ST5K']);
    expect(codes('1,5 GB/ngày 30 ngày')).toEqual(['SD90']);
    expect(codes('6GB/ngày')).not.toContain('5G10');
    expect(codes('6GB/kỳ')).toEqual(['5G10','5G20']);
  });

  it('shows the intended guide for all tracked phrases, including questions without a package match', () => {
    const tracked = [
      ['đăng ký 4g viettel', '/goi-cuoc/data#giai-dap-2463'],
      ['4g viettel', '/goi-cuoc/data'],
      ['gói cước 4g viettel', '/goi-cuoc/data'],
      ['gói 4g viettel 1 ngày', '/posts/cách-đăng-ký-4g-viettel-1-ngày-siêu-tốc-giá-rẻ'],
      ['đăng ký 4g viettel 1 ngày 5k', '/goi-cuoc/st5k-1-ngay'],
      ['gói 4g viettel 1 tháng', '/goi-cuoc/data#tinh-so-ngay'],
      ['gói 4g viettel 1 tháng 70k', '/posts/goi-4g-viettel-50k-70k-mot-thang#giai-dap-2319'],
      ['gói 4g viettel 90k tháng', '/goi-cuoc/sd90'],
      ['gói 4g viettel không giới hạn dung lượng', '/posts/gói-cước-4g-viettel-không-giới-hạn-dung-lượng'],
      ['gói sd90 viettel', '/goi-cuoc/sd90'],
      ['kiểm tra dung lượng 4g viettel', '/posts/cú-pháp-kiểm-tra-dung-lượng-data-4g-viettel-còn-lại'],
      ['cách hủy gói 4g viettel', '/posts/cach-huy-gia-han-4g-viettel']
    ];
    for (const [q, path] of tracked) {
      expect(find(q)[0]?.path, q).toBe(path);
      expect(find(plainText(q))[0]?.path, q).toBe(path);
    }
    for (const n of [6,8,10,11]) expect(codes(tracked[n][0])).toEqual([]);
  });
});
