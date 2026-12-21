export type EstimateInputs = Record<'sampleMB' | 'sampleMinutes' | 'dailyMinutes' | 'otherMB', string>;
type Estimate = { ok: false; field: keyof EstimateInputs; error: string }
  | { ok: true; megabytes: number; gigabytes: number; quota: number | null };

function hundredths(raw: string) {
  const text = raw.trim();
  if (!/^\d{1,7}(?:[.,]\d{1,2})?$/.test(text)) return NaN;
  const [whole, part=''] = text.split(/[.,]/);
  const n = Number(whole) * 100 + Number(part.padEnd(2, '0'));
  return n <= 100_000_000 ? n : NaN;
}

function minutes(raw: string) {
  const n = /^\d{1,4}$/.test(raw.trim()) ? Number(raw) : 0;
  return n >= 1 && n <= 1440 ? n : 0;
}

export function estimateData(values: EstimateInputs, quotas: readonly number[]): Estimate {
  const sample = hundredths(values.sampleMB);
  const measured = minutes(values.sampleMinutes);
  const duration = minutes(values.dailyMinutes);
  const other = hundredths(values.otherMB);
  if (!(sample > 0)) return {ok:false,field:'sampleMB',error:'Nhập từ 0,01 đến 1.000.000 MB đã đo, tối đa hai chữ số thập phân.'};
  if (!measured) return {ok:false,field:'sampleMinutes',error:'Thời gian đo cần là số phút nguyên từ 1 đến 1440.'};
  if (!duration) return {ok:false,field:'dailyMinutes',error:'Thời gian dùng mỗi ngày cần là số phút nguyên từ 1 đến 1440.'};
  if (!Number.isFinite(other)) return {ok:false,field:'otherMB',error:'Nhập số MB khác từ 0 đến 1.000.000, tối đa hai chữ số thập phân.'};
  // Work with hundredths to keep exact boundaries such as 1500 MB in their own band.
  const megabytes = Math.ceil((sample * duration + other * measured) / (100 * measured));
  const gigabytes = megabytes / 1000;
  const quota = quotas.filter(n=>Number.isFinite(n) && n>=gigabytes).sort((a,b)=>a-b)[0] ?? null;
  return {ok:true,megabytes,gigabytes,quota};
}
