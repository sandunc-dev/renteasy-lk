import React from 'react';
import { Link } from 'react-router-dom';
import { Search, MessageCircle, ShieldCheck, PlusCircle } from 'lucide-react';
import HeroSection from '../components/home/HeroSection';
import FeaturedSection from '../components/home/FeaturedSection';

export default function HomePage({ listings, savedIds, onToggleSave }) {
  return (
    <div>
      {/* Hero + Search + Category Pills */}
      <HeroSection />

      {/* Featured Rentals Grid */}
      <FeaturedSection
        listings={listings}
        savedIds={savedIds}
        onToggleSave={onToggleSave}
      />

      {/* How It Works Section */}
      <section id="how-it-works" className="border-t border-gray-200/80 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold tracking-tight text-[#1D1D1F]">
              How RentAll.lk Works
            </h2>
            <p className="mt-1.5 text-sm text-[#86868B]">
              සරල පියවර 3කින් ඔබට අවශ්‍ය ඕනෑම දෙයක් රෙන්ට් එකට ගන්න හෝ දෙන්න
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-gray-100 bg-[#F5F5F7] p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0071E3]/10 text-[#0071E3]">
                <Search className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-bold text-[#1D1D1F]">1. Find What You Need</h3>
              <p className="mt-1.5 text-sm text-[#86868B]">
                Filter by category, district, and price to find vehicles, boarding rooms, cameras, or tools near you.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-[#F5F5F7] p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600">
                <MessageCircle className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-bold text-[#1D1D1F]">2. Contact Owner Directly</h3>
              <p className="mt-1.5 text-sm text-[#86868B]">
                Chat via WhatsApp or call the owner directly to confirm dates and pickup. No hidden platform commissions.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-[#F5F5F7] p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-bold text-[#1D1D1F]">3. Rent Out & Earn</h3>
              <p className="mt-1.5 text-sm text-[#86868B]">
                Have unused items, vehicles, or a spare room? Post a free listing in under 2 minutes and start earning.
              </p>
            </div>
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/post"
              className="inline-flex items-center gap-2 rounded-full bg-[#0071E3] px-6 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-[#0077ED]"
            >
              <PlusCircle className="h-4 w-4" />
              <span>Post Your First Item Free</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}