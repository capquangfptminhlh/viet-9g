import React, { useState } from 'react';
import type { VerifiedPackage } from '../data/verified-package';
import Header from './Header';
import { planSections } from '../lib/plan-navigation';
import HeroCarousel from './HeroCarousel';
import SimLookup from './SimLookup';
import SmartRecommender from './SmartRecommender';
import PackageGrid from './PackageGrid';
import FaqAccordion from './FaqAccordion';
import Footer from './Footer';
import PackageModal from './PackageModal';

interface HomeAppProps {
  hasCosts?: boolean;
  hasEstimate?: boolean;
  packages: VerifiedPackage[];
  latestPosts: { slug: string; title: string; dateLabel: string }[];
}

export default function HomeApp({ packages, latestPosts, hasCosts, hasEstimate }: HomeAppProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPkgId, setSelectedPkgId] = useState<string | null>(null);
  const [modalTab, setModalTab] = useState<'sms' | 'qr' | 'details'>('details');
  const activePackage = packages.find((pkg) => pkg.id === selectedPkgId) ?? null;

  const selectPackage = (pkgId: string) => {
    setSelectedPkgId(pkgId);
    setModalTab('sms');
  };
  const openDetails = (pkg: VerifiedPackage) => {
    setSelectedPkgId(pkg.id);
    setModalTab('details');
  };
  const scrollToPackages = () => {
    const target = document.getElementById(searchQuery.trim() ? 'package-search-results' : 'goi-cuoc');
    if (!target) return;
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'start' });
  };
  return (
    <div className="flex min-h-screen flex-col bg-gray-50 font-sans">
      <Header searchQuery={searchQuery} onSearchChange={packages.length ? setSearchQuery : undefined} onSearchSubmit={scrollToPackages} />
      <main className="flex-1">
        <section className="border-b border-slate-200 bg-white" aria-labelledby="home-primary-heading">
          <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-red-600">Tra cứu gói cước Viettel</p>
            <h1 id="home-primary-heading" className="mt-2 max-w-5xl text-balance text-2xl font-black leading-tight text-slate-950 sm:text-3xl">
              Gói cước Viettel 4G/5G: tra cứu data, combo và gói mạng xã hội
            </h1>
            <p className="mt-3 max-w-4xl text-pretty text-sm leading-6 text-slate-600 sm:text-base">
              <a className="font-semibold text-red-800 underline underline-offset-4" href="/posts/goi-cuoc-data-la-gi">Gói cước data</a> cho phép bạn dùng Internet di động với dung lượng và thời hạn đã định.
              {' '}Để chọn gói 4G Viettel, hãy xem bạn cần mạng trong bao nhiêu ngày rồi so số GB được cấp mỗi ngày hoặc cả kỳ.
              {' '}Nếu thường gọi điện, hãy kiểm tra thêm số phút nội mạng và ngoại mạng của gói combo.
            </p>
            <nav className="mt-5 flex flex-wrap gap-2" aria-label="Nhóm gói cước Viettel chính">
              <a href="/goi-cuoc" className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-bold text-slate-800 transition hover:border-red-200 hover:text-red-700">Tất cả gói cước</a>
              <a href="/goi-cuoc/data" className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-bold text-slate-800 transition hover:border-red-200 hover:text-red-700">Gói data 4G Viettel</a>
              <a href="/goi-cuoc/5g" className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-bold text-slate-800 transition hover:border-red-200 hover:text-red-700">Gói 5G</a>
              <a href="/goi-cuoc/mang-xa-hoi" className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-bold text-slate-800 transition hover:border-red-200 hover:text-red-700">Gói mạng xã hội</a>
              <a href="/goi-cuoc/combo" className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-bold text-slate-800 transition hover:border-red-200 hover:text-red-700">Gói combo</a>
              <a href="/goi-cuoc/chu-ky-dai" className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-bold text-slate-800 hover:text-red-700">Chu kỳ dài</a>
            </nav>
            {packages.length > 0 && <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1">
              <a href="#goi-cuoc" className="inline-flex min-h-12 items-center rounded-lg bg-red-700 px-5 font-bold text-white">So sánh {packages.length} gói cước</a>
              {hasEstimate && <a href="/goi-cuoc/data#tinh-so-ngay" className="inline-flex min-h-12 items-center font-semibold text-red-800 underline underline-offset-4">Tính tiền data cho số ngày cần dùng</a>}
              <a href="/posts/goi-4g-viettel-50k-70k-mot-thang" className="inline-flex min-h-12 items-center font-semibold text-red-800 underline underline-offset-4">50K hoặc 70K có đủ dùng 4G một tháng?</a>
            </div>}
            {hasCosts && packages.length > 0 && (
              <nav className="mt-3 flex flex-wrap items-center gap-x-5 rounded-xl bg-slate-50 px-4 text-sm font-semibold text-red-800" aria-label="Chọn nhanh gói cước">
                {planSections(packages).map(group => (
                  <a key={group.id} className="inline-flex min-h-12 items-center hover:underline" href={'/goi-cuoc#'+group.id}>{group.title}</a>
                ))}
                <a className="inline-flex min-h-12 items-center hover:underline" href="/goi-cuoc#theo-gia">Theo giá</a>
                <a className="inline-flex min-h-12 items-center hover:underline" href="/goi-cuoc#theo-data">Theo dung lượng</a>
              </nav>
            )}
            {latestPosts[0] && (
              <div className="mt-5 flex flex-wrap items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm" aria-label="Bài mới nhất">
                <span className="font-bold text-slate-700">Bài mới nhất{latestPosts[0].dateLabel ? ` · ${latestPosts[0].dateLabel}` : ''}:</span>
                <a href={`/posts/${latestPosts[0].slug}`} className="font-semibold text-red-700 underline underline-offset-4 hover:text-red-800">
                  {latestPosts[0].title}
                </a>
                <a href="/tin-tuc" className="ml-auto font-semibold text-slate-600 hover:text-red-700">Xem tin tức</a>
              </div>
            )}
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8" aria-labelledby="support-guides-heading">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <h2 id="support-guides-heading" className="text-lg font-black text-slate-950">Hướng dẫn tra cứu và quản lý gói</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              <div className="rounded-xl bg-slate-50 px-4 py-3">
                <h3 className="font-bold text-slate-900">Chọn gói trước khi mua</h3>
                <ul className="mt-1 divide-y divide-slate-200 text-sm font-semibold text-red-800">
                  <li><a href="/posts/cách-đăng-ký-4g-viettel-1-ngày-siêu-tốc-giá-rẻ" className="flex min-h-12 items-center py-2 hover:underline">Gói 4G một ngày hết hạn lúc nào?</a></li>
                  <li><a href="/posts/gói-cước-4g-viettel-không-giới-hạn-dung-lượng" className="flex min-h-12 items-center py-2 hover:underline">Gói không giới hạn áp dụng cho ứng dụng nào?</a></li>
                  <li><a href="/goi-cuoc#chon-theo-nhu-cau" className="flex min-h-12 items-center py-2 hover:underline">Chọn gói 4G theo giá, GB và số ngày</a></li>
                  {hasEstimate && <li><a href="/goi-cuoc/data#dang-ky-4g" className="flex min-h-12 items-center py-2 hover:underline">Cách đăng ký 4G Viettel qua tin nhắn</a></li>}
                  {hasCosts && <li><a href="/ve-chung-toi#bang-chi-phi" className="flex min-h-12 items-center py-2 hover:underline">Tải bảng chi phí theo ngày và GB</a></li>}
                </ul>
              </div>
              <div className="rounded-xl bg-slate-50 px-4 py-3">
                <h3 className="font-bold text-slate-900">Kiểm tra SIM đang dùng</h3>
                <ul className="mt-1 divide-y divide-slate-200 text-sm font-semibold text-red-800">
                  <li><a href="/posts/tra-cuu-goi-cuoc-viettel-theo-so-dien-thoai" className="flex min-h-12 items-center py-2 hover:underline">Kiểm tra gói cước đang dùng</a></li>
                  <li><a href="/posts/cú-pháp-kiểm-tra-dung-lượng-data-4g-viettel-còn-lại" className="flex min-h-12 items-center py-2 hover:underline">Kiểm tra dung lượng data</a></li>
                  <li><a href="/posts/cach-kiem-tra-tai-khoan-chinh" className="flex min-h-12 items-center py-2 hover:underline">Kiểm tra tài khoản Viettel</a></li>
                  <li><a href="/posts/kiem-tra-phut-goi-khuyen-mai-viettel-ktll-195" className="flex min-h-12 items-center py-2 hover:underline">Kiểm tra phút gọi</a></li>
                  <li><a href="/tra-cuu-dia-phuong" className="flex min-h-12 items-center py-2 hover:underline">Tìm địa phương và kiểm tra mã gói</a></li>
                </ul>
              </div>
              <div className="rounded-xl bg-slate-50 px-4 py-3">
                <h3 className="font-bold text-slate-900">Hủy gói và tra cứu thêm</h3>
                <ul className="mt-1 divide-y divide-slate-200 text-sm font-semibold text-red-800">
                  <li><a href="/posts/cach-huy-gia-han-4g-viettel" className="flex min-h-12 items-center py-2 hover:underline">Hủy ngay hay chỉ dừng gia hạn 4G?</a></li>
                  <li><a href="/posts/cach-huy-goi-mxh120" className="flex min-h-12 items-center py-2 hover:underline">Cách hủy gói MXH120</a></li>
                  <li><a href="/goi-cuoc#ma-can-kiem-tra" className="flex min-h-12 items-center py-2 hover:underline">Tra cứu mã gói cũ</a></li>
                  <li><a href="/tin-tuc#hoi-dap" className="flex min-h-12 items-center py-2 hover:underline">Hỏi đáp về gói cước và SIM</a></li>
                  <li><a href="/tin-tuc" className="flex min-h-12 items-center py-2 hover:underline">Xem tất cả hướng dẫn</a></li>
                </ul>
              </div>
            </div>
            <div className="mt-2 flex flex-wrap gap-x-5 border-t border-slate-200 text-sm font-semibold text-slate-800">
              <a href="/tin-tuc/dang-ky" className="inline-flex min-h-12 items-center hover:underline">Hướng dẫn đăng ký</a>
              <a href="/tin-tuc/kiem-tra" className="inline-flex min-h-12 items-center hover:underline">Tra cứu gói và cước</a>
              <a href="/tin-tuc/huy-goi" className="inline-flex min-h-12 items-center hover:underline">Hủy và gia hạn</a>
              <a href="/tin-tuc/sim" className="inline-flex min-h-12 items-center hover:underline">SIM và eSIM</a>
              <a href="/tin-tuc/ket-noi" className="inline-flex min-h-12 items-center hover:underline">Sự cố kết nối</a>
            </div>
          </div>
        </section>
        {packages.length > 0 ? <>
        <PackageGrid packages={packages} onSelectPackage={selectPackage} onOpenDetails={openDetails} searchQuery={searchQuery} onSearchReset={() => setSearchQuery('')} selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory} />
        {!searchQuery.trim() && <HeroCarousel packages={packages.slice(0,6)} onSelectPackage={selectPackage} />}
        <SmartRecommender packages={packages} onSelectPackage={selectPackage} onOpenDetails={openDetails} />
        <SimLookup packages={packages} onSelectPackage={selectPackage} />
        </> : (
          <section id="goi-cuoc" className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
            <h2 className="text-xl font-bold">Làm sao biết số của mình đăng ký được gói nào?</h2>
            <p className="mt-2 max-w-3xl leading-7 text-slate-700">Mở My Viettel bằng số cần tra cứu, xem các gói dành cho thuê bao và đối chiếu giá, chu kỳ cùng điều kiện gia hạn. Bảng giá trên trang đang chờ xác minh lại.</p>
            <a className="mt-3 inline-flex min-h-12 items-center rounded-lg bg-red-700 px-5 font-bold text-white" href="https://vietteltelecom.vn/">Tra cứu tại Viettel</a>
          </section>
        )}
        <FaqAccordion />
      </main>
      <Footer />
      {activePackage && <PackageModal pkg={activePackage} onClose={() => setSelectedPkgId(null)} defaultTab={modalTab} />}
    </div>
  );
}
