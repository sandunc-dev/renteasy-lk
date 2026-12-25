import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  MapPin,
  Building2,
  Layers,
  RotateCcw,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  X,
} from 'lucide-react';
import RentalCard from '../components/listings/RentalCard';
import { CATEGORIES, PRICE_RANGES } from '../data/categories';
import { DISTRICTS, CITIES_BY_DISTRICT } from '../data/locations';

export default function ExplorePage({ listings, savedIds, onToggleSave }) {
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [selectedDistrict, setSelectedDistrict] = useState(searchParams.get('district') || 'All Sri Lanka');
  const [selectedCity, setSelectedCity] = useState(searchParams.get('city') || 'All Cities');
  const [selectedSubType, setSelectedSubType] = useState('All');
  const [selectedPriceIndex, setSelectedPriceIndex] = useState(0);
  const [radioFilters, setRadioFilters] = useState({});
  const [checkboxFilters, setCheckboxFilters] = useState({});
  const [selectFilters, setSelectFilters] = useState({});
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setSearchQuery(searchParams.get('q') || '');
    setSelectedCategory(searchParams.get('category') || 'all');
    setSelectedDistrict(searchParams.get('district') || 'All Sri Lanka');
    setSelectedCity(searchParams.get('city') || 'All Cities');
  }, [searchParams]);

  const activeCategoryObj = CATEGORIES.find((c) => c.id === selectedCategory);

  const availableCities =
    selectedDistrict !== 'All Sri Lanka' && CITIES_BY_DISTRICT[selectedDistrict]
      ? CITIES_BY_DISTRICT[selectedDistrict]
      : ['All Cities'];

  const handleCategoryChange = (catId) => {
    setSelectedCategory(catId);
    setSelectedSubType('All');
    setRadioFilters({});
    setCheckboxFilters({});
    setSelectFilters({});

    const next = new URLSearchParams(searchParams);
    if (catId === 'all') next.delete('category');
    else next.set('category', catId);
    setSearchParams(next);
  };

  const handleDistrictChange = (dist) => {
    setSelectedDistrict(dist);
    setSelectedCity('All Cities');
    const next = new URLSearchParams(searchParams);
    if (dist === 'All Sri Lanka') next.delete('district');
    else next.set('district', dist);
    next.delete('city');
    setSearchParams(next);
  };

  const handleCityChange = (city) => {
    setSelectedCity(city);
    const next = new URLSearchParams(searchParams);
    if (city === 'All Cities') next.delete('city');
    else next.set('city', city);
    setSearchParams(next);
  };

  const clearSearchQuery = () => {
    setSearchQuery('');
    const next = new URLSearchParams(searchParams);
    next.delete('q');
    setSearchParams(next);
  };

  const toggleCheckbox = (key) => {
    setCheckboxFilters((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleReset = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedDistrict('All Sri Lanka');
    setSelectedCity('All Cities');
    setSelectedSubType('All');
    setSelectedPriceIndex(0);
    setRadioFilters({});
    setCheckboxFilters({});
    setSelectFilters({});
    setSearchParams({});
  };

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (selectedSubType !== 'All') count++;
    if (selectedPriceIndex !== 0) count++;
    Object.values(radioFilters).forEach((v) => {
      if (v && v !== 'All') count++;
    });
    Object.values(selectFilters).forEach((v) => {
      if (v && v !== 'All') count++;
    });
    Object.values(checkboxFilters).forEach((v) => {
      if (v) count++;
    });
    return count;
  }, [selectedSubType, selectedPriceIndex, radioFilters, selectFilters, checkboxFilters]);

  const filteredListings = useMemo(() => {
    const priceRange = PRICE_RANGES[selectedPriceIndex] || PRICE_RANGES[0];
    const q = searchQuery.trim().toLowerCase();

    return listings.filter((item) => {
      if (q) {
        const haystack = [
          item.title,
          item.siTitle,
          item.description,
          item.city,
          item.district,
          item.subType,
          item.specs?.landmark,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (selectedDistrict !== 'All Sri Lanka' && item.district !== selectedDistrict) return false;
      if (selectedCity !== 'All Cities' && item.city?.toLowerCase() !== selectedCity.toLowerCase()) return false;
      if (selectedSubType !== 'All' && item.subType !== selectedSubType) return false;
      if (item.price < priceRange.min || item.price > priceRange.max) return false;

      for (const [key, val] of Object.entries(radioFilters)) {
        if (!val || val === 'All') continue;
        if (item.specs?.[key] !== val) return false;
      }

      for (const [key, val] of Object.entries(selectFilters)) {
        if (!val || val === 'All') continue;
        if (item.specs?.[key] !== val) return false;
      }

      for (const [key, isChecked] of Object.entries(checkboxFilters)) {
        if (!isChecked) continue;
        if (!item.specs?.[key]) return false;
      }

      return true;
    });
  }, [
    listings,
    searchQuery,
    selectedCategory,
    selectedDistrict,
    selectedCity,
    selectedSubType,
    selectedPriceIndex,
    radioFilters,
    selectFilters,
    checkboxFilters,
  ]);

  const renderSidebarFilters = () => (
    <div className="space-y-5">
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-[#1D1D1F]">
          Price Range
        </label>
        <select
          value={selectedPriceIndex}
          onChange={(e) => setSelectedPriceIndex(Number(e.target.value))}
          className="mt-2 w-full rounded-xl border border-gray-200 bg-[#F5F5F7] px-3 py-2.5 text-sm font-medium text-[#1D1D1F] focus:border-[#0071E3] focus:bg-white focus:outline-none"
        >
          {PRICE_RANGES.map((r, idx) => (
            <option key={r.label} value={idx}>
              {r.label}
            </option>
          ))}
        </select>
      </div>

      {activeCategoryObj ? (
        <>
          {activeCategoryObj.subTypes?.length > 0 && (
            <div className="border-t border-gray-100 pt-4">
              <span className="block text-xs font-bold uppercase tracking-wider text-[#1D1D1F]">
                Type
              </span>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {activeCategoryObj.subTypes.map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setSelectedSubType(st)}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                      selectedSubType === st
                        ? 'bg-[#0071E3] text-white shadow-sm'
                        : 'bg-[#F5F5F7] text-[#1D1D1F] hover:bg-gray-200/70'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeCategoryObj.radioGroups?.map((rg) => (
            <div key={rg.key} className="border-t border-gray-100 pt-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#1D1D1F]">
                {rg.label}
              </h3>
              <div className="mt-2.5 space-y-2">
                {rg.options.map((opt) => {
                  const checked = (radioFilters[rg.key] || 'All') === opt;
                  return (
                    <label key={opt} className="flex cursor-pointer items-center gap-2.5 text-sm">
                      <input
                        type="radio"
                        name={rg.key}
                        checked={checked}
                        onChange={() =>
                          setRadioFilters((prev) => ({ ...prev, [rg.key]: opt }))
                        }
                        className="h-4 w-4 accent-[#0071E3]"
                      />
                      <span className="text-[#1D1D1F]">{opt}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          ))}

          {activeCategoryObj.checkboxFilters?.length > 0 && (
            <div className="border-t border-gray-100 pt-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#1D1D1F]">
                Additional Filters
              </h3>
              <div className="mt-2.5 space-y-2">
                {activeCategoryObj.checkboxFilters.map((cb) => (
                  <label key={cb.key} className="flex cursor-pointer items-center gap-2.5 text-sm">
                    <input
                      type="checkbox"
                      checked={Boolean(checkboxFilters[cb.key])}
                      onChange={() => toggleCheckbox(cb.key)}
                      className="h-4 w-4 rounded accent-[#0071E3]"
                    />
                    <span className="text-[#1D1D1F]">{cb.label}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {activeCategoryObj.selectGroups?.length > 0 && (
            <div className="grid grid-cols-2 gap-3 border-t border-gray-100 pt-4">
              {activeCategoryObj.selectGroups.map((sg) => (
                <div key={sg.key}>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#1D1D1F]">
                    {sg.label}
                  </label>
                  <select
                    value={selectFilters[sg.key] || 'All'}
                    onChange={(e) =>
                      setSelectFilters((prev) => ({ ...prev, [sg.key]: e.target.value }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-gray-200 bg-[#F5F5F7] px-2.5 py-2 text-sm text-[#1D1D1F] focus:border-[#0071E3] focus:bg-white focus:outline-none"
                  >
                    {sg.options.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          )}
        </>
      ) : (
        <div className="rounded-2xl bg-[#F5F5F7] p-3.5 text-xs leading-relaxed text-[#86868B]">
          Select a specific category above (such as <strong className="text-[#1D1D1F]">Spaces &amp; Rooms</strong> or <strong className="text-[#1D1D1F]">Vehicles</strong>) to unlock detailed feature filters.
        </div>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 pb-24 sm:px-6 lg:px-8">
      {/* Top Structured Filter Pill Bar */}
      <div className="mx-auto max-w-4xl rounded-3xl border border-gray-200 bg-white p-2 shadow-sm sm:rounded-full">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          {/* Category */}
          <div className="flex flex-1 items-center gap-2.5 px-4 py-2">
            <Layers className="h-4 w-4 shrink-0 text-[#0071E3]" />
            <div className="w-full">
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#86868B]">
                Category
              </span>
              <select
                value={selectedCategory}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="w-full bg-transparent text-sm font-semibold text-[#1D1D1F] focus:outline-none"
              >
                <option value="all">All Categories</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="hidden h-8 w-px bg-gray-200 sm:block" />

          {/* District */}
          <div className="flex flex-1 items-center gap-2.5 px-4 py-2">
            <MapPin className="h-4 w-4 shrink-0 text-[#0071E3]" />
            <div className="w-full">
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#86868B]">
                District
              </span>
              <select
                value={selectedDistrict}
                onChange={(e) => handleDistrictChange(e.target.value)}
                className="w-full bg-transparent text-sm font-semibold text-[#1D1D1F] focus:outline-none"
              >
                {DISTRICTS.map((dist) => (
                  <option key={dist} value={dist}>
                    {dist}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="hidden h-8 w-px bg-gray-200 sm:block" />

          {/* City */}
          <div className="flex flex-1 items-center gap-2.5 px-4 py-2">
            <Building2 className="h-4 w-4 shrink-0 text-[#0071E3]" />
            <div className="w-full">
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#86868B]">
                City
              </span>
              <select
                value={selectedCity}
                onChange={(e) => handleCityChange(e.target.value)}
                disabled={selectedDistrict === 'All Sri Lanka'}
                className="w-full bg-transparent text-sm font-semibold text-[#1D1D1F] focus:outline-none disabled:text-gray-400"
              >
                {availableCities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center justify-end px-2">
            <div className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#0071E3] px-5 text-sm font-semibold text-white sm:w-11 sm:px-0">
              <Search className="h-4 w-4" />
              <span className="sm:hidden">Showing {filteredListings.length}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Active Search Keyword Pill (If user searched from Home) */}
      {searchQuery && (
        <div className="mx-auto mt-3 flex max-w-4xl items-center gap-2">
          <span className="text-xs text-[#86868B]">Search results for:</span>
          <button
            type="button"
            onClick={clearSearchQuery}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0071E3]/10 px-3 py-1 text-xs font-bold text-[#0071E3]"
          >
            <span>"{searchQuery}"</span>
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Mobile Collapsible Filter Toggle */}
      <div className="mt-4 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
          className="flex w-full items-center justify-between rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-[#1D1D1F] shadow-sm"
        >
          <span className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-[#0071E3]" />
            <span>{mobileFiltersOpen ? 'Hide Filters' : 'More Filters'}</span>
            {activeFilterCount > 0 && (
              <span className="rounded-full bg-[#0071E3] px-2 py-0.5 text-[11px] font-bold text-white">
                {activeFilterCount}
              </span>
            )}
          </span>
          {mobileFiltersOpen ? (
            <ChevronUp className="h-4 w-4 text-[#86868B]" />
          ) : (
            <ChevronDown className="h-4 w-4 text-[#86868B]" />
          )}
        </button>

        {mobileFiltersOpen && (
          <div className="mt-3 rounded-3xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between border-b border-gray-100 pb-3">
              <span className="text-sm font-bold text-[#1D1D1F]">Filter Options</span>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0071E3]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset All
              </button>
            </div>
            {renderSidebarFilters()}
          </div>
        )}
      </div>

      {/* Main Two-Column Layout */}
      <div className="mt-6 grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
        <aside className="sticky top-20 hidden rounded-3xl border border-gray-200/90 bg-white p-5 shadow-sm lg:col-span-3 lg:block">
          <div className="mb-4 flex items-center justify-between border-b border-gray-100 pb-3">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-[#0071E3]" />
              <h2 className="text-sm font-bold text-[#1D1D1F]">Filters</h2>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0071E3] hover:underline"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>

          {renderSidebarFilters()}
        </aside>

        <div className="lg:col-span-9">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-[#1D1D1F]">
                {activeCategoryObj ? activeCategoryObj.name : 'All Available Rentals'}
              </h1>
              <p className="text-xs text-[#86868B]">
                Showing {filteredListings.length} {filteredListings.length === 1 ? 'listing' : 'listings'}
              </p>
            </div>

            {(selectedCategory !== 'all' || selectedDistrict !== 'All Sri Lanka' || activeFilterCount > 0 || searchQuery) && (
              <button
                type="button"
                onClick={handleReset}
                className="text-xs font-semibold text-[#0071E3] hover:underline"
              >
                Clear All
              </button>
            )}
          </div>

          {filteredListings.length === 0 ? (
            <div className="rounded-3xl border border-gray-200 bg-white p-12 text-center">
              <p className="text-base font-semibold text-[#1D1D1F]">No matching rentals found</p>
              <p className="mt-1 text-sm text-[#86868B]">
                Try changing a filter option or clearing your search term.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-4 rounded-full bg-[#0071E3] px-5 py-2 text-sm font-semibold text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filteredListings.map((item) => (
                <RentalCard
                  key={item.id}
                  item={item}
                  isSaved={savedIds.includes(item.id)}
                  onToggleSave={onToggleSave}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}