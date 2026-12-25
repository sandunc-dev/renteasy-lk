import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Home, Plus, User, Search } from 'lucide-react';

export default function Navbar() {
  const navLinkClass = ({ isActive }) =>
    `text-sm font-semibold transition-colors ${
      isActive ? 'text-[#0071E3]' : 'text-[#1D1D1F]/75 hover:text-[#1D1D1F]'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:h-16 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0071E3] text-white shadow-sm">
            <Home className="h-5 w-5" />
          </div>
          <span className="text-lg font-extrabold tracking-tight text-[#1D1D1F] sm:text-xl">
            RentAll.lk
          </span>
        </Link>

        {/* Desktop Center Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/explore" className={navLinkClass}>
            Explore
          </NavLink>
          <NavLink to="/profile" className={navLinkClass}>
            My Listings &amp; Saved
          </NavLink>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          {/* Mobile Quick Search Button */}
          <Link
            to="/explore"
            aria-label="Search rentals"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F5F7] text-[#1D1D1F] active:scale-95 md:hidden"
          >
            <Search className="h-4 w-4" />
          </Link>

          {/* Desktop Post + Account */}
          <Link
            to="/post"
            className="hidden items-center gap-1.5 rounded-full bg-[#0071E3] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0077ED] md:inline-flex"
          >
            <Plus className="h-4 w-4" />
            Post an Item
          </Link>

          <Link
            to="/auth"
            className="hidden text-sm font-semibold text-[#1D1D1F]/80 hover:text-[#1D1D1F] md:inline-block"
          >
            Login
          </Link>

          <Link
            to="/profile"
            aria-label="Profile"
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-[#F5F5F7] text-[#1D1D1F] hover:bg-gray-200/70 md:flex"
          >
            <User className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}