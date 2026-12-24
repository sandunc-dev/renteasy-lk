import React from 'react';
import { RotateCcw } from 'lucide-react';
import { CATEGORIES, PRICE_RANGES } from '../../data/categories';
import { DISTRICTS } from '../../data/locations';

export default function FilterSidebar({
  selectedCategory,
  onCategoryChange,
  selectedDistrict,
  onDistrictChange,
  selectedPriceIndex,
  onPriceChange,
  subFilters,
  onSubFilterChange,
  onReset,
}) {
  const activeCategoryObj = CATEGORIES.find((c) => c.id === selectedCategory);

  return (
    <aside className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between border-b border-gray-100 pb-3">
        <h2 className="text-base font-bold text-[#1D1D1F]">Filters</h2>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 text-xs font-medium text-[#0071E3] hover:underline"
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      </div>

      <div className="mt-4 space-y-5">
        {/* Category */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#86868B]">
            Category
          </label>
          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="mt-2 w-full rounded-xl border border-gray-200 bg-[#F5F5F7] px-3 py-2.5 text-sm text-[#1D1D1F] focus:border-[#0071E3] focus:bg-white focus:outline-none"
          >
            <option value="all">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name} ({cat.siName})
              </option>
            ))}
          </select>
        </div>

        {/* Dynamic Sub-Filters based on Category */}
        {activeCategoryObj?.subFilters?.map((sf) => (
          <div key={sf.key}>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#86868B]">
              {sf.label}
            </label>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {sf.options.map((opt) => {
                const isSelected = (subFilters[sf.key] || 'All') === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => onSubFilterChange(sf.key, opt)}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                      isSelected
                        ? 'bg-[#0071E3] text-white'
                        : 'bg-[#F5F5F7] text-[#1D1D1F] hover:bg-gray-200/70'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {/* District */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#86868B]">
            District
          </label>
          <select
            value={selectedDistrict}
            onChange={(e) => onDistrictChange(e.target.value)}
            className="mt-2 w-full rounded-xl border border-gray-200 bg-[#F5F5F7] px-3 py-2.5 text-sm text-[#1D1D1F] focus:border-[#0071E3] focus:bg-white focus:outline-none"
          >
            {DISTRICTS.map((dist) => (
              <option key={dist} value={dist}>
                {dist}
              </option>
            ))}
          </select>
        </div>

        {/* Price Range */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#86868B]">
            Price Range
          </label>
          <div className="mt-2 space-y-1.5">
            {PRICE_RANGES.map((range, idx) => (
              <label key={range.label} className="flex cursor-pointer items-center gap-2.5 text-sm">
                <input
                  type="radio"
                  name="priceRange"
                  checked={selectedPriceIndex === idx}
                  onChange={() => onPriceChange(idx)}
                  className="h-4 w-4 accent-[#0071E3]"
                />
                <span className="text-[#1D1D1F]">{range.label}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}