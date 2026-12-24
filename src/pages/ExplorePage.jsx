import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, MapPin, Building2, Layers, RotateCcw, SlidersHorizontal, ChevronDown, ChevronUp } from 'lucide-react';
import RentalCard from '../components/listings/RentalCard';
import { CATEGORIES, PRICE_RANGES } from '../data/categories';
import { DISTRICTS, CITIES_BY_DISTRICT } from '../data/locations';

export default function ExplorePage({ listings, savedIds, onToggleSave }) {
  const [searchParams, setSearchParams] = useSearchParams();

  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [selectedDistrict, setSelectedDistrict] = useState(searchParams.get('district') || 'All Sri Lanka');
  const [selectedCity, setSelectedCity] = useState(searchParams.get('city') || 'All Cities');
  const [selectedSubType, setSelectedSubType] = useState('All');
  const [selectedPriceIndex, setSelectedPriceIndex] = useState(0);
  const [radioFilters, setRadioFilters] = useState({});
  const [checkboxFilters, setCheckboxFilters] = useState({});
  const [selectFilters, setSelectFilters] = useState({});
  const [filtersExpanded, setFiltersExpanded] = useState(true);

  useEffect(() => {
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
    setFiltersExpanded(true);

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

  const toggleCheckbox = (key) => {
    setCheckboxFilters((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleReset = () => {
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

  const filteredListings = useMemo(() => {
    const priceRange = PRICE_RANGES[selectedPriceIndex] || PRICE_RANGES[0];

    return listings.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (selectedDistrict !== 'All Sri Lanka' && item.district !== selectedDistrict) return false;
      if (selectedCity !== 'All Cities' && item.city?.toLowerCase() !== selectedCity.toLowerCase()) return false;
      if (selectedSubType !== 'All' && item.subType !== selectedSubType) return false;
      if (item.price < priceRange.min || item.price > priceRange.max) return false;

      // Radio filters (e.g., bedrooms, parking, transmission)
      for (const [key, val] of Object.entries(radioFilters)) {
        if (!val || val === 'All') continue;
        if (item.specs?.[key] !== val) return false;
      }

      // Select filters (e.g., persons, gender, fuel)
      for (const [key, val] of Object.entries(selectFilters)) {
        if (!val || val === 'All') continue;
        if (item.specs?.[key] !== val) return false;
      }

      // Checkbox filters (e.g., attachedBath, separateWater, separateElectricity, garbageDisposal)
      for (const [key, isChecked] of Object.entries(checkboxFilters)) {
        if (!isChecked) continue;
        if (!item.specs?.[key]) return false;
      }

      return true;
    });
  }, [
    listings,
    selectedCategory,
    selectedDistrict,
    selectedCity,
    selectedSubType,
    selectedPriceIndex,
    radioFilters,
    selectFilters,
    checkboxFilters,
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 pb-24 sm:px-6 lg:px-8">
      {/* Top Structured Filter Pill Bar: All Categories | District | City | Search */}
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

          {/* Search Icon Badge */}
          <div className="flex items-center justify-end px-2">
            <div className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#0071E3] px-5 text-sm font-semibold text-white sm:w-11 sm:px-0">
              <Search className="h-4 w-4" />
              <span className="sm:hidden">Showing {filteredListings.length}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Category-Specific Filter Box (Appears below bar when a category is selected) */}
      {activeCategoryObj && (
        <div className="mx-auto mt-5 max-w-5xl rounded-3xl border border-gray-200/90 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-[#0071E3]" />
              <h2 className="text-sm font-bold text-[#1D1D1F] sm:text-base">
                {activeCategoryObj.name} Filters ({activeCategoryObj.siName})
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#0071E3] hover:underline"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
              <button
                type="button"
                onClick={() => setFiltersExpanded(!filtersExpanded)}
                className="rounded-full bg-[#F5F5F7] p-1.5 text-[#1D1D1F]"
              >
                {filtersExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {filtersExpanded && (
            <div className="mt-5 space-y-6">
              {/* Sub-type Pills */}
              {activeCategoryObj.subTypes?.length > 0 && (
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#86868B]">
                    Type
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {activeCategoryObj.subTypes.map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setSelectedSubType(st)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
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

              {/* Sketch Layout: Left Radio Groups (Bedrooms, Parking) + Right Additional Checkboxes & Select Dropdowns (Persons, Gender) */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {/* Left Column: Radio Option Lists */}
                <div className="space-y-5">
                  {activeCategoryObj.radioGroups?.map((rg) => (
                    <div key={rg.key} className="rounded-2xl bg-[#F5F5F7]/70 p-4">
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
                </div>

                {/* Right Column: Additional Checkboxes + Dropdowns (Persons / Gender) + Price */}
                <div className="space-y-5">
                  {activeCategoryObj.checkboxFilters?.length > 0 && (
                    <div className="rounded-2xl bg-[#F5F5F7]/70 p-4">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#1D1D1F]">
                        Additional Filters
                      </h3>
                      <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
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

                  {/* Select Dropdowns (Persons, Gender, etc.) + Price Range */}
                  <div className="grid grid-cols-1 gap-3 rounded-2xl bg-[#F5F5F7]/70 p-4 sm:grid-cols-2">
                    {activeCategoryObj.selectGroups?.map((sg) => (
                      <div key={sg.key}>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#1D1D1F]">
                          {sg.label}
                        </label>
                        <select
                          value={selectFilters[sg.key] || 'All'}
                          onChange={(e) =>
                            setSelectFilters((prev) => ({ ...prev, [sg.key]: e.target.value }))
                          }
                          className="mt-1.5 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-[#1D1D1F] focus:border-[#0071E3] focus:outline-none"
                        >
                          {sg.options.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    ))}

                    <div className={activeCategoryObj.selectGroups?.length ? 'sm:col-span-2' : 'sm:col-span-2'}>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#1D1D1F]">
                        Price Range
                      </label>
                      <select
                        value={selectedPriceIndex}
                        onChange={(e) => setSelectedPriceIndex(Number(e.target.value))}
                        className="mt-1.5 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-[#1D1D1F] focus:border-[#0071E3] focus:outline-none"
                      >
                        {PRICE_RANGES.map((r, idx) => (
                          <option key={r.label} value={idx}>
                            {r.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Results Header */}
      <div className="mt-8 mb-5 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-[#1D1D1F]">
            {activeCategoryObj ? activeCategoryObj.name : 'All Available Rentals'}
          </h1>
          <p className="text-xs text-[#86868B]">
            Showing {filteredListings.length} {filteredListings.length === 1 ? 'listing' : 'listings'}
          </p>
        </div>

        {(selectedCategory !== 'all' || selectedDistrict !== 'All Sri Lanka') && (
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-[#0071E3] hover:underline"
          >
            Clear All Filters
          </button>
        )}
      </div>

      {/* Results Grid */}
      {filteredListings.length === 0 ? (
        <div className="rounded-3xl border border-gray-200 bg-white p-12 text-center">
          <p className="text-base font-semibold text-[#1D1D1F]">No matching rentals found</p>
          <p className="mt-1 text-sm text-[#86868B]">
            Try changing a filter option or selecting "All" to see more listings.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-4 rounded-full bg-[#0071E3] px-5 py-2 text-sm font-medium text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
  );
}