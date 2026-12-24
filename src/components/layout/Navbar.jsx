import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Plus, User } from 'lucide-react';
import { APP_NAME } from '../../utils/constants';

export default function Navbar() {
  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path ? 'text-[#1D1D1F] font-semibold' : 'text-[#86868B] hover:text-[#1D1D1F]';

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200/80 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0071E3] text-white shadow-sm">
            <Home className="h-5 w-5" />
          </div>
          <span className="text-xl font-bold tracking-tight text-[#1D1D1F]">{APP_NAME}</span>
        </Link>

        {/* Center Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-8 text-sm">
          <Link to="/" className={`transition-colors ${isActive('/')}`}>
            Home
          </Link>
          <Link to="/explore" className={`transition-colors ${isActive('/explore')}`}>
            Explore
          </Link>
          <a href="/#how-it-works" className="text-[#86868B] transition-colors hover:text-[#1D1D1F]">
            How It Works
          </a>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <Link
            to="/post"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0071E3] px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-[#0077ED] active:scale-[0.99]"
          >
            <Plus className="h-4 w-4" />
            <span>Post an Item</span>
          </Link>

          <Link
            to="/auth"
            className="hidden sm:inline-flex px-3 py-2 text-sm font-medium text-[#1D1D1F] transition hover:text-[#0071E3]"
          >
            Login
          </Link>

          <Link
            to="/profile"
            title="My Profile"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-[#F5F5F7] text-[#1D1D1F] transition hover:bg-gray-200/70"
          >
            <User className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}