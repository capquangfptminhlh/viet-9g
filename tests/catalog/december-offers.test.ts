import { expect, describe, it } from 'vitest';
import { loadPackageCatalog } from '../../src/data/package-catalog';
import { getVerifiedPackages } from '../../src/data/verified-package';
import { parsePackageCatalog } from '../../src/data/package-catalog-runtime';

describe('December public detail pages', () => {
  const catalog = loadPackageCatalog();
  const at = new Date('2026-12-18T00:00:00Z');
  const offers = getVerifiedPackages(catalog, at);
  it('uses the new prices and allowances only within the current evidence period', () => {
    expect(offers.length).toBe(38);
    expect(offers.find(p=>p.code==='ST5K')?.id).toBe('st5k-1-ngay');
    expect(offers.find(p=>p.code==='SD120')).toMatchObject({priceVnd:120000,durationDays:30,dataPerDay:'3 GB/ngày'});
    expect(offers.find(p=>p.code==='SD150')?.dataPerDay).toBe('4 GB/ngày');
    expect(offers.find(p=>p.code==='5GMAX200')?.dataPerDay).toBe('8 GB/ngày');
    expect(offers.find(p=>p.code==='5G20')?.dataAllowance).toBe('6 GB');
    expect(offers.find(p=>p.code==='5G20')?.dataPerDay).toBeUndefined();
    expect(offers.every(p=>!p.registration && p.sourceUrl==='https://www.viettel.vn/vx/di-dong/goi-data/'+p.code)).toBe(true);
    expect(offers.find(p=>p.code==='MXH120')).toBeUndefined();
    expect(getVerifiedPackages(catalog,new Date('2026-12-01T00:00:00Z'))).toEqual([]);
    expect(getVerifiedPackages(catalog,new Date('2027-01-16T17:00:00Z'))).toEqual([]);
  });
  it('rejects invalid sources inside a release', () => {
    const invalid=structuredClone(catalog);
    invalid.releases![0].packages[0].facts[0].sourceUrl='https://example.com';
    expect(()=>parsePackageCatalog(invalid)).toThrow(/official/);
  });
});
