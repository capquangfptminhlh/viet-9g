import type { PackageHub as PackageHubDefinition } from '../data/package-hubs';
import type { VerifiedPackage } from '../data/verified-package';

interface Props {
  hub: PackageHubDefinition;
  packages: readonly VerifiedPackage[];
  hasEstimate?: boolean;
  hasLegacyAnswer?: boolean;
}

const vnd = new Intl.NumberFormat('vi-VN', {
  style: 'currency',
  currency: 'VND',
  maximumFractionDigits: 0,
});

const date = new Intl.DateTimeFormat('vi-VN', {timeZone:'Asia/Ho_Chi_Minh'});

export default function PackageHub({ hub, packages, hasEstimate, hasLegacyAnswer }: Props) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <nav aria-label="Đường dẫn" className="mb-5 flex flex-wrap gap-3 text-sm font-semibold text-red-700">
        <a href="/">Trang chủ</a><span aria-hidden="true">/</span><a href="/goi-cuoc">Gói cước</a>
      </nav>
      <h1 className="text-3xl font-black text-slate-900">{hub.title}</h1>
      <h2 className="mt-6 text-xl font-bold">{hub.question}</h2>
      <p className="mt-2 max-w-3xl leading-7 text-slate-700">{hub.description}</p>
      {hasEstimate && <nav aria-label="Chọn và quản lý gói data" className="mt-3 flex flex-wrap gap-x-5 font-semibold text-red-800 underline underline-offset-4">
        <a href="#tinh-so-ngay" className="inline-flex min-h-12 items-center">Tính tổng tiền cho số ngày cần dùng</a>
        <a href="#giai-dap-2463" className="inline-flex min-h-12 items-center">Đăng ký 4G Viettel lần đầu</a>
        <a href="/posts/cach-huy-gia-han-4g-viettel" className="inline-flex min-h-12 items-center">Cách hủy gia hạn gói 4G</a>
      </nav>}
      {hasLegacyAnswer && <p className="mt-4 max-w-3xl rounded-xl bg-slate-50 p-4 leading-7">
        Bạn tìm <a href="#giai-dap-3009" className="font-semibold text-red-800 underline underline-offset-4">gói V200B Viettel</a>?
        Nếu ứng dụng chỉ hiện mã khác cùng giá, hãy đối chiếu số phút ngoại mạng và thời hạn trước khi đổi. Xem lại mã gói trong tin nhắn gần nhất để tránh nhầm giữa gia hạn và đăng ký mới.
      </p>}
      <ol className="my-5 list-decimal space-y-2 pl-6 leading-7 marker:font-bold marker:text-red-700">
        {hub.checks.map(item => <li key={item}>{item}</li>)}
      </ol>
      {packages.length === 0 ? (
        <p className="rounded-xl border border-slate-200 bg-white p-5 leading-7">
          Bảng giá nhóm này đang chờ xác minh. Để xem gói dành cho số của bạn, đăng nhập My Viettel hoặc
          {' '}<a href="https://vietteltelecom.vn/" className="font-semibold text-red-700 underline">kiểm tra trên trang Viettel</a>.
        </p>
      ) : (
      <div className="mt-8 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full text-left text-sm">
          <caption className="sr-only">Bảng so sánh {hub.title}</caption>
          <thead className="bg-slate-50 text-slate-700">
            <tr>
              <th className="px-5 py-4 font-bold">Gói cước</th>
              <th className="px-5 py-4 font-bold">Giá</th>
              <th className="px-5 py-4 font-bold">Chu kỳ</th>
              <th className="px-5 py-4 font-bold">Dung lượng</th>
              <th className="px-5 py-4 font-bold">Ngày đối chiếu</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {packages.map((pkg) => (
              <tr key={pkg.id}>
                <th scope="row" className="px-5 py-4 font-bold text-red-700">
                  <a className="hover:underline" href={`/goi-cuoc/${pkg.id.toLowerCase()}`}>{pkg.name}</a>
                </th>
                <td className="px-5 py-4 text-slate-700">{vnd.format(pkg.priceVnd)}</td>
                <td className="px-5 py-4 text-slate-700">{pkg.durationDays} ngày</td>
                <td className="px-5 py-4 text-slate-700">{pkg.dataAllowance ?? pkg.dataPerDay}</td>
                <td className="px-5 py-4 text-slate-700">{date.format(new Date(pkg.updatedAt))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      )}
      <h2 className="mt-9 text-xl font-bold">Hướng dẫn liên quan</h2>
      <ul className="mt-3">
        {hub.guides.map(([slug,label]) => <li key={slug}><a href={'/posts/'+slug} className="inline-flex min-h-12 items-center font-semibold text-red-700 underline underline-offset-4">{label}</a></li>)}
      </ul>
    </section>
  );
}
