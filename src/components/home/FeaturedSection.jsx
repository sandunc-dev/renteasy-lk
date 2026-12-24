import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import RentalCard from '../listings/RentalCard';

export default function FeaturedSection({ listings, savedIds, onToggleSave }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-[#1D1D1F] sm:text-2xl">
            Featured Rentals
          </h2>
          <p className="mt-0.5 text-xs text-[#86868B] sm:text-sm">
            Popular items & rooms available right now across Sri Lanka
          </p>
        </div>

        <Link
          to="/explore"
          className="inline-flex items-center gap-1 text-sm font-medium text-[#0071E3] hover:underline"
        >
          <span>View all</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {listings.slice(0, 8).map((item) => (
          <RentalCard
            key={item.id}
            item={item}
            isSaved={savedIds.includes(item.id)}
            onToggleSave={onToggleSave}
          />
        ))}
      </div>
    </section>
  );
}