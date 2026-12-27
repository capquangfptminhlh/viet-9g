import { buildSmsSyntax, REGISTRATION_CHANNEL } from '../config/agent-code';
import type { PackageHub as PackageHubDefinition } from '../data/package-hubs';
import type { VerifiedPackage } from '../data/verified-package';
import { reviewedBasis, type CostRow } from '../lib/reviewed-cost';

interface Props {
  hub: PackageHubDefinition;
  packages: readonly VerifiedPackage[];
  hasLegacyAnswer?: boolean;
}

const vnd = new Intl.NumberFormat('vi-VN', {
  style: 'currency',
  currency: 'VND',
  maximumFractionDigits: 0,
});

const date = new Intl.DateTimeFormat('vi-VN', {timeZone:'Asia/Ho_Chi_Minh'});

const periods = [
  { days: 1, label: '1 ngày' },
  { days: 7, label: '1 tuần' },
  { days: 30, label: '1 tháng' },
];

function DataGuide({ rows }: { rows: CostRow[] }) {
  const choices = periods.flatMap(({ days, label }) => {
    const plan = rows.filter(row => row.days === days).sort((a, b) => a.price - b.price)[0];
    return plan ? [{ label, plan }] : [];
  });
  return (
    <>
      {choices.length > 0 && (
        <section className="mt-5" aria-labelledby="chon-ky">
          <h2 id="chon-ky" className="text-xl font-bold">Bạn cần dùng mạng bao lâu?</h2>
          <p className="mt-2 text-sm leading-6 text-slate-700">
            Chọn thời hạn để so sánh các gói trả trước hoặc mở mã gói để xem điều kiện. Nếu có ngày cần dùng nhiều, hãy phân biệt hạn mức mỗi ngày với dung lượng dùng chung cả kỳ.
          </p>
          <ul className="mt-3 grid gap-2 md:grid-cols-3">
            {choices.map(({ label, plan }) => (
              <li key={plan.days} className="grid grid-cols-[auto_minmax(0,1fr)] content-start items-center gap-x-2 rounded-xl border border-slate-200 bg-white px-3 py-2">
                <a href={'/goi-cuoc#ky-' + plan.days + '-ngay'} className="flex min-h-12 min-w-20 flex-col justify-center text-sm font-bold text-teal-900">
                  <span className="underline underline-offset-4">{label}</span>
                  {plan.days > 1 && <span className="mt-1 font-normal text-slate-600">{plan.days} ngày</span>}
                </a>
                <a href={plan.path} className="flex min-h-12 flex-col justify-center justify-self-end text-right text-sm leading-6">
                  <span className="font-bold text-slate-900">
                    <span className="text-red-800 underline underline-offset-4">{plan.code}</span> · {vnd.format(plan.price)}
                  </span>
                  <span className="text-slate-700">{plan.quota}{!plan.daily && ' cả kỳ'}</span>
                </a>
                {plan.cycleNote && <p className="col-span-2 mt-1 text-sm leading-5 text-slate-700">{plan.cycleNote}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}
      <nav aria-label="So sánh gói data" className="mt-2 flex flex-wrap gap-x-5 text-sm font-semibold text-red-800 underline underline-offset-4">
        <a href="#dang-ky-4g" className="inline-flex min-h-12 items-center">Cách đăng ký qua SMS</a>
        <a href="#bang-goi-data" className="inline-flex min-h-12 items-center">Xem bảng giá</a>
        <a href="/goi-cuoc#theo-data" className="inline-flex min-h-12 items-center">Chọn theo GB</a>
        <a href="#tinh-so-ngay" className="inline-flex min-h-12 items-center">Tính tổng tiền cho số ngày cần dùng</a>
      </nav>
    </>
  );
}

export default function PackageHub({ hub, packages, hasLegacyAnswer }: Props) {
  const isData = hub.slug === 'data';
  const rows = isData ? packages.map(reviewedBasis).filter((row): row is CostRow => row !== null) : [];
  const smsExample = rows.find(row => row.code === 'SD90');
  return (
    <section className="mx-auto max-w-5xl px-4 py-6 sm:py-10">
      <nav aria-label="Đường dẫn" className="mb-5 flex flex-wrap gap-3 text-sm font-semibold text-red-700">
        <a href="/">Trang chủ</a><span aria-hidden="true">/</span><a href="/goi-cuoc">Gói cước</a>
      </nav>
      <h1 className="text-2xl font-black text-slate-900 sm:text-3xl">{hub.title}</h1>
      {rows.length > 0 && <DataGuide rows={rows} />}
      {(!isData || packages.length > 0) && <h2 id={isData ? 'dang-ky-4g' : undefined} className="mt-6 scroll-mt-28 text-xl font-bold">{hub.question}</h2>}
      {!isData && <p className="mt-2 max-w-3xl leading-7 text-slate-700">{hub.description}</p>}
      {hasLegacyAnswer && <p className="mt-4 max-w-3xl rounded-xl bg-slate-50 p-4 leading-7">
        Bạn tìm <a href="#giai-dap-3009" className="font-semibold text-red-800 underline underline-offset-4">gói V200B Viettel</a>?
        Nếu ứng dụng chỉ hiện mã khác cùng giá, hãy đối chiếu số phút ngoại mạng và thời hạn trước khi đổi. Xem lại mã gói trong tin nhắn gần nhất để tránh nhầm giữa gia hạn và đăng ký mới.
      </p>}
      {(!isData || packages.length > 0) && <ol className="mt-4 mb-2 list-decimal space-y-2 pl-6 leading-7 marker:font-bold marker:text-red-700">
        {hub.checks.map(item => <li key={item}>{item}</li>)}
      </ol>}
      {smsExample && (
        <p className="mt-3 rounded-xl bg-slate-50 p-3 text-sm leading-6 text-slate-700">
          Ví dụ, trên <a href={smsExample.path} className="font-semibold text-red-800 underline underline-offset-4">trang {smsExample.code}</a>,
          nút “Đăng ký {smsExample.code}” soạn sẵn <strong>{buildSmsSyntax(smsExample.code)}</strong> gửi <strong>{REGISTRATION_CHANNEL.smsNumber}</strong>.
          {' '}{REGISTRATION_CHANNEL.agentCode} là mã đại lý của website.
        </p>
      )}
      {rows.length > 0 && <nav aria-label="Chọn và quản lý gói data" className="flex flex-wrap gap-x-5 font-semibold text-red-800 underline underline-offset-4">
        <a href="#giai-dap-2463" className="inline-flex min-h-12 items-center">Đăng ký 4G Viettel lần đầu</a>
        <a href="/posts/cach-huy-gia-han-4g-viettel" className="inline-flex min-h-12 items-center">Cách hủy gia hạn gói 4G</a>
      </nav>}
      {isData && packages.length > 0 && <h2 id="bang-goi-data" className="mt-6 scroll-mt-28 text-xl font-bold">Bảng giá và dung lượng gói data trả trước</h2>}
      {packages.length === 0 ? (
        <p className="rounded-xl border border-slate-200 bg-white p-5 leading-7">
          Bảng giá nhóm này đang chờ xác minh. Để xem gói dành cho số của bạn, đăng nhập My Viettel hoặc
          {' '}<a href="https://vietteltelecom.vn/" className="font-semibold text-red-700 underline">kiểm tra trên trang Viettel</a>.
        </p>
      ) : (
      <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full text-left text-sm max-sm:[&_td]:px-1.5 max-sm:[&_th]:px-1.5">
          <caption className="sr-only">Bảng so sánh {hub.title}</caption>
          <thead className="bg-slate-50 text-slate-700">
            <tr>
              <th className="px-5 py-4 font-bold">Gói cước<span className="block text-xs font-normal sm:hidden">Chu kỳ</span></th>
              <th className="px-5 py-4 font-bold">Giá<span className="block text-xs font-normal sm:hidden">Ngày đối chiếu</span></th>
              <th className="hidden px-5 py-4 font-bold sm:table-cell">Chu kỳ</th>
              <th className="px-5 py-4 font-bold">Dung lượng</th>
              <th className="hidden px-5 py-4 font-bold sm:table-cell">Ngày đối chiếu</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {packages.map((pkg) => (
              <tr key={pkg.id}>
                <th scope="row" className="px-5 py-1 font-bold text-red-700">
                  <a className="flex min-h-12 flex-col justify-center hover:underline" href={`/goi-cuoc/${pkg.id.toLowerCase()}`}>
                    {pkg.name}
                    <span className="text-xs font-normal text-slate-700 sm:hidden">{pkg.durationDays} ngày</span>
                  </a>
                </th>
                <td className="px-5 py-3 text-slate-700">
                  {vnd.format(pkg.priceVnd)}
                  <span className="block text-xs sm:hidden">{date.format(new Date(pkg.updatedAt))}</span>
                </td>
                <td className="hidden px-5 py-4 text-slate-700 sm:table-cell">{pkg.durationDays} ngày</td>
                <td className="px-5 py-4 text-slate-700">{pkg.dataAllowance ?? pkg.dataPerDay}</td>
                <td className="hidden px-5 py-4 text-slate-700 sm:table-cell">{date.format(new Date(pkg.updatedAt))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      )}
      {rows.length > 0 && (
        <section className="mt-6 grid gap-4 sm:grid-cols-2" aria-label="Kiểm tra giới hạn trước khi mua">
          <div className="rounded-xl bg-slate-50 p-4">
            <h2 className="font-bold">Bạn cần mạng qua nửa đêm?</h2>
            <p className="mt-2 text-sm leading-6">Nếu gói kết thúc vào cuối ngày đăng ký, mua lúc 22 giờ chỉ còn khoảng hai giờ cho kỳ đầu. Xem giờ hết hạn và điều kiện gia hạn trước khi đi.</p>
            <a href="/posts/cách-đăng-ký-4g-viettel-1-ngày-siêu-tốc-giá-rẻ" className="inline-flex min-h-12 items-center font-semibold text-red-800 underline underline-offset-4">So sánh gói 4G một ngày</a>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <h2 className="font-bold">Bạn hay mở liên kết ngoài ứng dụng?</h2>
            <p className="mt-2 text-sm leading-6">Một trang web mở từ mạng xã hội có thể dùng phần data chung. Khi so gói, hãy tách phần đó khỏi lưu lượng được miễn riêng cho ứng dụng.</p>
            <a href="/posts/gói-cước-4g-viettel-không-giới-hạn-dung-lượng" className="inline-flex min-h-12 items-center font-semibold text-red-800 underline underline-offset-4">Kiểm tra phạm vi data không giới hạn</a>
          </div>
        </section>
      )}
      <h2 className="mt-9 text-xl font-bold">Hướng dẫn liên quan</h2>
      <ul className="mt-3">
        {hub.guides.map(([slug,label]) => <li key={slug}><a href={'/posts/'+slug} className="inline-flex min-h-12 items-center font-semibold text-red-700 underline underline-offset-4">{label}</a></li>)}
      </ul>
    </section>
  );
}
