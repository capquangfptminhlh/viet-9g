import React, { useEffect, useState, useMemo } from 'react';
import { Zap, MonitorPlay, Phone, Crown, LayoutGrid } from 'lucide-react';
import type { VerifiedPackage } from '../data/verified-package';
import PackageCard from './PackageCard';
import { getVerifiedDataDisplay } from './package-display';
import { guideSearch, plainText } from '../lib/guide-search';
import { searchPackages } from '../lib/package-search';

interface PackageGridProps {
  packages: VerifiedPackage[];
  onSelectPackage: (pkgId: string) => void;
  onOpenDetails: (pkg: VerifiedPackage) => void;
  searchQuery: string;
  onSearchReset: () => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function PackageGrid({
  packages,
  onSelectPackage,
  onOpenDetails,
  searchQuery,
  onSearchReset,
  selectedCategory,
  onCategoryChange
}: PackageGridProps) {
  const [filterType, setFilterType] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('popular');
  const [findGuide, setFindGuide] = useState<ReturnType<typeof guideSearch>>();
  const hasQuery = Boolean(searchQuery.trim());
  const filtered = hasQuery || selectedCategory !== 'all' || filterType !== 'all';
  const loadGuides = plainText(searchQuery).length >= 2 && !findGuide;
  useEffect(() => {
    if (!loadGuides) return;
    let active = true;
    import('../data/guide-search-index.json').then(({ default: rows }) => {
      if (active) setFindGuide(() => guideSearch(rows));
    }).catch(() => { /* The catalog filter stays available offline. */ });
    return () => { active = false; };
  }, [loadGuides]);
  const guides = useMemo(() => findGuide?.(searchQuery) ?? [], [findGuide, searchQuery]);
  function reset() {
    setFilterType('all');
    setSortBy('popular');
    onCategoryChange('all');
    onSearchReset();
  }

  const categories = [
    { label: 'Tất cả gói', value: 'all', icon: LayoutGrid, iconColor: 'text-red-500' },
    { label: 'Gói 5G', value: '5g', icon: Zap, iconColor: 'text-orange-500' },
    { label: 'Siêu tốc Data', value: 'data', icon: Zap, iconColor: 'text-red-500' },
    { label: 'Gói MXH', value: 'social', icon: MonitorPlay, iconColor: 'text-blue-600' },
    { label: 'Combo thoại', value: 'combo', icon: Phone, iconColor: 'text-red-400' },
    { label: 'Chu kỳ dài', value: 'long_term', icon: Crown, iconColor: 'text-red-600' },
  ];

  const filteredPackages = useMemo(() => {
    let result = searchPackages(packages, searchQuery);

    // 1. Category
    if (selectedCategory !== 'all') {
      if (selectedCategory === '5g') {
        result = result.filter((p) => p.code.includes('5G'));
      } else {
        result = result.filter((p) => p.category === selectedCategory);
      }
    }

    // Additional price filter
    if (filterType !== 'all') {
      if (filterType === 'under100') result = result.filter((p) => p.price < 100000);
      else if (filterType === '100to150') result = result.filter((p) => p.price >= 100000 && p.price <= 150000);
      else if (filterType === 'over150') result = result.filter((p) => p.price > 150000);
    }

    // Sorting
    if (sortBy === 'price_asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price_desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'data_desc') {
      result.sort((a, b) => {
        const left = getVerifiedDataDisplay(a).dailyDataValue;
        const right = getVerifiedDataDisplay(b).dailyDataValue;
        if (left === undefined) return right === undefined ? 0 : 1;
        if (right === undefined) return -1;
        return right - left;
      });
    }

    return result;
  }, [packages, selectedCategory, searchQuery, filterType, sortBy]);

  return (
    <section id="goi-cuoc" className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      
      <div>
        <h2 className="text-2xl font-bold">So sánh {packages.length} gói cước Viettel</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">Giá và chu kỳ dành cho thuê bao trả trước. Kiểm tra điều kiện riêng của số đang dùng trên My Viettel trước khi đăng ký.</p>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-2 flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* Categories (Left) */}
        <div className="flex flex-wrap items-center gap-1">
          {categories.filter(cat => cat.value === 'all' || cat.value === '5g' || packages.some(p => p.category === cat.value)).map((cat, index) => {
            const Icon = cat.icon;
            const isActive = selectedCategory === cat.value;
            return (
              <React.Fragment key={cat.value}>
                <button
                  type="button"
                  onClick={() => onCategoryChange(cat.value)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-bold whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-red-50 text-red-600 border border-red-200 shadow-sm'
                      : 'text-gray-600 hover:bg-gray-50 border border-transparent'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-red-600' : cat.iconColor}`} />
                  {cat.label}
                </button>
                {/* Subtle divider between items (except last) */}
                {index < categories.length - 1 && (
                  <div className="w-[1px] h-4 bg-gray-200 shrink-0"></div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Dropdowns (Right) */}
        <div className="flex flex-wrap items-center gap-2 md:shrink-0 md:pl-2 md:border-l border-gray-100">
          <div className="relative bg-gray-50 rounded-lg px-3 py-2 flex items-center gap-2 border border-gray-200/60">
             <span className="text-xs text-gray-500 font-medium whitespace-nowrap">Lọc:</span>
             <select
               aria-label="Lọc theo giá"
               value={filterType}
               onChange={(e) => setFilterType(e.target.value)}
               className="bg-transparent text-[13px] font-bold text-gray-800 focus:outline-none cursor-pointer appearance-none pr-4"
             >
               <option value="all">Tất cả</option>
               <option value="under100">Dưới 100k</option>
               <option value="100to150">100k - 150k</option>
               <option value="over150">Trên 150k</option>
             </select>
             <svg className="w-3.5 h-3.5 text-gray-500 absolute right-2 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
          </div>

          <div className="relative bg-gray-50 rounded-lg px-3 py-2 flex items-center gap-2 border border-gray-200/60">
             <span className="text-xs text-gray-500 font-medium whitespace-nowrap">Sắp xếp:</span>
             <select
               aria-label="Sắp xếp gói cước"
               value={sortBy}
               onChange={(e) => setSortBy(e.target.value)}
               className="bg-transparent text-[13px] font-bold text-gray-800 focus:outline-none cursor-pointer appearance-none pr-4"
             >
               <option value="popular">Mặc định</option>
               <option value="price_asc">Giá tăng dần</option>
               <option value="price_desc">Giá giảm dần</option>
               <option value="data_desc">Data nhiều nhất</option>
             </select>
             <svg className="w-3.5 h-3.5 text-gray-500 absolute right-2 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
          </div>
        </div>

      </div>

      <div id="package-search-results" className="scroll-mt-20 rounded-xl focus-visible:outline-teal-700">
      {filtered && (
        <div className="mb-4 rounded-xl border border-slate-200 bg-white px-4 py-2">
          <div className="flex flex-wrap items-center justify-between gap-x-4">
            <p role="status" className="min-w-0 break-words font-semibold text-slate-900">
              {filteredPackages.length} gói phù hợp{hasQuery && <> với “{searchQuery.trim()}”</>}
            </p>
            <div className="flex flex-wrap gap-x-4 text-sm font-semibold text-red-800">
              {hasQuery && <button type="button" className="min-h-12 underline underline-offset-4"
                onClick={() => {
                  const input = document.querySelector<HTMLInputElement>('#package-query');
                  input?.focus();
                  input?.select();
                }}>Sửa tìm kiếm</button>}
              <button type="button" onClick={reset} className="min-h-12 underline underline-offset-4">
                Xóa tìm kiếm và bộ lọc
              </button>
            </div>
          </div>
          {guides.length > 0 && (
            <nav id="package-guide-links" aria-label="Gợi ý tra cứu" className="border-t border-slate-100 pt-3">
              <h3 className="text-sm font-bold text-slate-600">Gợi ý tra cứu</h3>
              {guides.map(g => <a href={g.path} key={g.path} className="flex min-h-12 items-center py-2 font-semibold text-red-800 underline underline-offset-4">{g.label}</a>)}
            </nav>
          )}
        </div>
      )}
      {filteredPackages.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
          {filteredPackages.map((pkg) => (
            <PackageCard
              key={pkg.id}
              pkg={pkg}
              onSelect={onSelectPackage}
              onOpenDetails={onOpenDetails}
            />
          ))}
        </div>
      ) : !guides.length && (
        <div className="rounded-xl border border-dashed border-gray-300 bg-white p-6 text-center">
          <p className="text-sm text-slate-700">Thử nhập mã gói, giá một kỳ hoặc số ngày cần dùng.</p>
          <a href="/goi-cuoc#chon-theo-nhu-cau" className="inline-flex min-h-12 items-center text-sm font-semibold text-red-800 underline">Chọn theo giá, thời hạn và dung lượng</a>
        </div>
      )}
      </div>

    </section>
  );
}
