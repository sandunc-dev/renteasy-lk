import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Home,
  Car,
  Camera,
  Wrench,
  Tent,
  Laptop,
  Sparkles,
  Layers,
  ShieldCheck,
  PhoneCall,
  Zap,
} from 'lucide-react';
import HeroSection from '../components/home/HeroSection';
import RentalCard from '../components/listings/RentalCard';
import { CATEGORIES } from '../data/categories';

const ICON_MAP = {
  Home,
  Car,
  Camera,
  Wrench,
  Tent,
  Laptop,
  Sparkles,
};

export default function HomePage({ listings = [], savedIds = [], onToggleSave }) {
  const featuredListings = listings.slice(0, 8);
  const recentSpaces = listings.filter((l) => l.category === 'spaces').slice(0, 6);

  return (
    <div className="pb-24 md:pb-16">
      {/* Top Structured Hero Search */}
      <HeroSection />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 1. MOBILE QUICK CATEGORY GRID (4x2 App Icon Grid on Mobile, Hidden on Desktop since Hero has Pills) */}
        <section className="mt-7 md:hidden">
          <div className="mb-3.5 flex items-center justify-between">
            <h2 className="text-base font-extrabold tracking-tight text-[#14213D]">
              Browse Categories
            </h2>
            <Link
              to="/explore"
              className="text-xs font-semibold text-[#0071E3] active:opacity-75"
            >
              See all
            </Link>
          </div>

          <div className="grid grid-cols-4 gap-2.5">
            {CATEGORIES.map((cat) => {
              const Icon = ICON_MAP[cat.icon] || Layers;
              return (
                <Link
                  key={cat.id}
                  to={`/explore?category=${cat.id}`}
                  className="flex flex-col items-center rounded-2xl border border-gray-200/80 bg-white p-3 text-center shadow-xs transition active:scale-95"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0071E3]/10 text-[#0071E3]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="mt-2 line-clamp-1 text-[11px] font-bold text-[#1D1D1F]">
                    {cat.name.split(' ')[0]}
                  </span>
                </Link>
              );
            })}

            {/* 8th Grid Item: All Items */}
            <Link
              to="/explore"
              className="flex flex-col items-center rounded-2xl border border-gray-200/80 bg-white p-3 text-center shadow-xs transition active:scale-95"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#14213D]/10 text-[#14213D]">
                <Layers className="h-5 w-5" />
              </div>
              <span className="mt-2 line-clamp-1 text-[11px] font-bold text-[#1D1D1F]">
                All Items
              </span>
            </Link>
          </div>
        </section>

        {/* 2. FEATURED RENTALS (Horizontal Swipe Snap Cards on Mobile, 4-Col Grid on Desktop) */}
        <section className="mt-8 sm:mt-12">
          <div className="mb-4 flex items-end justify-between">
            <div>
              <h2 className="text-lg font-extrabold tracking-tight text-[#14213D] sm:text-2xl">
                Featured Rentals
              </h2>
              <p className="text-xs text-[#86868B] sm:text-sm">
                Verified listings across Sri Lanka • තෝරාගත් රෙන්ටල්ස්
              </p>
            </div>

            <Link
              to="/explore"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#0071E3] hover:underline sm:text-sm"
            >
              <span>View all</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Mobile: Horizontal Snap Carousel | Desktop: 4-Col Grid */}
          <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 lg:grid-cols-4">
            {featuredListings.map((item) => (
              <div
                key={item.id}
                className="w-[80vw] max-w-[300px] shrink-0 snap-start md:w-auto md:max-w-none"
              >
                <RentalCard
                  item={item}
                  isSaved={savedIds.includes(item.id)}
                  onToggleSave={onToggleSave}
                />
              </div>
            ))}
          </div>
        </section>

        {/* 3. BOARDING ROOMS & ANNEXES (Horizontal Swipe Row on Mobile) */}
        {recentSpaces.length > 0 && (
          <section className="mt-9 sm:mt-14">
            <div className="mb-4 flex items-end justify-between">
              <div>
                <h2 className="text-lg font-extrabold tracking-tight text-[#14213D] sm:text-2xl">
                  Rooms &amp; Annexes
                </h2>
                <p className="text-xs text-[#86868B] sm:text-sm">
                  බෝඩිම් කාමර සහ නිවාස — Transparent utility estimates
                </p>
              </div>

              <Link
                to="/explore?category=spaces"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#0071E3] hover:underline sm:text-sm"
              >
                <span>See rooms</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 lg:grid-cols-4">
              {recentSpaces.map((item) => (
                <div
                  key={item.id}
                  className="w-[80vw] max-w-[300px] shrink-0 snap-start md:w-auto md:max-w-none"
                >
                  <RentalCard
                    item={item}
                    isSaved={savedIds.includes(item.id)}
                    onToggleSave={onToggleSave}
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 4. WHY RENTALL.LK TRUST STRIP */}
        <section className="mt-10 rounded-3xl border border-gray-200/80 bg-white p-6 shadow-xs sm:mt-14 sm:p-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#0071E3]/10 text-[#0071E3]">
                <Zap className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#14213D]">True Monthly Cost</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#86868B]">
                  Calculate electricity units, water bills, and key money before visiting.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-[#128C4A]">
                <PhoneCall className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#14213D]">Direct Owner Contact</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#86868B]">
                  No middlemen or broker fees. Call or WhatsApp owners directly in one tap.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#14213D]">Everything in One Place</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#86868B]">
                  From boarding rooms and vehicles to cameras, tools, and event gear.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}