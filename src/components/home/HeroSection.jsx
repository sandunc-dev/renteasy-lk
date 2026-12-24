import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Building2, Layers, Car, Home, Camera, Wrench, Tent, Laptop, Sparkles } from 'lucide-react';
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
  const [category, setCategory] = useState('all');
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
    if (category !== 'all') params.set('category', category);
    if (district !== 'All Sri Lanka') params.set('district', district);
    if (city !== 'All Cities') params.set('city', city);
    navigate(`/explore?${params.toString()}`);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0B192C] via-[#132A4A] to-[#005BB5] pt-12 pb-14 text-white sm:pt-16 sm:pb-16">
      {/* Subtle Apple-style glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[600px] -translate-x-1/2 rounded-full bg-[#0071E3]/30 blur-3xl" />

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        {/* Main Headline */}
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Rent Anything, Anywhere.
        </h1>
        <p className="mt-2 text-lg font-medium text-blue-100 sm:text-2xl">
          ඕනෑම දෙයක් රෙන්ට් එකට ගන්න
        </p>
        <p className="mx-auto mt-2.5 max-w-xl text-xs text-blue-200/90 sm:text-sm">
          Select a category, district, and city — filter exact features in one click.
        </p>

        {/* Structured Pill Bar: All Categories | District | City | Search */}
        <form
          onSubmit={handleSearch}
          className="mx-auto mt-8 flex max-w-3xl flex-col gap-2 rounded-3xl bg-white p-2 text-[#1D1D1F] shadow-2xl shadow-black/25 sm:flex-row sm:items-center sm:rounded-full"
        >
          {/* 1. All Categories */}
          <div className="flex flex-1 items-center gap-2.5 px-4 py-2.5">
            <Layers className="h-4 w-4 shrink-0 text-[#0071E3]" />
            <div className="w-full text-left">
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#86868B]">
                Category
              </span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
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

          {/* 2. District */}
          <div className="flex flex-1 items-center gap-2.5 px-4 py-2.5">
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

          {/* 3. City */}
          <div className="flex flex-1 items-center gap-2.5 px-4 py-2.5">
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
            className="flex items-center justify-center gap-2 rounded-full bg-[#0071E3] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#0077ED] sm:h-12 sm:w-12 sm:px-0"
            aria-label="Search"
          >
            <Search className="h-5 w-5" />
            <span className="sm:hidden">Find Rentals</span>
          </button>
        </form>

        {/* Quick Category Pills (One-click opens Explore with that category's filters) */}
        <div className="no-scrollbar mt-7 flex items-center justify-start gap-2.5 overflow-x-auto pb-1 sm:flex-wrap sm:justify-center">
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