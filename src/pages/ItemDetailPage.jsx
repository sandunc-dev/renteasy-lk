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
  ShieldCheck,
  User,
  Users,
  Bath,
  Utensils,
  Bike,
  Zap,
  Droplets,
  Trash2,
  CalendarClock,
  Info,
  ExternalLink,
} from 'lucide-react';
import ImageGallery from '../components/listings/ImageGallery';
import { formatCurrency, formatRateLabel, buildWhatsAppLink } from '../utils/formatters';
import { toOwnerSlug } from '../utils/slugify';
import {
  // ... දැනට තියෙන අනිත් icons එක්ක
  BadgeCheck,
} from 'lucide-react';

export default function ItemDetailPage({ listings, savedIds, onToggleSave }) {
  const { id } = useParams();
  const item = listings.find((l) => String(l.id) === String(id));

  // Monthly electricity unit estimator state (default 40 units)
  const [elecUnits, setElecUnits] = useState(40);
  const [waterUnits, setWaterUnits] = useState(5);
  const [copied, setCopied] = useState(false);

  if (!item) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h2 className="text-xl font-bold text-[#14213D]">Listing not found</h2>
        <p className="mt-2 text-sm text-[#86868B]">
          This item may have been removed or is currently unavailable.
        </p>
        <Link
          to="/explore"
          className="mt-5 inline-block rounded-full bg-[#1F4FD8] px-6 py-2.5 text-sm font-semibold text-white"
        >
          Back to Explore
        </Link>
      </div>
    );
  }

  const isSaved = savedIds.includes(item.id);
  const isSpace = item.category === 'spaces';

  // Cost calculations
  const baseRent = Number(item.price || 0);
  const depositAmount = Number(item.deposit || 0);
  const moveInTotal = baseRent + depositAmount;

  const elecBillType = item.specs?.elecBillType || 'unit';
  const elecUnitRate = Number(item.specs?.elecRate || 45);
  const elecMonthly =
    elecBillType === 'free'
      ? 0
      : elecBillType === 'fixed'
      ? Number(item.specs?.elecMonthly ?? 1500)
      : elecUnits * elecUnitRate;

  const waterBillType = item.specs?.waterBillType || 'fixed';
  const waterUnitRate = Number(item.specs?.waterUnitRate || 40);
  const waterMonthly =
    waterBillType === 'free'
      ? 0
      : waterBillType === 'unit'
      ? waterUnits * waterUnitRate
      : Number(item.specs?.waterBill ?? (isSpace ? 500 : 0));

  const estimatedMonthlyTotal = baseRent + waterMonthly + elecMonthly;

  // Clean phone formatting (077 123 4567)
  const rawDigits = String(item.ownerPhone || '0771234567').replace(/\D/g, '');
  const localPhone = rawDigits.startsWith('94') ? '0' + rawDigits.slice(2) : rawDigits;
  const formattedPhone =
    localPhone.length === 10
      ? `${localPhone.slice(0, 3)} ${localPhone.slice(3, 6)} ${localPhone.slice(6)}`
      : localPhone;

  const whatsappUrl = buildWhatsAppLink(item.ownerPhone, item.title);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Build Key Facts array with icons
  const keyFacts = [];
  if (item.specs?.persons) keyFacts.push({ icon: User, label: item.specs.persons });
  if (item.specs?.gender) {
    const gMap = { M: 'Male only', 'M/M': 'Male sharing', 'M/F': 'Male / Female', 'F/F': 'Female only' };
    keyFacts.push({ icon: Users, label: gMap[item.specs.gender] || item.specs.gender });
  }
  if (item.specs?.attachedBath) keyFacts.push({ icon: Bath, label: 'Attached bath' });
  if (item.specs?.bedrooms) keyFacts.push({ icon: Utensils, label: item.specs.bedrooms });
  if (item.specs?.parking && item.specs.parking !== 'No parking') {
    keyFacts.push({ icon: Bike, label: item.specs.parking });
  }
  if (item.specs?.landmark) keyFacts.push({ icon: MapPin, label: item.specs.landmark });
  if (item.specs?.transmission) keyFacts.push({ icon: CheckCircle2, label: item.specs.transmission });
  if (item.specs?.fuel) keyFacts.push({ icon: Zap, label: item.specs.fuel });
  if (item.specs?.driverOption) keyFacts.push({ icon: User, label: item.specs.driverOption });

  // Reusable Signature Price Card JSX
  const renderPriceCard = () => (
    <div className="rounded-3xl border border-[#E4E8EF] bg-white p-6 shadow-[0_8px_30px_rgba(20,33,61,0.06)]">
      {/* Rent & Availability Header */}
      <div className="flex items-baseline justify-between gap-2 border-b border-[#E4E8EF] pb-5">
        <div>
          <span className="text-3xl font-extrabold tracking-tight text-[#14213D]">
            {formatCurrency(baseRent)}
          </span>
          <span className="ml-1 text-sm font-medium text-[#14213D]/65">
            {formatRateLabel(item.rateType)}
          </span>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-[#128C4A]">
          <span className="h-2 w-2 rounded-full bg-[#128C4A]" />
          Available now
        </span>
      </div>

      {/* Monthly Cost Estimator (For Spaces / Monthly Rentals) */}
      {isSpace && item.rateType === 'month' && (
        <div className="border-b border-[#E4E8EF] py-5">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#14213D]/60">
              Monthly Cost Estimator
            </span>
            <span className="text-xs font-semibold text-[#1F4FD8]">
              Rs. {elecUnitRate} / unit
            </span>
          </div>

          {/* Electricity Slider Box */}
          {elecBillType === 'unit' ? (
              <div className="rounded-2xl bg-[#F5F7FA] p-3.5">
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1.5 font-semibold text-[#14213D]">
                    <Zap className="h-4 w-4 text-[#1F4FD8]" />
                    Electricity ({elecUnits} units × Rs. {elecUnitRate})
                  </span>
                  <span className="font-bold text-[#14213D]">{formatCurrency(elecMonthly)}</span>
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
              <div className="flex justify-between text-[#14213D]/75">
                <span className="flex items-center gap-1.5">
                  <Zap className="h-3.5 w-3.5 text-[#1F4FD8]" />
                  Electricity bill ({elecBillType === 'free' ? 'included' : 'fixed'})
                </span>
                <span className="font-semibold text-[#14213D]">
                  {elecMonthly > 0 ? formatCurrency(elecMonthly) : 'Free'}
                </span>
              </div>
            )}

          {/* Utility Breakdown */}
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-[#14213D]/75">
              <span>Base monthly rent</span>
              <span className="font-semibold text-[#14213D]">{formatCurrency(baseRent)}</span>
            </div>
            {waterBillType === 'unit' ? (
              <div className="rounded-2xl bg-[#F5F7FA] p-3.5">
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1.5 font-semibold text-[#14213D]">
                    <Droplets className="h-4 w-4 text-[#1F4FD8]" />
                    Water ({waterUnits} units × Rs. {waterUnitRate})
                  </span>
                  <span className="font-bold text-[#14213D]">{formatCurrency(waterMonthly)}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="30"
                  step="1"
                  value={waterUnits}
                  onChange={(e) => setWaterUnits(Number(e.target.value))}
                  className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#E4E8EF] accent-[#1F4FD8]"
                />
              </div>
            ) : (
              <div className="flex justify-between text-[#14213D]/75">
                <span className="flex items-center gap-1.5">
                  <Droplets className="h-3.5 w-3.5 text-[#1F4FD8]" />
                  Water bill ({waterBillType === 'free' ? 'included' : 'fixed'})
                </span>
                <span className="font-semibold text-[#14213D]">
                  {waterMonthly > 0 ? formatCurrency(waterMonthly) : 'Free'}
                </span>
              </div>
            )}
            <div className="flex justify-between text-[#14213D]/75">
              <span className="flex items-center gap-1.5">
                <Trash2 className="h-3.5 w-3.5 text-[#128C4A]" />
                Garbage disposal
              </span>
              <span className="font-semibold text-[#128C4A]">Free</span>
            </div>
          </div>

          {/* Live Estimated Monthly Total */}
          <div className="mt-4 flex items-baseline justify-between border-t border-dashed border-[#E4E8EF] pt-3">
            <span className="text-sm font-bold text-[#14213D]">Estimated monthly total</span>
            <span className="text-xl font-extrabold text-[#1F4FD8]">
              {formatCurrency(estimatedMonthlyTotal)}
            </span>
          </div>
        </div>
      )}

      {/* Move-In Cost Summary (Key Money + 1st Month) */}
      <div className="border-b border-[#E4E8EF] py-5">
        <div className="flex items-baseline justify-between">
          <span className="text-sm font-bold text-[#14213D]">
            {isSpace ? 'To move in:' : 'Initial payment:'}
          </span>
          <span className="text-2xl font-extrabold text-[#14213D]">
            {formatCurrency(moveInTotal)}
          </span>
        </div>
        <p className="mt-1 text-xs leading-relaxed text-[#14213D]/65">
          {depositAmount > 0
            ? `${formatCurrency(depositAmount)} refundable deposit + ${formatCurrency(baseRent)} first ${item.rateType}`
            : `No security deposit required • ${formatCurrency(baseRent)} first ${item.rateType}`}
        </p>

        {item.minDuration && (
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-[#F5F7FA] px-3 py-1.5 text-xs font-semibold text-[#14213D]/80">
            <CalendarClock className="h-3.5 w-3.5 text-[#1F4FD8]" />
            Minimum stay: {item.minDuration}
          </div>
        )}
      </div>

      {/* Primary WhatsApp & Secondary Call Buttons */}
      <div className="space-y-2.5 pt-5">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#128C4A] px-5 text-sm font-bold text-white transition hover:bg-[#0F763E]"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp owner
        </a>

        <a
          href={`tel:+${rawDigits.startsWith('94') ? rawDigits : '94' + rawDigits.replace(/^0/, '')}`}
          className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#E4E8EF] bg-white px-5 text-sm font-bold text-[#14213D] transition hover:bg-[#F5F7FA]"
        >
          <Phone className="h-4 w-4 text-[#1F4FD8]" />
          Call {formattedPhone}
        </a>
      </div>

      {/* Trust Note */}
      <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs font-medium text-[#14213D]/65">
        <Info className="h-3.5 w-3.5 shrink-0 text-[#14213D]/50" />
        {isSpace
          ? 'Visit the room before paying a deposit.'
          : 'Inspect the item before paying a deposit.'}
      </p>
    </div>
  );

  return (
    <div className="mx-auto max-w-[1200px] px-4 pt-4 pb-28 sm:px-6 sm:pt-7 lg:pb-16">
      {/* Breadcrumb */}
      <nav className="mb-4 hidden items-center gap-1.5 text-xs text-[#14213D]/60 lg:flex">
        <Link to="/" className="hover:text-[#14213D]">Home</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link to={`/explore?category=${item.category}`} className="capitalize hover:text-[#14213D]">
          {item.category}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="truncate font-medium text-[#14213D]">{item.city || item.district}</span>
      </nav>

      {/* Two-Column Desktop Layout */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
        {/* LEFT COLUMN (8 Cols) */}
        <div className="lg:col-span-8">
          {/* Gallery */}
          <div className="mb-6 lg:mb-8">
            <ImageGallery images={item.images} title={item.title} />
          </div>

          {/* Title, Subtitle, Meta, Share & Save */}
          <section className="border-b border-[#E4E8EF] pb-6">
            <div className="mb-2.5 flex flex-wrap items-center gap-2.5">
              {item.verified && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1F4FD8]/10 px-3 py-1 text-xs font-bold text-[#1F4FD8]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Verified Listing
                </span>
              )}
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#14213D]/80">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                {item.rating || '4.9'}{' '}
                <span className="font-normal text-[#14213D]/60">
                  ({item.reviewsCount || 18} reviews)
                </span>
              </span>
            </div>

            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div>
                <h1 className="text-2xl font-extrabold leading-snug tracking-tight text-[#14213D] sm:text-3xl">
                  {item.title}
                </h1>
                {item.siTitle && (
                  <p className="mt-1 text-base font-medium text-[#14213D]/75">{item.siTitle}</p>
                )}
                <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-[#14213D]/70">
                  <MapPin className="h-4 w-4 shrink-0 text-[#1F4FD8]" />
                  {item.city}, {item.district}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E4E8EF] bg-white px-4 text-sm font-semibold text-[#14213D] transition hover:bg-[#F5F7FA]"
                >
                  <Share2 className="h-4 w-4" />
                  <span>{copied ? 'Copied' : 'Share'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleSave(item.id)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E4E8EF] bg-white px-4 text-sm font-semibold text-[#14213D] transition hover:bg-[#F5F7FA]"
                >
                  <Heart
                    className={`h-4 w-4 ${isSaved ? 'fill-rose-500 text-rose-500' : ''}`}
                  />
                  <span>{isSaved ? 'Saved' : 'Save'}</span>
                </button>
              </div>
            </div>
          </section>

          {/* MOBILE ONLY: Price Card right after Title */}
          <div className="border-b border-[#E4E8EF] py-6 lg:hidden">
            {renderPriceCard()}
          </div>

          {/* Key Facts Icon Row */}
          {keyFacts.length > 0 && (
            <section className="border-b border-[#E4E8EF] py-6">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {keyFacts.map((fact, index) => {
                  const Icon = fact.icon;
                  return (
                    <div
                      key={index}
                      className="flex items-center gap-3 rounded-2xl bg-[#F5F7FA] p-3.5"
                    >
                      <Icon className="h-5 w-5 shrink-0 text-[#1F4FD8]" />
                      <span className="text-sm font-semibold text-[#14213D]">{fact.label}</span>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Description */}
          <section className="border-b border-[#E4E8EF] py-8">
            <h2 className="mb-4 text-lg font-bold text-[#14213D]">
              About this listing / විස්තරය
            </h2>
            <p className="whitespace-pre-line text-[15px] leading-relaxed text-[#14213D]/85">
              {item.description}
            </p>
          </section>

          {/* Amenities / What's Included */}
          {item.amenities?.length > 0 && (
            <section className="border-b border-[#E4E8EF] py-8">
              <h2 className="mb-5 text-lg font-bold text-[#14213D]">
                What’s included / පහසුකම්
              </h2>
              <div className="grid grid-cols-1 gap-x-8 gap-y-4 text-sm font-medium text-[#14213D] sm:grid-cols-2">
                {item.amenities.map((amenity) => (
                  <div key={amenity} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#128C4A]" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Location & Google Maps Link */}
          <section className="border-b border-[#E4E8EF] py-8">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-lg font-bold text-[#14213D]">Location</h2>
                <p className="text-sm text-[#14213D]/70">
                  {item.city}, {item.district}
                  {item.specs?.landmark ? ` • ${item.specs.landmark}` : ''}
                </p>
              </div>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(`${item.city}, ${item.district}, Sri Lanka`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#1F4FD8] hover:underline"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </section>

          {/* Owner Card */}
          <section className="py-8">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#14213D] text-lg font-extrabold text-white">
                <Link
                to={`/user/${toOwnerSlug(item.ownerName)}`}
                className="group mb-4 flex items-center gap-3 rounded-2xl border border-gray-200/80 bg-white p-3.5 transition hover:border-[#1F4FD8]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#14213D] text-sm font-bold text-white">
                  {item.ownerName.charAt(0)}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-1 truncate text-sm font-bold text-[#14213D] group-hover:text-[#1F4FD8]">
                    <span>{item.ownerName}</span>
                    {item.verified && <BadgeCheck className="h-4 w-4 shrink-0 text-[#1F4FD8]" />}
                  </p>
                  <p className="text-xs font-semibold text-[#1F4FD8]">
                    View all rentals by this owner →
                  </p>
                </div>
              </Link>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-bold text-[#14213D]">{item.ownerName}</h2>
                  {item.verified && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1F4FD8]">
                      <ShieldCheck className="h-4 w-4" />
                      Verified host
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-sm text-[#14213D]/70">
                  Typically replies within {item.ownerResponseTime || '1 hour'}
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN: STICKY SIGNATURE PRICE PANEL (Desktop Only) */}
        <aside className="sticky top-24 hidden lg:col-span-4 lg:block">
          {renderPriceCard()}
        </aside>
      </div>

      {/* MOBILE STICKY BOTTOM BAR */}
      <div className="pb-safe fixed inset-x-0 bottom-0 z-30 border-t border-[#E4E8EF] bg-white/95 px-4 pt-2.5 backdrop-blur-xl lg:hidden">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-base font-extrabold text-[#14213D]">
                {formatCurrency(baseRent)}
              </span>
              <span className="text-xs text-[#14213D]/65">{formatRateLabel(item.rateType)}</span>
            </div>
            {isSpace && item.rateType === 'month' && (
              <p className="text-[11px] font-semibold text-[#1F4FD8]">
                Est. {formatCurrency(estimatedMonthlyTotal)}/mo
              </p>
            )}
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`tel:+${rawDigits.startsWith('94') ? rawDigits : '94' + rawDigits.replace(/^0/, '')}`}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#E4E8EF] bg-white px-3.5 text-xs font-bold text-[#14213D]"
            >
              <Phone className="h-3.5 w-3.5 text-[#1F4FD8]" />
              Call
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#128C4A] px-4 text-xs font-bold text-white"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}