import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Heart, ChevronRight } from 'lucide-react';
import Badge from '../components/common/Badge';
import { formatRateLabel } from '../../utils/formatters';

export default function RentalCard({ item, isSaved = false, onToggleSave }) {
  const mainImage =
    item.images?.[0] ||
    'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80';

  const handleSaveClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onToggleSave) onToggleSave(item.id);
  };

  // Format price as 17,500.00/mo
  const formattedNumber = Number(item.price || 0).toLocaleString('en-LK', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const shortRate =
    item.rateType === 'month'
      ? '/mo'
      : item.rateType === 'week'
      ? '/wk'
      : item.rateType === 'hour'
      ? '/hr'
      : '/day';

  // Pick up to 3 quick feature tags from specs or amenities
  const quickTags = [];
  if (item.specs?.bedrooms) {
    quickTags.push(item.specs.bedrooms.split(' ').slice(0, 2).join(' '));
  }
  if (item.specs?.attachedBath) quickTags.push('Attached');
  if (item.specs?.parking && item.specs.parking !== 'No parking') {
    quickTags.push('Parking');
  } else if (item.specs?.hasParking) {
    quickTags.push('Parking');
  }
  if (quickTags.length === 0 && item.amenities?.length > 0) {
    quickTags.push(...item.amenities.slice(0, 3));
  }

  return (
    <Link
      to={`/item/${item.id}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-gray-200/90 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
    >
      {/* Top Image Area */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
        <img
          src={mainImage}
          alt={item.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Dark gradient at bottom so large price text is always readable */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 via-black/35 to-transparent" />

        {/* Top Left Verified Badge */}
        <div className="absolute left-3 top-3">
          {item.verified ? (
            <Badge type="verified" />
          ) : (
            <Badge type="available" text="Available" />
          )}
        </div>

        {/* Top Right Heart Icon */}
        <button
          type="button"
          onClick={handleSaveClick}
          aria-label="Save listing"
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-gray-700 backdrop-blur-md transition hover:scale-105 hover:bg-white"
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              isSaved ? 'fill-rose-500 text-rose-500' : 'text-gray-700'
            }`}
          />
        </button>

        {/* Large Price Overlay at Bottom of Image */}
        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-baseline text-white">
          <span className="mr-1 text-xs font-medium text-white/85">Rs.</span>
          <span className="text-2xl font-extrabold tracking-tight drop-shadow-sm">
            {formattedNumber}
          </span>
          <span className="ml-0.5 text-sm font-semibold text-white/90">{shortRate}</span>
        </div>
      </div>

      {/* Bottom Details Section */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          {/* Title */}
          <h3 className="line-clamp-1 text-[15px] font-bold text-[#1D1D1F] group-hover:text-[#0071E3]">
            {item.title}
          </h3>

          {/* Feature Pills Row (e.g., 1BR 1B | Attached | Parking) */}
          {quickTags.length > 0 && (
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {quickTags.slice(0, 3).map((tag, idx) => (
                <span
                  key={idx}
                  className="rounded-full border border-gray-200 bg-[#F5F5F7] px-2.5 py-0.5 text-[11px] font-medium text-[#1D1D1F]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Footer: Location Pill + Landmark Note + Arrow Button */}
        <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-gray-100 pt-3">
          <div className="flex min-w-0 items-center gap-2">
            {/* Location Pill */}
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-gray-200 bg-white px-2.5 py-1 text-xs font-semibold text-[#1D1D1F]">
              <MapPin className="h-3.5 w-3.5 text-[#0071E3]" />
              <span>{item.city || item.district}</span>
            </span>

            {/* Short Landmark / Highlight Note */}
            {item.specs?.landmark && (
              <span className="line-clamp-2 text-[11px] leading-tight text-[#86868B]">
                {item.specs.landmark}
              </span>
            )}
          </div>

          {/* Right Arrow Circle Button */}
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-[#F5F5F7] text-[#1D1D1F] transition group-hover:border-[#0071E3] group-hover:bg-[#0071E3] group-hover:text-white">
            <ChevronRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}