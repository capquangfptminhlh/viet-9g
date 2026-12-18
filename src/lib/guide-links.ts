import { guideRedirects } from '../data/guide-redirects.mjs';

const aliases: Record<string,string> = {
  ...Object.fromEntries(Object.entries(guideRedirects).map(([from, to]) => ['/posts/' + from, '/posts/' + to])),
  '/posts/cach-kiem-tra-dung-luong-data-viettel-con-lai': '/posts/cú-pháp-kiểm-tra-dung-lượng-data-4g-viettel-còn-lại',
  '/posts/lỗi-đăng-ký-4g-viettel-không-thành-công-và-cách-khắc-phục': '/posts/loi-dang-ky-4g-viettel-khong-thanh-cong-va-cach-khac-phuc',
};
const groups: Record<string,string> = {
  sd100:'data', sd150:'data', '5g280b':'combo', '5g29':'combo', '5g50':'combo', '5gmax200':'5g',
  sd135:'data', sd90:'data', sd120:'data', sd70:'data', v120b:'combo', v90b:'combo',
  mxh100:'mang-xa-hoi', mxh120:'mang-xa-hoi', mxh150:'mang-xa-hoi', '5g135':'5g', '5g150':'5g',
};
export function resolveGuideLink(url:string, live:ReadonlySet<string>) {
  const local = url.replace(/^https?:\/\/(?:www\.)?tracuugoicuoc\.com\//i,'/');
  if (!local.startsWith('/') || local.startsWith('//')) return url;
  const path = local.split(/[?#]/)[0];
  let decoded: string;
  try { decoded = decodeURIComponent(path).replace(/\/$/,''); } catch { return url; }
  const id = decoded.match(/^\/goi-cuoc\/([a-z0-9]+)$/i)?.[1].toLowerCase();
  const suffix = local.slice(path.length);
  if (id && Object.hasOwn(groups,id) && !live.has(id)) return '/goi-cuoc/'+groups[id]+suffix;
  return Object.hasOwn(aliases,decoded) ? aliases[decoded]+suffix : local;
}
