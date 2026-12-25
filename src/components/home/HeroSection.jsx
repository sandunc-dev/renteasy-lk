import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  MapPin,
  Building2,
  Layers,
  Car,
  Home,
  Camera,
  Wrench,
  Tent,
  Laptop,
  Sparkles,
} from 'lucide-react';
import { CATEGORIES } from '../../data/categories';
import { DISTRICTS, CITIES_BY_DISTRICT } from '../../data/locations';

const ICON_MAP = {
  Car,
  Home,
  Camera,
  Wrench,
  Tent,
  Laptop,
  Sparkles,
};

export default function HeroSection() {
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState('');
  const [district, setDistrict] = useState('All Sri Lanka');
  const [city, setCity] = useState('All Cities');

  const availableCities =
    district !== 'All Sri Lanka' && CITIES_BY_DISTRICT[district]
      ? CITIES_BY_DISTRICT[district]
      : ['All Cities'];

  const handleDistrictChange = (newDist) => {
    setDistrict(newDist);
    setCity('All Cities');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchText.trim()) params.set('q', searchText.trim());
    if (district !== 'All Sri Lanka') params.set('district', district);
    if (city !== 'All Cities') params.set('city', city);
    navigate(`/explore?${params.toString()}`);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0B192C] via-[#132A4A] to-[#005BB5] pt-8 pb-10 text-white sm:pt-14 sm:pb-14">
      {/* Subtle Apple-style glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[600px] -translate-x-1/2 rounded-full bg-[#0071E3]/30 blur-3xl" />

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        {/* Main Headline */}
        <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-5xl">
          Rent Anything, Anywhere.
        </h1>
        <p className="mt-1.5 text-base font-medium text-blue-100 sm:mt-2 sm:text-2xl">
          ඕනෑම දෙයක් රෙන්ට් එකට ගන්න
        </p>

        {/* Clean Pill Search Bar: Text Search | District | City | Find Rentals */}
        <form
          onSubmit={handleSearch}
          className="mx-auto mt-6 flex max-w-3xl flex-col gap-1.5 rounded-3xl bg-white p-2 text-[#1D1D1F] shadow-2xl shadow-black/25 sm:mt-8 sm:flex-row sm:items-center sm:gap-2 sm:rounded-full"
        >
          {/* 1. Clean Text Search */}
          <div className="flex flex-[1.3] items-center gap-2.5 px-4 py-2">
            <Search className="h-4 w-4 shrink-0 text-[#0071E3]" />
            <div className="w-full text-left">
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#86868B]">
                Search
              </span>
              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Room, Axio, DSLR, Tent..."
                className="w-full bg-transparent text-sm font-semibold text-[#1D1D1F] placeholder:font-normal placeholder:text-gray-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="hidden h-8 w-px bg-gray-200 sm:block" />
          <div className="mx-4 h-px bg-gray-100 sm:hidden" />

          {/* 2. District */}
          <div className="flex flex-1 items-center gap-2.5 px-4 py-2">
            <MapPin className="h-4 w-4 shrink-0 text-[#0071E3]" />
            <div className="w-full text-left">
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#86868B]">
                District
              </span>
              <select
                value={district}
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
          <div className="mx-4 h-px bg-gray-100 sm:hidden" />

          {/* 3. City */}
          <div className="flex flex-1 items-center gap-2.5 px-4 py-2">
            <Building2 className="h-4 w-4 shrink-0 text-[#0071E3]" />
            <div className="w-full text-left">
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#86868B]">
                City
              </span>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                disabled={district === 'All Sri Lanka'}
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

          {/* 4. Search Button */}
          <button
            type="submit"
            className="mt-1 flex items-center justify-center gap-2 rounded-full bg-[#0071E3] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#0077ED] active:scale-[0.99] sm:mt-0 sm:h-12 sm:w-12 sm:px-0"
            aria-label="Search"
          >
            <Search className="h-5 w-5" />
            <span className="sm:hidden">Find Rentals</span>
          </button>
        </form>

        {/* Desktop-Only Category Pills (Hidden on mobile since HomePage has the 4x2 Category Grid right below) */}
        <div className="mt-7 hidden flex-wrap items-center justify-center gap-2.5 md:flex">
          {CATEGORIES.map((cat) => {
            const Icon = ICON_MAP[cat.icon] || Layers;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => navigate(`/explore?category=${cat.id}`)}
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-white backdrop-blur-md transition hover:bg-white hover:text-[#1D1D1F]"
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}