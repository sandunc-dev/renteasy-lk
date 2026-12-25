import React from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  BadgeCheck,
  Building2,
  User,
  Phone,
  MessageCircle,
  MapPin,
  ArrowLeft,
  Package,
  Share2,
} from 'lucide-react';
import RentalCard from '../components/listings/RentalCard';
import { toOwnerSlug } from '../utils/slugify';

export default function PublicProfilePage({ listings = [], savedIds = [], onToggleSave }) {
  const { slug } = useParams();

  // Match all listings belonging to this owner/business
  const ownerListings = listings.filter(
    (item) => toOwnerSlug(item.ownerName || '') === slug
  );

  // Check if current logged-in user matches this profile
  let savedUserProfile = null;
  try {
    const raw = localStorage.getItem('rentall_user_profile');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (toOwnerSlug(parsed.name || '') === slug) {
        savedUserProfile = parsed;
      }
    }
  } catch {
    // ignore
  }

  const firstItem = ownerListings[0];
  const displayName =
    savedUserProfile?.name || firstItem?.ownerName || decodeURIComponent(slug || 'Member');
  const accountType =
    savedUserProfile?.accountType || firstItem?.specs?.accountType || 'individual';
  const businessTagline =
    savedUserProfile?.tagline ||
    firstItem?.specs?.businessTagline ||
    (accountType === 'business'
      ? 'Verified Rental Shop & Service Provider'
      : 'Verified RentAll.lk Member');
  const bio =
    savedUserProfile?.bio ||
    firstItem?.specs?.ownerBio ||
    'Trusted member offering well-maintained rentals with transparent pricing and direct owner contact.';
  const phone = savedUserProfile?.phone || firstItem?.ownerPhone || '';
  const location =
    savedUserProfile?.location ||
    (firstItem ? `${firstItem.city}, ${firstItem.district}` : 'Sri Lanka');

  const cleanPhone = phone.replace(/\D/g, '');
  const waPhone = cleanPhone.startsWith('0') ? `94${cleanPhone.slice(1)}` : cleanPhone;

  const handleShareProfile = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: `${displayName} on RentAll.lk`, url });
      } catch {
        // ignore cancel
      }
    } else {
      navigator.clipboard?.writeText(url);
      alert('Profile link copied!');
    }
  };

  if (ownerListings.length === 0 && !savedUserProfile) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <h2 className="text-xl font-extrabold text-[#14213D]">Profile not found</h2>
        <p className="mt-1 text-sm text-[#86868B]">
          This member currently has no active listings.
        </p>
        <Link
          to="/explore"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#1F4FD8] px-6 py-2.5 text-sm font-bold text-white"
        >
          Browse Rentals
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F7FA] pb-24">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-[#0B192C] via-[#14213D] to-[#1F4FD8] pt-6 pb-20 text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            to="/explore"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur-md hover:bg-white/20"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Explore
          </Link>

          <button
            type="button"
            onClick={handleShareProfile}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur-md hover:bg-white/20"
          >
            <Share2 className="h-3.5 w-3.5" />
            Share Store
          </button>
        </div>
      </div>

      {/* Profile Header Card */}
      <div className="mx-auto -mt-14 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-gray-200/90 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              {/* Avatar */}
              <div
                className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-2xl font-extrabold text-white shadow-sm sm:h-20 sm:w-20 ${
                  accountType === 'business' ? 'bg-[#14213D]' : 'bg-[#1F4FD8]'
                }`}
              >
                {accountType === 'business' ? (
                  <Building2 className="h-8 w-8 sm:h-9 sm:w-9" />
                ) : (
                  displayName.charAt(0).toUpperCase()
                )}
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl font-extrabold text-[#14213D] sm:text-2xl">
                    {displayName}
                  </h1>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-[#128C4A]">
                    <BadgeCheck className="h-3.5 w-3.5" /> Verified
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#F5F7FA] px-2.5 py-0.5 text-xs font-bold text-[#14213D]">
                    {accountType === 'business' ? (
                      <>
                        <Building2 className="h-3 w-3 text-[#1F4FD8]" /> Business / Shop
                      </>
                    ) : (
                      <>
                        <User className="h-3 w-3 text-[#1F4FD8]" /> Individual Owner
                      </>
                    )}
                  </span>
                </div>

                <p className="mt-1 text-xs font-semibold text-[#1F4FD8] sm:text-sm">
                  {businessTagline}
                </p>

                <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-[#86868B]">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#1F4FD8]" />
                    {location}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#14213D]">
                    <Package className="h-3.5 w-3.5 text-[#1F4FD8]" />
                    {ownerListings.length}{' '}
                    {ownerListings.length === 1 ? 'Active Listing' : 'Active Listings'}
                  </span>
                </div>
              </div>
            </div>

            {/* Direct Contact Buttons */}
            {phone && (
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={`tel:${cleanPhone}`}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#1F4FD8] px-5 text-xs font-bold text-white shadow-xs transition hover:bg-[#1F4FD8]/90 sm:flex-initial"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call {phone}</span>
                </a>
                <a
                  href={`https://wa.me/${waPhone}?text=${encodeURIComponent(
                    `Hi ${displayName}, I saw your rentals on RentAll.lk.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#128C4A] px-5 text-xs font-bold text-white shadow-xs transition hover:bg-[#0F763E] sm:flex-initial"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            )}
          </div>

          {bio && (
            <p className="mt-5 border-t border-gray-100 pt-4 text-sm leading-relaxed text-[#14213D]/80">
              {bio}
            </p>
          )}
        </div>

        {/* All Items Listed by This Owner / Business */}
        <div className="mt-8">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-extrabold text-[#14213D] sm:text-xl">
                Items Available from {displayName}
              </h2>
              <p className="text-xs text-[#86868B]">
                මෙම හිමිකරු / ආයතනය විසින් පළ කර ඇති සියලුම රෙන්ටල්ස්
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {ownerListings.map((item) => (
              <RentalCard
                key={item.id}
                item={item}
                isSaved={savedIds.includes(item.id)}
                onToggleSave={onToggleSave}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}