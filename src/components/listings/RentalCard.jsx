import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star, Heart } from 'lucide-react';
import Badge from '../common/Badge';
import { formatCurrency, formatRateLabel } from '../../utils/formatters';

export default function RentalCard({ item, isSaved = false, onToggleSave }) {
  const mainImage =
    item.images?.[0] ||
    'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80';

  const handleSaveClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onToggleSave) onToggleSave(item.id);
  };

  return (
    <Link
      to={`/item/${item.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
        <img
          src={mainImage}
          alt={item.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Top Left Badge */}
        <div className="absolute left-3 top-3">
          {item.verified ? (
            <Badge type="verified" />
          ) : (
            <Badge type="available" text="Available Now" />
          )}
        </div>

        {/* Top Right Heart / Save Button */}
        <button
          type="button"
          onClick={handleSaveClick}
          aria-label="Save listing"
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-gray-700 backdrop-blur-md transition hover:scale-105 hover:bg-white"
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              isSaved ? 'fill-rose-500 text-rose-500' : 'text-gray-600'
            }`}
          />
        </button>

        {/* Bottom Left Price Pill */}
        <div className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#1D1D1F] shadow-sm backdrop-blur-md">
          {formatCurrency(item.price)}{' '}
          <span className="font-normal text-[#86868B]">{formatRateLabel(item.rateType)}</span>
        </div>
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <h3 className="line-clamp-1 text-[15px] font-semibold text-[#1D1D1F] group-hover:text-[#0071E3]">
          {item.title}
        </h3>

        <div className="mt-2.5 flex items-center justify-between text-xs text-[#86868B]">
          <span className="inline-flex items-center gap-1 truncate">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-gray-400" />
            <span className="truncate">{item.city || item.district}</span>
          </span>

          <span className="inline-flex shrink-0 items-center gap-1 font-medium text-[#1D1D1F]">
            <span>{item.rating || '5.0'}</span>
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          </span>
        </div>
      </div>
    </Link>
  );
}