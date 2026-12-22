import React from 'react';
import { BookOpen, Globe, Search, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
  onSearchSubmit?: () => void;
  onCategorySelect?: (category: string) => void;
  selectedCategory?: string;
}

const categories = [
  ['', 'Tất cả'],
  ['5g', 'Gói 5G'],
  ['data', 'Gói data'],
  ['mang-xa-hoi', 'Gói mạng xã hội'],
  ['combo', 'Gói combo'],
  ['chu-ky-dai', 'Chu kỳ dài'],
] as const;

export default function Header({ searchQuery = '', onSearchChange, onSearchSubmit }: HeaderProps) {
  return (
    <header className="w-full border-b border-gray-100 bg-white font-sans">
      <div className="bg-[#e60000] text-xs text-white">
        <div className="mx-auto flex min-h-9 py-1 max-w-7xl items-center justify-between gap-3 px-4">
          <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4" />Trang thông tin độc lập. Điều kiện đăng ký do Viettel xác nhận.</span>
          <span className="hidden items-center gap-1.5 md:flex"><Globe className="h-4 w-4" />Thông tin tham khảo gói cước</span>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-4 lg:gap-4">
        <a href="/" className="shrink-0" aria-label="Về trang chủ tracuugoicuoc.com">
          <div className="text-2xl font-black italic tracking-tight text-[#e60000]">TRACUU<span className="ml-1 rounded bg-[#e60000] px-1.5 py-0.5 text-[10px] not-italic text-white">goicuoc.com</span></div>
          <p className="mt-1 text-[10px] font-medium text-gray-500">Trang thông tin gói cước độc lập</p>
        </a>
        {onSearchChange && <form role="search" className="order-3 flex w-full min-w-0 items-center gap-2 md:order-none md:flex-1"
          onSubmit={(event) => { event.preventDefault(); onSearchSubmit?.(); }}>
          <input id="package-query" type="search" enterKeyHint="search" value={searchQuery} onChange={(event) => onSearchChange(event.target.value)}
            aria-label="Tìm gói cước" aria-controls="goi-cuoc" placeholder="Mã gói, giá hoặc câu hỏi"
            className="min-h-12 min-w-0 flex-1 rounded-full border border-gray-300 px-4 text-base focus:border-red-700 focus:outline-red-700" />
          <button type="submit" className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-full bg-red-700 px-4 text-sm font-bold text-white hover:bg-red-800">
            <Search className="h-4 w-4" aria-hidden="true" />Tìm
          </button>
        </form>}
        <a href="/tin-tuc" className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-red-100 bg-red-50 px-4 text-sm font-bold text-[#e60000] transition-colors hover:bg-red-100">
          <BookOpen className="h-4 w-4" />
          Hướng dẫn
        </a>
      </div>
      <nav className="border-t border-gray-100" aria-label="Điều hướng gói cước">
        <div className="mx-auto hidden max-w-7xl items-center gap-1 px-4 lg:flex">
          <a href="/" className="shrink-0 px-4 py-3 text-xs font-bold text-gray-600 hover:text-[#e60000]">Trang chủ</a>
          {categories.map(([id, label]) => <a key={id} href={id ? `/goi-cuoc/${id}` : '/goi-cuoc'} className="shrink-0 px-3 py-3 text-sm font-semibold text-gray-700 hover:text-red-700">{label}</a>)}
          <a href="/tin-tuc" className="ml-auto inline-flex shrink-0 items-center gap-1.5 px-4 py-3 text-xs font-bold text-gray-700 hover:text-[#e60000]"><BookOpen className="h-3.5 w-3.5" />Tin tức</a>
        </div>
        <details className="group lg:hidden">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between bg-slate-50 px-4 text-sm font-semibold text-slate-800">
            Danh mục gói cước
            <span aria-hidden="true" className="text-lg text-red-700 group-open:rotate-180">⌄</span>
          </summary>
          <div className="grid grid-cols-2 gap-1 px-3 pb-2 text-sm font-semibold text-slate-800">
            <a className="px-2 py-3" href="/">Trang chủ</a>
            {categories.map(([id, label]) => <a className="px-2 py-3" key={id} href={id ? '/goi-cuoc/' + id : '/goi-cuoc'}>{label}</a>)}
            <a className="px-2 py-3" href="/tin-tuc">Tin tức</a>
          </div>
        </details>
      </nav>
    </header>
  );
}
