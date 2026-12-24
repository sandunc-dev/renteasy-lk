import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Trash2, Plus } from 'lucide-react';
import RentalCard from '../components/listings/RentalCard';
import { formatCurrency, formatRateLabel } from '../utils/formatters';

export default function ProfilePage({ listings, savedIds, onToggleSave, onDeleteListing }) {
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') === 'saved' ? 'saved' : 'listings';
  const [tab, setTab] = useState(initialTab);

  const savedListings = listings.filter((item) => savedIds.includes(item.id));

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 pb-24 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#1D1D1F]">My Account</h1>
          <p className="text-sm text-[#86868B]">Manage your rental listings and saved items</p>
        </div>

        <Link
          to="/post"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#0071E3] px-4 py-2 text-sm font-medium text-white"
        >
          <Plus className="h-4 w-4" />
          New Listing
        </Link>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex gap-2 border-b border-gray-200 pb-3">
        <button
          type="button"
          onClick={() => setTab('listings')}
          className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
            tab === 'listings' ? 'bg-[#1D1D1F] text-white' : 'bg-white text-[#86868B]'
          }`}
        >
          All Active Listings ({listings.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('saved')}
          className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
            tab === 'saved' ? 'bg-[#1D1D1F] text-white' : 'bg-white text-[#86868B]'
          }`}
        >
          Saved Favorites ({savedListings.length})
        </button>
      </div>

      {tab === 'saved' ? (
        <div className="mt-6">
          {savedListings.length === 0 ? (
            <div className="rounded-2xl border border-gray-200 bg-white p-12 text-center">
              <p className="text-sm text-[#86868B]">You haven’t saved any items yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {savedListings.map((item) => (
                <RentalCard
                  key={item.id}
                  item={item}
                  isSaved={true}
                  onToggleSave={onToggleSave}
                />
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {listings.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-gray-200/80 bg-white p-4 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.images?.[0]}
                  alt={item.title}
                  className="h-16 w-20 rounded-xl object-cover"
                />
                <div>
                  <Link to={`/item/${item.id}`} className="font-semibold text-[#1D1D1F] hover:text-[#0071E3]">
                    {item.title}
                  </Link>
                  <p className="text-xs text-[#86868B]">
                    {item.city}, {item.district} • {formatCurrency(item.price)} {formatRateLabel(item.rateType)}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onDeleteListing(item.id)}
                className="inline-flex items-center gap-1.5 self-end rounded-full border border-rose-200 bg-rose-50 px-3.5 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-100 sm:self-auto"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}