import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  User,
  Building2,
  Heart,
  Package,
  PlusCircle,
  Trash2,
  ExternalLink,
  CheckCircle2,
  Edit3,
  BadgeCheck,
  MapPin,
  Phone,
} from 'lucide-react';
import RentalCard from '../components/listings/RentalCard';
import { toOwnerSlug } from '../utils/slugify';

const DEFAULT_PROFILE = {
  accountType: 'individual', // 'individual' | 'business'
  name: '',
  tagline: '',
  bio: '',
  location: 'Colombo, Sri Lanka',
  phone: '',
};

export default function ProfilePage({
  listings = [],
  savedIds = [],
  onToggleSave,
  onDeleteListing,
}) {
  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem('rentall_user_profile');
      return saved ? { ...DEFAULT_PROFILE, ...JSON.parse(saved) } : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  });

  const [isEditing, setIsEditing] = useState(!profile.name);
  const [savedBanner, setSavedBanner] = useState(false);
  const [activeTab, setActiveTab] = useState('listings'); // 'listings' | 'saved'

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!profile.name.trim()) return;
    localStorage.setItem('rentall_user_profile', JSON.stringify(profile));
    setIsEditing(false);
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3000);
  };

  // Match user's own listings by ownerName or local ownership
  const myListings = listings.filter((item) => {
    if (profile.name.trim()) {
      return (
        item.ownerName?.trim().toLowerCase() === profile.name.trim().toLowerCase()
      );
    }
    return false;
  });

  const savedListings = listings.filter((item) => savedIds.includes(item.id));
  const publicSlug = profile.name.trim() ? toOwnerSlug(profile.name) : '';

  return (
    <div className="min-h-screen bg-[#F5F7FA] pb-24">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
        {/* Top Account Card */}
        <div className="rounded-3xl border border-gray-200/90 bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div
                className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-2xl font-extrabold text-white shadow-xs ${
                  profile.accountType === 'business' ? 'bg-[#14213D]' : 'bg-[#1F4FD8]'
                }`}
              >
                {profile.accountType === 'business' ? (
                  <Building2 className="h-8 w-8" />
                ) : profile.name ? (
                  profile.name.charAt(0).toUpperCase()
                ) : (
                  <User className="h-8 w-8" />
                )}
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl font-extrabold text-[#14213D] sm:text-2xl">
                    {profile.name || 'Set Up Your RentAll Account'}
                  </h1>
                  {profile.name && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-[#128C4A]">
                      <BadgeCheck className="h-3.5 w-3.5" /> Active
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs text-[#86868B] sm:text-sm">
                  {profile.tagline ||
                    'එකම ගිණුමකින් ඔබේ දේවල් රෙන්ට් එකට දෙන්න (Rent Out) සහ අවශ්‍ය දේවල් රෙන්ට් එකට ගන්න (Rent In)'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {publicSlug && (
                <Link
                  to={`/user/${publicSlug}`}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-gray-300 bg-white px-4 text-xs font-bold text-[#14213D] hover:bg-gray-50"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-[#1F4FD8]" />
                  Public Profile
                </Link>
              )}

              <button
                type="button"
                onClick={() => setIsEditing(!isEditing)}
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#F5F7FA] px-4 text-xs font-bold text-[#14213D] hover:bg-gray-200/70"
              >
                <Edit3 className="h-3.5 w-3.5 text-[#1F4FD8]" />
                {isEditing ? 'Close Editor' : 'Edit Profile'}
              </button>

              <Link
                to="/post"
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#1F4FD8] px-4 text-xs font-bold text-white shadow-xs hover:bg-[#1F4FD8]/90"
              >
                <PlusCircle className="h-3.5 w-3.5" />
                Post Ad
              </Link>
            </div>
          </div>

          {savedBanner && (
            <div className="mt-4 flex items-center gap-2 rounded-2xl bg-emerald-50 px-4 py-3 text-xs font-bold text-[#128C4A]">
              <CheckCircle2 className="h-4 w-4" />
              Profile updated! Your details will now auto-fill when posting ads and appear on your public page.
            </div>
          )}

          {/* Profile Setup / Edit Form */}
          {isEditing && (
            <form
              onSubmit={handleSaveProfile}
              className="mt-6 space-y-5 border-t border-gray-100 pt-6"
            >
              {/* Account Type Toggle: Individual vs Business / Shop */}
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-[#14213D]">
                  Account Type • ගිණුම් වර්ගය
                </label>
                <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() =>
                      setProfile((prev) => ({ ...prev, accountType: 'individual' }))
                    }
                    className={`flex items-center gap-3 rounded-2xl border-2 p-4 text-left transition ${
                      profile.accountType === 'individual'
                        ? 'border-[#1F4FD8] bg-[#1F4FD8]/5'
                        : 'border-gray-200 bg-[#F8FAFC]'
                    }`}
                  >
                    <User className="h-6 w-6 text-[#1F4FD8]" />
                    <div>
                      <span className="block text-sm font-extrabold text-[#14213D]">
                        Individual (පුද්ගලික ගිණුමක්)
                      </span>
                      <span className="block text-xs text-[#86868B]">
                        Homeowner, room owner, or personal renter
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setProfile((prev) => ({ ...prev, accountType: 'business' }))
                    }
                    className={`flex items-center gap-3 rounded-2xl border-2 p-4 text-left transition ${
                      profile.accountType === 'business'
                        ? 'border-[#1F4FD8] bg-[#1F4FD8]/5'
                        : 'border-gray-200 bg-[#F8FAFC]'
                    }`}
                  >
                    <Building2 className="h-6 w-6 text-[#1F4FD8]" />
                    <div>
                      <span className="block text-sm font-extrabold text-[#14213D]">
                        Business / Shop (ආයතනයක් / වෙළඳසැලක්)
                      </span>
                      <span className="block text-xs text-[#86868B]">
                        Real estate agency, tool rent shop, vehicle or camera rental
                      </span>
                    </div>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#14213D]">
                    {profile.accountType === 'business'
                      ? 'Business / Shop Name (ආයතනයේ නම) *'
                      : 'Your Full Name (ඔබේ නම) *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={profile.name}
                    onChange={(e) => setProfile((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder={
                      profile.accountType === 'business'
                        ? 'e.g. Kottawa Power Tools & Machinery'
                        : 'e.g. Mrs. Priyanthi Perera'
                    }
                    className="mt-2 h-12 w-full rounded-xl border border-gray-300 bg-[#F8FAFC] px-4 text-sm font-bold text-[#14213D] focus:border-[#1F4FD8] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#14213D]">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={profile.phone}
                    onChange={(e) => setProfile((prev) => ({ ...prev, phone: e.target.value }))}
                    placeholder="077 123 4567"
                    className="mt-2 h-12 w-full rounded-xl border border-gray-300 bg-[#F8FAFC] px-4 text-sm font-bold text-[#14213D] focus:border-[#1F4FD8] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#14213D]">
                    Tagline / Specialty (කෙටි හැඳින්වීම)
                  </label>
                  <input
                    type="text"
                    value={profile.tagline}
                    onChange={(e) =>
                      setProfile((prev) => ({ ...prev, tagline: e.target.value }))
                    }
                    placeholder="e.g. Construction Tools & Generators for Daily Rent"
                    className="mt-2 h-12 w-full rounded-xl border border-gray-300 bg-[#F8FAFC] px-4 text-sm text-[#14213D] focus:border-[#1F4FD8] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#14213D]">
                    City / Base Location
                  </label>
                  <input
                    type="text"
                    value={profile.location}
                    onChange={(e) =>
                      setProfile((prev) => ({ ...prev, location: e.target.value }))
                    }
                    placeholder="e.g. Kottawa, Colombo"
                    className="mt-2 h-12 w-full rounded-xl border border-gray-300 bg-[#F8FAFC] px-4 text-sm text-[#14213D] focus:border-[#1F4FD8] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#14213D]">
                  About / Shop Description (විස්තරය)
                </label>
                <textarea
                  rows={3}
                  value={profile.bio}
                  onChange={(e) => setProfile((prev) => ({ ...prev, bio: e.target.value }))}
                  placeholder="Write a short note about your rentals, opening hours, or terms..."
                  className="mt-2 w-full rounded-xl border border-gray-300 bg-[#F8FAFC] p-4 text-sm text-[#14213D] focus:border-[#1F4FD8] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="h-11 rounded-full bg-[#1F4FD8] px-7 text-sm font-bold text-white shadow-xs hover:bg-[#1F4FD8]/90"
                >
                  Save Profile
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Dual-Role Tabs: Rent Out (My Listings) vs Rent In (Saved Items) */}
        <div className="mt-7 flex gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('listings')}
            className={`inline-flex h-11 items-center gap-2 rounded-full px-5 text-xs font-extrabold transition sm:text-sm ${
              activeTab === 'listings'
                ? 'bg-[#14213D] text-white shadow-xs'
                : 'bg-white text-[#14213D] hover:bg-gray-100'
            }`}
          >
            <Package className="h-4 w-4" />
            <span>My Rent-Out Ads ({myListings.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('saved')}
            className={`inline-flex h-11 items-center gap-2 rounded-full px-5 text-xs font-extrabold transition sm:text-sm ${
              activeTab === 'saved'
                ? 'bg-[#14213D] text-white shadow-xs'
                : 'bg-white text-[#14213D] hover:bg-gray-100'
            }`}
          >
            <Heart className="h-4 w-4" />
            <span>Saved to Rent ({savedListings.length})</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="mt-6">
          {activeTab === 'listings' ? (
            myListings.length === 0 ? (
              <div className="rounded-3xl border border-gray-200 bg-white p-10 text-center">
                <p className="text-base font-extrabold text-[#14213D]">
                  No active ads under "{profile.name || 'your account'}" yet
                </p>
                <p className="mt-1 text-xs text-[#86868B]">
                  ඔබේ කාමරයක්, වාහනයක් හෝ භාණ්ඩයක් රෙන්ට් එකට දීමට පළමු ඇඩ් එක දාන්න.
                </p>
                <Link
                  to="/post"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#1F4FD8] px-6 py-2.5 text-sm font-bold text-white"
                >
                  <PlusCircle className="h-4 w-4" />
                  Post Your First Ad
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {myListings.map((item) => (
                  <div key={item.id} className="relative">
                    <RentalCard
                      item={item}
                      isSaved={savedIds.includes(item.id)}
                      onToggleSave={onToggleSave}
                    />
                    {onDeleteListing && (
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm('Delete this ad permanently?')) {
                            onDeleteListing(item.id);
                          }
                        }}
                        className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-white py-2 text-xs font-bold text-rose-600 hover:bg-rose-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Remove Ad
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )
          ) : savedListings.length === 0 ? (
            <div className="rounded-3xl border border-gray-200 bg-white p-10 text-center">
              <p className="text-base font-extrabold text-[#14213D]">No saved rentals yet</p>
              <p className="mt-1 text-xs text-[#86868B]">
                Tap the heart icon on any listing to save it here for later.
              </p>
              <Link
                to="/explore"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#1F4FD8] px-6 py-2.5 text-sm font-bold text-white"
              >
                Explore Rentals
              </Link>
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
      </div>
    </div>
  );
}