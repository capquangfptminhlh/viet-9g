import { expect, it } from 'vitest';
import { estimateData } from '../../src/lib/data-estimate';

const sample = { sampleMB:'150', sampleMinutes:'10', dailyMinutes:'90', otherMB:'150' };
const quotas = [3, 2, 1.5];

it('includes other data once and accepts an exact quota match', () => {
  expect(estimateData(sample, quotas)).toEqual({ok:true, megabytes:1500, gigabytes:1.5, quota:1.5});
});
it('takes the smallest sufficient offer regardless of order', () => {
  expect(estimateData({...sample, otherMB:'151'}, quotas)).toMatchObject({gigabytes:1.501,quota:2});
});
it('accepts Vietnamese decimal commas and rounds only the final MB up', () => {
  for (const sampleMB of ['150,01','150.01']) {
    expect(estimateData({...sample,sampleMB}, quotas)).toMatchObject({megabytes:1501,quota:2});
  }
  expect(estimateData({...sample,otherMB:'0'},quotas)).toMatchObject({megabytes:1350});
});
it('returns a valid estimate without a link if no daily offer is sufficient', () => {
  expect(estimateData(sample, [])).toMatchObject({ok:true,quota:null});
  expect(estimateData({...sample,sampleMB:'999'},quotas)).toMatchObject({ok:true,quota:null});
});
it('identifies the invalid field before calculating', () => {
  for (const [field,value] of [
    ['sampleMB',''],['sampleMB','0'],['sampleMB','3e4'],['sampleMB','1,234'],
    ['sampleMinutes','0'],['dailyMinutes','1441'],['dailyMinutes','2.1'],
    ['otherMB','-1'],['otherMB','1000001'],['otherMB','']
  ]) expect(estimateData({...sample,[field]:value},quotas)).toMatchObject({ok:false,field});
});
