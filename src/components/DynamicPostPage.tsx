import React from 'react';
import type { VerifiedPackage } from '../data/verified-package';
import { getPackagePageModel, packageSummary } from '../data/package-page';
import { getPackageRoutes } from '../data/package-routes';
import { planComparison } from '../lib/related-plans';
import type { CostRow } from '../lib/reviewed-cost';
import { buildSmsSyntax, buildSmsUri, REGISTRATION_CHANNEL } from '../config/agent-code';

interface DynamicPostPageProps {
  pkg: VerifiedPackage;
}

function formatDate(value: string): string {
  return new Intl.DateTimeFormat('vi-VN', { dateStyle: 'long', timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date(value));
}

const price = (amount: number) => amount.toLocaleString('vi-VN') + 'đ';
const allowance = (row: CostRow) => row.daily ? row.quota : row.quota + ' cả kỳ';

export default function DynamicPostPage({ pkg }: DynamicPostPageProps) {
  const page = getPackagePageModel(pkg);
  const affiliateSyntax = buildSmsSyntax(pkg.code);
  const affiliateSmsUri = buildSmsUri(pkg.code);
  const comparison = planComparison(pkg, getPackageRoutes());

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6 px-4 py-10 font-sans">
      <article className="space-y-7 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
        <header className="space-y-3 border-b border-gray-100 pb-5">
          <p className="text-sm font-semibold text-red-700">Thông tin gói cước</p>
          <h1 className="text-3xl font-black tracking-tight text-gray-900">{page.title}</h1>
          <p data-plan-summary="" className="text-base leading-7 text-gray-900">{packageSummary(pkg).lead}</p>
          <p className="text-sm leading-6 text-gray-700">Mở My Viettel để kiểm tra gói có áp dụng cho số của bạn trước khi đăng ký.</p>
          <p className="text-xs text-gray-500">Đối chiếu ngày {formatDate(page.updatedAt)}</p>
        </header>

        <section aria-labelledby="thong-so-goi-cuoc" className="space-y-3">
          <h2 id="thong-so-goi-cuoc" className="text-xl font-extrabold text-gray-900">Thông số gói</h2>
          <dl className="overflow-hidden rounded-xl border border-gray-200">
            {page.facts.map((fact) => (
              <div className="grid grid-cols-1 border-b border-gray-100 last:border-0 sm:grid-cols-3" key={fact.label}>
                <dt className="bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-700">{fact.label}</dt>
                <dd className="px-4 py-3 text-sm text-gray-800 sm:col-span-2">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="uu-dai" className="space-y-3">
          <h2 id="uu-dai" className="text-xl font-extrabold text-gray-900">Ưu đãi được nêu trong nguồn</h2>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-gray-700">
            {page.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}
          </ul>
        </section>

        {page.eligibility.length > 0 && <section aria-labelledby="dieu-kien" className="space-y-3">
          <h2 id="dieu-kien" className="text-xl font-extrabold text-gray-900">Điều kiện cần lưu ý</h2>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-gray-700">
            {page.eligibility.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>}

        {page.registration ? (
          <section aria-labelledby="cu-phap-nguon" className="space-y-3 rounded-xl border border-gray-200 bg-gray-50 p-5">
            <h2 id="cu-phap-nguon" className="text-xl font-extrabold text-gray-900">Cú pháp được nêu trong nguồn</h2>
            <p className="font-mono text-lg font-bold text-gray-800">{page.registration.syntax} gửi {page.registration.smsNumber}</p>
          </section>
        ) : null}

        <section aria-labelledby="dang-ky-qua-website" className="space-y-3 rounded-xl border border-red-200 bg-red-50 p-5">
          <h2 id="dang-ky-qua-website" className="text-xl font-extrabold text-red-950">Đăng ký qua mã đại lý của website</h2>
          <p className="font-mono text-lg font-bold text-red-700">{affiliateSyntax} gửi {REGISTRATION_CHANNEL.smsNumber}</p>
          <a
            className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-red-600 px-5 py-3 text-center text-base font-bold text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 sm:w-auto"
            href={affiliateSmsUri}
              aria-label={`Đăng ký ${pkg.code} qua đại lý, soạn ${affiliateSyntax} gửi ${REGISTRATION_CHANNEL.smsNumber}`}
          >
            Đăng ký {pkg.code}
          </a>
          <p className="text-xs leading-5 text-red-900">
            Nút này chỉ soạn sẵn SMS theo mã đại lý {REGISTRATION_CHANNEL.agentCode} của TraCuuGoiCuoc.com. Viettel quyết định thuê bao có đủ điều kiện và kích hoạt gói hay không tại thời điểm gửi.
          </p>
        </section>

        <section aria-labelledby="goi-lien-quan" className="space-y-3 border-t border-gray-100 pt-5">
          <h2 id="goi-lien-quan" className="text-xl font-extrabold text-gray-900">
            {comparison?.alternatives.length
              ? `So sánh ${pkg.code} với gói cùng kỳ ${comparison.current.days} ngày`
              : 'Xem các gói Viettel khác'}
          </h2>
          {comparison && comparison.alternatives.length > 0 && (
            <>
              <p className="text-sm leading-6 text-gray-700">
                Giá trả trước của {pkg.code} là {price(comparison.current.price)} với {allowance(comparison.current)}.
                {' '}Mức chênh lệch dưới đây tính cho cả kỳ so với {pkg.code}.
              </p>
              <div className="grid gap-3 sm:auto-cols-fr sm:grid-flow-col">
                {comparison.alternatives.map(item => (
                  <a key={item.code} href={item.path} data-related-plan
                    className="block min-h-12 rounded-xl border border-gray-200 p-3 text-sm leading-6 text-gray-900 hover:border-red-300">
                    <strong className="text-red-800 underline underline-offset-4">{item.code}</strong>
                    <span className="block">{price(item.price)} · {allowance(item)}</span>
                    <span className="block font-semibold">
                      {item.difference === 0 ? 'Cùng giá' :
                        (item.difference > 0 ? 'Cao hơn ' : 'Thấp hơn ') + price(Math.abs(item.difference))}
                    </span>
                    <span className="block text-xs text-gray-600">Đối chiếu {item.checkedVN}</span>
                  </a>
                ))}
              </div>
            </>
          )}
          <nav aria-label="Xem thêm gói cước" className="flex flex-wrap gap-x-5 text-sm font-bold text-red-700 underline underline-offset-4">
            {comparison?.hub && (
              <a className="inline-flex min-h-12 items-center" href={`/goi-cuoc/${comparison.hub.slug}`}>
                {comparison.hub.slug === 'data' ? 'So sánh các gói 4G Viettel' : comparison.hub.title}
              </a>
            )}
            <a className="inline-flex min-h-12 items-center" href="/goi-cuoc">Xem toàn bộ gói cước Viettel</a>
          </nav>
        </section>

        <section className="border-t border-gray-100 pt-5 text-sm leading-6 text-gray-700">
          <h2 className="text-xl font-extrabold text-gray-900">Nguồn tham khảo</h2>
          <p className="mt-2"><a className="font-semibold text-blue-700 underline" href={page.sourceUrl} rel="nofollow noopener noreferrer">Xem thông tin trên trang Viettel</a></p>
        </section>
      </article>
    </div>
  );
}
