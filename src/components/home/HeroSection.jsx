import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Layers, Car, Home, Camera, Wrench, Tent, Laptop, Sparkles } from 'lucide-react';
import { CATEGORIES } from '../../data/categories';
import { DISTRICTS } from '../../data/locations';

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
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [district, setDistrict] = useState('All Sri Lanka');

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (category !== 'all') params.set('category', category);
    if (district !== 'All Sri Lanka') params.set('district', district);
    navigate(`/explore?${params.toString()}`);
  };

  return (
    <section className="border-b border-gray-200/70 bg-white pt-10 pb-12 sm:pt-16 sm:pb-16">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        {/* Main Headline */}
        <h1 className="text-3xl font-bold tracking-tight text-[#1D1D1F] sm:text-5xl">
          Rent Anything, Anywhere.
        </h1>
        <p className="mt-2 text-lg font-medium text-[#1D1D1F]/80 sm:text-2xl">
          ඕනෑම දෙයක් රෙන්ට් එකට ගන්න
        </p>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-[#86868B] sm:text-base">
          Vehicles, boarding rooms, cameras, tools, outdoor gear, and spaces from verified locals across Sri Lanka.
        </p>

        {/* Pill Search Bar */}
        <form
          onSubmit={handleSearch}
          className="mx-auto mt-8 flex max-w-3xl flex-col gap-2 rounded-3xl border border-gray-200 bg-white p-2 shadow-lg shadow-gray-200/50 sm:flex-row sm:items-center sm:rounded-full"
        >
          {/* Keyword Input */}
          <div className="flex flex-1 items-center gap-2.5 px-4 py-2">
            <Search className="h-4 w-4 shrink-0 text-[#86868B]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="What do you need? (e.g. Boarding room, Axio, Drone...)"
              className="w-full bg-transparent text-sm text-[#1D1D1F] placeholder-[#86868B] focus:outline-none"
            />
          </div>

          <div className="hidden h-6 w-px bg-gray-200 sm:block" />

          {/* Category Dropdown */}
          <div className="flex items-center gap-2 px-4 py-2 sm:w-44">
            <Layers className="h-4 w-4 shrink-0 text-[#86868B]" />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-transparent text-sm text-[#1D1D1F] focus:outline-none"
            >
              <option value="all">All Categories</option>
              {CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="hidden h-6 w-px bg-gray-200 sm:block" />

          {/* Location Dropdown */}
          <div className="flex items-center gap-2 px-4 py-2 sm:w-44">
            <MapPin className="h-4 w-4 shrink-0 text-[#86868B]" />
            <select
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="w-full bg-transparent text-sm text-[#1D1D1F] focus:outline-none"
            >
              {DISTRICTS.map((dist) => (
                <option key={dist} value={dist}>
                  {dist}
                </option>
              ))}
            </select>
          </div>

          {/* Search Submit Button */}
          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-full bg-[#0071E3] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#0077ED] sm:h-11 sm:w-11 sm:px-0"
            aria-label="Search"
          >
            <Search className="h-4 w-4" />
            <span className="sm:hidden">Search Rentals</span>
          </button>
        </form>

        {/* Quick Category Pills */}
        <div className="no-scrollbar mt-7 flex items-center justify-start gap-2.5 overflow-x-auto pb-1 sm:flex-wrap sm:justify-center">
          {CATEGORIES.map((cat) => {
            const Icon = ICON_MAP[cat.icon] || Layers;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => navigate(`/explore?category=${cat.id}`)}
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-gray-200/90 bg-[#F5F5F7] px-4 py-2 text-xs font-medium text-[#1D1D1F] transition hover:border-[#0071E3]/40 hover:bg-white hover:shadow-sm"
              >
                <Icon className="h-3.5 w-3.5 text-[#0071E3]" />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}