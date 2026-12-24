import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MapPin,
  Star,
  CheckCircle2,
  Phone,
  MessageCircle,
  Heart,
  Share2,
  ChevronRight,
  Calendar,
  ShieldCheck,
} from 'lucide-react';
import ImageGallery from '../components/listings/ImageGallery';
import { formatCurrency, formatRateLabel, buildWhatsAppLink } from '../utils/formatters';

export default function ItemDetailPage({ listings, savedIds, onToggleSave }) {
  const { id } = useParams();
  const item = listings.find((l) => String(l.id) === String(id));

  const [startDate, setStartDate] = useState('');
  const [duration, setDuration] = useState(item?.minDuration || '1 Day');
  const [requestSent, setRequestSent] = useState(false);

  if (!item) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h2 className="text-xl font-bold text-[#1D1D1F]">Listing not found</h2>
        <p className="mt-2 text-sm text-[#86868B]">This item may have been removed or is unavailable.</p>
        <Link
          to="/explore"
          className="mt-5 inline-block rounded-full bg-[#0071E3] px-6 py-2.5 text-sm font-medium text-white"
        >
          Back to Explore
        </Link>
      </div>
    );
  }

  const isSaved = savedIds.includes(item.id);
  const whatsappUrl = buildWhatsAppLink(item.ownerPhone, item.title);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      alert('Listing link copied to clipboard!');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 pb-24 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-[#86868B]">
        <Link to="/" className="hover:text-[#1D1D1F]">Home</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link to={`/explore?category=${item.category}`} className="capitalize hover:text-[#1D1D1F]">
          {item.category}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="truncate text-[#1D1D1F]">{item.city || item.district}</span>
      </nav>

      {/* Header Title & Actions */}
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#1D1D1F] sm:text-3xl">
            {item.title}
          </h1>
          {item.siTitle && (
            <p className="mt-1 text-sm font-medium text-[#1D1D1F]/80">{item.siTitle}</p>
          )}
          <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[#86868B] sm:text-sm">
            <span className="inline-flex items-center gap-1 text-[#1D1D1F]">
              <MapPin className="h-4 w-4 text-[#0071E3]" />
              {item.city}, {item.district}
            </span>
            <span>•</span>
            <span className="inline-flex items-center gap-1 font-medium text-[#1D1D1F]">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              {item.rating || '5.0'} ({item.reviewsCount || 12} reviews)
            </span>
            {item.verified && (
              <>
                <span>•</span>
                <span className="inline-flex items-center gap-1 font-medium text-[#0071E3]">
                  <CheckCircle2 className="h-4 w-4" />
                  Verified Listing
                </span>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3.5 py-2 text-xs font-medium text-[#1D1D1F] hover:bg-gray-50"
          >
            <Share2 className="h-4 w-4" />
            Share
          </button>
          <button
            type="button"
            onClick={() => onToggleSave(item.id)}
            className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3.5 py-2 text-xs font-medium text-[#1D1D1F] hover:bg-gray-50"
          >
            <Heart className={`h-4 w-4 ${isSaved ? 'fill-rose-500 text-rose-500' : ''}`} />
            {isSaved ? 'Saved' : 'Save'}
          </button>
        </div>
      </div>

      {/* Photo Gallery */}
      <ImageGallery images={item.images} title={item.title} />

      {/* Two-Column Details + Booking Card */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Left Details */}
        <div className="space-y-6 lg:col-span-2">
          {/* Quick Specs Pills */}
          {item.specs && Object.keys(item.specs).length > 0 && (
            <div className="flex flex-wrap gap-2">
              {Object.entries(item.specs).map(([k, v]) => {
                if (typeof v === 'boolean') return null;
                return (
                  <span
                    key={k}
                    className="rounded-xl border border-gray-200/80 bg-white px-3.5 py-2 text-xs font-medium text-[#1D1D1F]"
                  >
                    {v}
                  </span>
                );
              })}
            </div>
          )}

          {/* Description */}
          <div className="rounded-2xl border border-gray-200/80 bg-white p-6">
            <h2 className="text-base font-bold text-[#1D1D1F]">Description / විස්තරය</h2>
            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-[#1D1D1F]/90">
              {item.description}
            </p>
          </div>

          {/* Amenities / Included */}
          {item.amenities?.length > 0 && (
            <div className="rounded-2xl border border-gray-200/80 bg-white p-6">
              <h2 className="text-base font-bold text-[#1D1D1F]">What’s Included / පහසුකම්</h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {item.amenities.map((amenity) => (
                  <div key={amenity} className="flex items-center gap-2 text-sm text-[#1D1D1F]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Owner Card */}
          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-gray-200/80 bg-white p-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0071E3] text-lg font-bold text-white">
                {item.ownerName?.charAt(0) || 'O'}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-base font-bold text-[#1D1D1F]">{item.ownerName}</h3>
                  {item.verified && <ShieldCheck className="h-4 w-4 text-[#0071E3]" />}
                </div>
                <p className="text-xs text-[#86868B]">
                  Verified Host • Response time: {item.ownerResponseTime || '< 1 hour'}
                </p>
              </div>
            </div>

            <div className="flex w-full gap-2 sm:w-auto">
              <a
                href={`tel:+${item.ownerPhone}`}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-gray-200 px-4 py-2.5 text-xs font-semibold text-[#1D1D1F] hover:bg-gray-50 sm:flex-initial"
              >
                <Phone className="h-3.5 w-3.5" />
                Call Host
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700 sm:flex-initial"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Right Sticky Action Card */}
        <div>
          <div className="sticky top-24 rounded-2xl border border-gray-200/90 bg-white p-6 shadow-md">
            <div className="flex items-baseline justify-between border-b border-gray-100 pb-4">
              <div>
                <span className="text-2xl font-bold text-[#1D1D1F]">{formatCurrency(item.price)}</span>
                <span className="ml-1 text-sm text-[#86868B]">{formatRateLabel(item.rateType)}</span>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Available
              </span>
            </div>

            <div className="mt-4 space-y-2.5 text-xs">
              <div className="flex justify-between">
                <span className="text-[#86868B]">Refundable Deposit:</span>
                <span className="font-semibold text-[#1D1D1F]">{formatCurrency(item.deposit || 0)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#86868B]">Minimum Duration:</span>
                <span className="font-semibold text-[#1D1D1F]">{item.minDuration || '1 Day'}</span>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[11px] font-medium text-[#86868B]">Start Date</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-gray-200 bg-[#F5F5F7] px-2.5 py-2 text-xs text-[#1D1D1F] focus:border-[#0071E3] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[#86868B]">Duration</label>
                <input
                  type="text"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-gray-200 bg-[#F5F5F7] px-2.5 py-2 text-xs text-[#1D1D1F] focus:border-[#0071E3] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5 space-y-2.5">
              {requestSent ? (
                <div className="rounded-xl bg-emerald-50 p-3 text-center text-xs font-medium text-emerald-800">
                  Inquiry sent! You can also message the owner directly on WhatsApp below.
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setRequestSent(true)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0071E3] py-3 text-sm font-semibold text-white transition hover:bg-[#0077ED]"
                >
                  <Calendar className="h-4 w-4" />
                  Request to Book / Inspect
                </button>
              )}

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full border border-emerald-600 bg-white py-3 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50"
              >
                <MessageCircle className="h-4 w-4" />
                Contact Owner on WhatsApp
              </a>
            </div>

            <p className="mt-3 text-center text-[11px] text-[#86868B]">
              No booking fees • Direct contact with owner
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}