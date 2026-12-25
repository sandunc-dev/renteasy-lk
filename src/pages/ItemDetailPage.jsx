import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Heart,
  Share2,
  MapPin,
  Star,
  BadgeCheck,
  CheckCircle2,
  Zap,
  Droplets,
  Trash2,
  Calendar,
  Phone,
  MessageCircle,
  ShieldAlert,
  ExternalLink,
} from 'lucide-react';
import { toOwnerSlug } from '../utils/slugify';

export default function ItemDetailPage({
  listings = [],
  savedIds = [],
  onToggleSave,
}) {
  const { id } = useParams();
  const item = listings.find((l) => String(l.id) === String(id));

  const [selectedImage, setSelectedImage] = useState(0);
  const [elecUnits, setElecUnits] = useState(0);
  const [waterUnits, setWaterUnits] = useState(0);

  if (!item) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h2 className="text-xl font-extrabold text-[#14213D]">Listing not found</h2>
        <p className="mt-1 text-sm text-[#86868B]">
          මෙම දැන්වීම ඉවත් කර ඇත හෝ සබැඳිය වැරදිය.
        </p>
        <Link
          to="/explore"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#1F4FD8] px-6 py-2.5 text-sm font-bold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Explore
        </Link>
      </div>
    );
  }

  const isSaved = savedIds.includes(item.id);
  const isSpace = item.category === 'spaces';
  const images =
    item.images && item.images.length > 0
      ? item.images
      : [
          'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80',
        ];

  const formatCurrency = (val) => `Rs. ${Number(val || 0).toLocaleString()}`;

  // Utility & Monthly Cost Calculations
  const baseRent = Number(item.price || 0);
  const deposit = Number(item.deposit || 0);

  const elecBillType = item.specs?.elecBillType || 'unit';
  const elecUnitRate = Number(item.specs?.elecRate || 45);
  const elecMonthly =
    !isSpace || elecBillType === 'free'
      ? 0
      : elecBillType === 'fixed'
      ? Number(item.specs?.elecMonthly ?? 1500)
      : elecUnits * elecUnitRate;

  const waterBillType = item.specs?.waterBillType || 'fixed';
  const waterUnitRate = Number(item.specs?.waterUnitRate || 40);
  const waterMonthly =
    !isSpace || waterBillType === 'free'
      ? 0
      : waterBillType === 'fixed'
      ? Number(item.specs?.waterBill ?? 500)
      : waterUnits * waterUnitRate;

  const estimatedMonthlyTotal = baseRent + waterMonthly + elecMonthly;
  const moveInTotal = baseRent + deposit;

  // Contact Formatting
  const cleanPhone = (item.ownerPhone || '').replace(/\D/g, '');
  const waPhone = cleanPhone.startsWith('0') ? `94${cleanPhone.slice(1)}` : cleanPhone;
  const waMessage = encodeURIComponent(
    `Hi ${item.ownerName}, I saw your listing "${item.title}" on RentAll.lk. Is it still available?`
  );
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${item.city}, ${item.district}, Sri Lanka`
  )}`;

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: item.title, url });
      } catch {
        // ignore cancel
      }
    } else {
      navigator.clipboard?.writeText(url);
      alert('Listing link copied to clipboard!');
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] pb-28">
      <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 sm:py-8 lg:px-8">
        {/* Top Action Bar */}
        <div className="mb-4 flex items-center justify-between">
          <Link
            to="/explore"
            className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-4 py-2 text-xs font-bold text-[#14213D] shadow-2xs transition hover:bg-gray-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3.5 text-xs font-bold text-[#14213D] shadow-2xs hover:bg-gray-50"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span>Share</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleSave && onToggleSave(item.id)}
              className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-xs font-bold shadow-2xs transition ${
                isSaved
                  ? 'border-rose-200 bg-rose-50 text-rose-600'
                  : 'border-gray-200 bg-white text-[#14213D] hover:bg-gray-50'
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${isSaved ? 'fill-rose-500 text-rose-500' : ''}`} />
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>
          </div>
        </div>

        {/* Title & Location Header */}
        <div className="mb-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#1F4FD8]/10 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#1F4FD8]">
              {item.subType || item.category}
            </span>
            {item.verified && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-[#128C4A]">
                <BadgeCheck className="h-3.5 w-3.5" /> Verified Listing
              </span>
            )}
          </div>

          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-[#14213D] sm:text-3xl">
            {item.title}
          </h1>
          {item.siTitle && (
            <p className="mt-0.5 text-sm font-semibold text-[#86868B]">{item.siTitle}</p>
          )}

          <div className="mt-2.5 flex flex-wrap items-center gap-4 text-xs font-medium text-[#86868B]">
            <span className="inline-flex items-center gap-1 text-[#14213D]">
              <MapPin className="h-3.5 w-3.5 text-[#1F4FD8]" />
              {item.city}, {item.district}
            </span>
            <span className="inline-flex items-center gap-1 font-bold text-[#14213D]">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              {item.rating || '5.0'} ({item.reviewsCount || 1} reviews)
            </span>
          </div>
        </div>

        {/* Main 2-Column Grid */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
          {/* LEFT COLUMN (7 cols): Images, Description, Amenities, Location, Owner Card */}
          <div className="space-y-6 lg:col-span-7">
            {/* Image Gallery */}
            <div className="overflow-hidden rounded-3xl border border-gray-200/80 bg-white p-2 shadow-2xs">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-gray-100">
                <img
                  src={images[selectedImage] || images[0]}
                  alt={item.title}
                  className="h-full w-full object-cover"
                />
              </div>

              {images.length > 1 && (
                <div className="mt-2 flex gap-2 overflow-x-auto pb-1">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedImage(idx)}
                      className={`h-16 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition ${
                        selectedImage === idx
                          ? 'border-[#1F4FD8] opacity-100'
                          : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Description */}
            <div className="rounded-3xl border border-gray-200/80 bg-white p-6 shadow-2xs">
              <h2 className="text-lg font-extrabold text-[#14213D]">
                About this listing / විස්තරය
              </h2>
              <p className="mt-2.5 whitespace-pre-line text-sm leading-relaxed text-[#14213D]/85">
                {item.description}
              </p>
            </div>

            {/* Amenities & Features */}
            {item.amenities && item.amenities.length > 0 && (
              <div className="rounded-3xl border border-gray-200/80 bg-white p-6 shadow-2xs">
                <h2 className="text-lg font-extrabold text-[#14213D]">
                  What&apos;s included / පහසුකම්
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {item.amenities.map((amenity, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 text-sm font-medium text-[#14213D]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#128C4A]" />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Location Card */}
            <div className="flex flex-col gap-3 rounded-3xl border border-gray-200/80 bg-white p-6 shadow-2xs sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-base font-extrabold text-[#14213D]">Location</h2>
                <p className="mt-0.5 text-xs text-[#86868B]">
                  {item.city}, {item.district}
                  {item.specs?.landmark ? ` • ${item.specs.landmark}` : ''}
                </p>
              </div>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1F4FD8] hover:underline"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Owner / Public Storefront Card */}
            <Link
              to={`/user/${toOwnerSlug(item.ownerName || '')}`}
              className="group flex flex-col gap-3 rounded-3xl border border-gray-200/90 bg-white p-5 shadow-2xs transition hover:border-[#1F4FD8] sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#14213D] text-base font-extrabold text-white">
                  {(item.ownerName || 'O').charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-base font-extrabold text-[#14213D] group-hover:text-[#1F4FD8]">
                      {item.ownerName}
                    </span>
                    {item.verified && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-[#128C4A]">
                        <BadgeCheck className="h-3.5 w-3.5" /> Verified host
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs font-bold text-[#1F4FD8]">
                    View all rentals by this owner →
                  </p>
                </div>
              </div>

              <span className="text-xs font-medium text-[#86868B] sm:text-right">
                Typically replies within &lt; 1 hour
              </span>
            </Link>
          </div>

          {/* RIGHT COLUMN (5 cols): Sticky Pricing, Cost Estimator & Direct Contact */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-3xl border border-gray-200/90 bg-white p-6 shadow-sm">
              {/* Price Header */}
              <div className="flex items-baseline justify-between border-b border-gray-100 pb-4">
                <div>
                  <span className="text-2xl font-extrabold text-[#14213D] sm:text-3xl">
                    {formatCurrency(baseRent)}
                  </span>
                  <span className="ml-1 text-xs font-semibold text-[#86868B]">
                    / {item.rateType || 'month'}
                  </span>
                </div>

                {item.availableNow !== false && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-[#128C4A]">
                    <span className="h-2 w-2 rounded-full bg-[#128C4A]" />
                    Available now
                  </span>
                )}
              </div>

              {/* Monthly Cost Estimator (For Spaces / Boarding) */}
              {isSpace && (
                <div className="mt-5 space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#86868B]">
                      MONTHLY COST ESTIMATOR
                    </span>
                    {elecBillType === 'unit' && (
                      <span className="text-xs font-extrabold text-[#1F4FD8]">
                        Rs. {elecUnitRate} / unit
                      </span>
                    )}
                  </div>

                  {/* Electricity Slider or Fixed/Free Row */}
                  {elecBillType === 'unit' ? (
                    <div className="rounded-2xl bg-[#F5F7FA] p-3.5">
                      <div className="mb-2 flex items-center justify-between text-xs sm:text-sm">
                        <span className="flex items-center gap-1.5 font-semibold text-[#14213D]">
                          <Zap className="h-4 w-4 text-[#1F4FD8]" />
                          Electricity ({elecUnits} units × Rs. {elecUnitRate})
                        </span>
                        <span className="font-bold text-[#14213D]">
                          {formatCurrency(elecMonthly)}
                        </span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="150"
                        step="5"
                        value={elecUnits}
                        onChange={(e) => setElecUnits(Number(e.target.value))}
                        className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#E4E8EF] accent-[#1F4FD8]"
                      />
                    </div>
                  ) : (
                    <div className="flex justify-between text-xs sm:text-sm text-[#14213D]/80">
                      <span className="flex items-center gap-1.5">
                        <Zap className="h-3.5 w-3.5 text-[#1F4FD8]" />
                        Electricity bill ({elecBillType === 'free' ? 'included' : 'fixed'})
                      </span>
                      <span className="font-bold text-[#14213D]">
                        {elecMonthly > 0 ? formatCurrency(elecMonthly) : 'Free'}
                      </span>
                    </div>
                  )}

                  {/* Water Slider or Fixed/Free Row */}
                  {waterBillType === 'unit' ? (
                    <div className="rounded-2xl bg-[#F5F7FA] p-3.5">
                      <div className="mb-2 flex items-center justify-between text-xs sm:text-sm">
                        <span className="flex items-center gap-1.5 font-semibold text-[#14213D]">
                          <Droplets className="h-4 w-4 text-[#1F4FD8]" />
                          Water ({waterUnits} units × Rs. {waterUnitRate})
                        </span>
                        <span className="font-bold text-[#14213D]">
                          {formatCurrency(waterMonthly)}
                        </span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="50"
                        step="1"
                        value={waterUnits}
                        onChange={(e) => setWaterUnits(Number(e.target.value))}
                        className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#E4E8EF] accent-[#1F4FD8]"
                      />
                    </div>
                  ) : (
                    <div className="flex justify-between text-xs sm:text-sm text-[#14213D]/80">
                      <span className="flex items-center gap-1.5">
                        <Droplets className="h-3.5 w-3.5 text-[#1F4FD8]" />
                        Water bill ({waterBillType === 'free' ? 'included' : 'fixed'})
                      </span>
                      <span className="font-bold text-[#14213D]">
                        {waterMonthly > 0 ? formatCurrency(waterMonthly) : 'Free'}
                      </span>
                    </div>
                  )}

                  {/* Base Rent & Garbage Breakdown */}
                  <div className="space-y-2 border-t border-gray-100 pt-3 text-xs sm:text-sm">
                    <div className="flex justify-between text-[#14213D]/80">
                      <span>Base monthly rent</span>
                      <span className="font-bold text-[#14213D]">{formatCurrency(baseRent)}</span>
                    </div>
                    <div className="flex justify-between text-[#14213D]/80">
                      <span className="flex items-center gap-1.5">
                        <Trash2 className="h-3.5 w-3.5 text-[#86868B]" />
                        Garbage disposal
                      </span>
                      <span className="font-bold text-[#128C4A]">Free</span>
                    </div>
                  </div>

                  {/* Estimated Monthly Total */}
                  <div className="flex items-center justify-between border-t border-gray-200 pt-3">
                    <span className="text-sm font-extrabold text-[#14213D]">
                      Estimated monthly total
                    </span>
                    <span className="text-lg font-extrabold text-[#1F4FD8]">
                      {formatCurrency(estimatedMonthlyTotal)}
                    </span>
                  </div>
                </div>
              )}

              {/* Move-In / Key Money & Minimum Stay Box */}
              <div className="mt-5 rounded-2xl bg-[#F5F7FA] p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-[#14213D]">
                    {isSpace ? 'To move in:' : 'Total upfront:'}
                  </span>
                  <span className="text-base font-extrabold text-[#14213D]">
                    {formatCurrency(moveInTotal)}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-[#86868B]">
                  {deposit > 0
                    ? `${formatCurrency(deposit)} refundable deposit + ${formatCurrency(baseRent)} first ${item.rateType || 'month'}`
                    : `No deposit required • ${formatCurrency(baseRent)} first ${item.rateType || 'month'}`}
                </p>

                {item.minDuration && (
                  <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-[#14213D] shadow-2xs">
                    <Calendar className="h-3.5 w-3.5 text-[#1F4FD8]" />
                    <span>Minimum stay: {item.minDuration}</span>
                  </div>
                )}
              </div>

              {/* Direct Contact Buttons */}
              <div className="mt-5 space-y-2.5">
                {waPhone && (
                  <a
                    href={`https://wa.me/${waPhone}?text=${waMessage}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#128C4A] px-5 text-sm font-extrabold text-white shadow-xs transition hover:bg-[#0F763E] active:scale-95"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp owner</span>
                  </a>
                )}

                {cleanPhone && (
                  <a
                    href={`tel:${cleanPhone}`}
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-5 text-sm font-extrabold text-[#14213D] transition hover:bg-gray-50 active:scale-95"
                  >
                    <Phone className="h-4 w-4 text-[#1F4FD8]" />
                    <span>Call {item.ownerPhone}</span>
                  </a>
                )}
              </div>

              <p className="mt-3.5 flex items-center justify-center gap-1.5 text-center text-[11px] font-medium text-[#86868B]">
                <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
                <span>Visit the item or room before paying a deposit.</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}