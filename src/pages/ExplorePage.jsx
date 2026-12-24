import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import FilterSidebar from '../components/listings/FilterSidebar';
import RentalCard from '../components/listings/RentalCard';
import { PRICE_RANGES } from '../data/categories';

export default function ExplorePage({ listings, savedIds, onToggleSave }) {
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [selectedDistrict, setSelectedDistrict] = useState(searchParams.get('district') || 'All Sri Lanka');
  const [selectedPriceIndex, setSelectedPriceIndex] = useState(0);
  const [subFilters, setSubFilters] = useState({});
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
    setSelectedCategory(searchParams.get('category') || 'all');
    setSelectedDistrict(searchParams.get('district') || 'All Sri Lanka');
  }, [searchParams]);

  const handleCategoryChange = (catId) => {
    setSelectedCategory(catId);
    setSubFilters({});
    const next = new URLSearchParams(searchParams);
    if (catId === 'all') next.delete('category');
    else next.set('category', catId);
    setSearchParams(next);
  };

  const handleSubFilterChange = (key, value) => {
    setSubFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    setQuery('');
    setSelectedCategory('all');
    setSelectedDistrict('All Sri Lanka');
    setSelectedPriceIndex(0);
    setSubFilters({});
    setSearchParams({});
  };

  const filteredListings = useMemo(() => {
    const priceRange = PRICE_RANGES[selectedPriceIndex] || PRICE_RANGES[0];

    return listings.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (selectedDistrict !== 'All Sri Lanka' && item.district !== selectedDistrict) return false;
      if (item.price < priceRange.min || item.price > priceRange.max) return false;

      if (query.trim()) {
        const q = query.toLowerCase();
        const matchTitle = item.title?.toLowerCase().includes(q);
        const matchSi = item.siTitle?.toLowerCase().includes(q);
        const matchCity = item.city?.toLowerCase().includes(q);
        const matchDesc = item.description?.toLowerCase().includes(q);
        if (!matchTitle && !matchSi && !matchCity && !matchDesc) return false;
      }

      for (const [key, val] of Object.entries(subFilters)) {
        if (!val || val === 'All') continue;
        if (key === 'subType') {
          if (item.subType !== val) return false;
        } else if (item.specs?.[key] !== val) {
          return false;
        }
      }

      return true;
    });
  }, [listings, query, selectedCategory, selectedDistrict, selectedPriceIndex, subFilters]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Search & Mobile Filter Trigger */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#1D1D1F]">Explore Rentals</h1>
          <p className="text-xs text-[#86868B] sm:text-sm">
            Showing {filteredListings.length} available {filteredListings.length === 1 ? 'item' : 'items'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative flex-1 sm:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#86868B]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search items, rooms, city..."
              className="w-full rounded-full border border-gray-200 bg-white py-2 pl-10 pr-4 text-sm text-[#1D1D1F] focus:border-[#0071E3] focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-[#1D1D1F] lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4 text-[#0071E3]" />
            <span>Filters</span>
          </button>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        {/* Desktop Sidebar */}
        <div className="hidden lg:block">
          <FilterSidebar
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
            selectedDistrict={selectedDistrict}
            onDistrictChange={setSelectedDistrict}
            selectedPriceIndex={selectedPriceIndex}
            onPriceChange={setSelectedPriceIndex}
            subFilters={subFilters}
            onSubFilterChange={handleSubFilterChange}
            onReset={handleReset}
          />
        </div>

        {/* Mobile Filter Drawer */}
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 flex flex-col bg-black/40 backdrop-blur-sm lg:hidden">
            <div className="mt-auto max-h-[85vh] overflow-y-auto rounded-t-3xl bg-[#F5F5F7] p-4">
              <div className="mb-3 flex items-center justify-between px-1">
                <span className="text-base font-bold text-[#1D1D1F]">Filter Rentals</span>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="rounded-full bg-white p-1.5 text-gray-600 shadow-sm"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <FilterSidebar
                selectedCategory={selectedCategory}
                onCategoryChange={handleCategoryChange}
                selectedDistrict={selectedDistrict}
                onDistrictChange={setSelectedDistrict}
                selectedPriceIndex={selectedPriceIndex}
                onPriceChange={setSelectedPriceIndex}
                subFilters={subFilters}
                onSubFilterChange={handleSubFilterChange}
                onReset={handleReset}
              />
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="mt-4 w-full rounded-full bg-[#0071E3] py-3 text-sm font-semibold text-white"
              >
                Show {filteredListings.length} Results
              </button>
            </div>
          </div>
        )}

        {/* Listings Grid */}
        <div className="lg:col-span-3">
          {filteredListings.length === 0 ? (
            <div className="rounded-2xl border border-gray-200 bg-white p-12 text-center">
              <p className="text-base font-semibold text-[#1D1D1F]">No matching rentals found</p>
              <p className="mt-1 text-sm text-[#86868B]">
                Try changing your category, district, or clearing your filters.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-4 rounded-full bg-[#0071E3] px-5 py-2 text-sm font-medium text-white"
              >
                Reset All Filters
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