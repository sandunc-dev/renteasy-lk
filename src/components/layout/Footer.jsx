import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { APP_NAME } from '../../utils/constants';

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white pb-20 md:pb-10">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0071E3] text-white">
              <Home className="h-4 w-4" />
            </div>
            <div>
              <span className="text-base font-bold text-[#1D1D1F]">{APP_NAME}</span>
              <p className="text-xs text-[#86868B]">ඕනෑම දෙයක් රෙන්ට් එකට ගන්න — Rent Anything Across Sri Lanka</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-6 text-sm text-[#86868B]">
            <Link to="/explore" className="hover:text-[#1D1D1F]">Explore</Link>
            <Link to="/post" className="hover:text-[#1D1D1F]">Post an Item</Link>
            <Link to="/profile" className="hover:text-[#1D1D1F]">My Listings</Link>
            <Link to="/admin" className="hover:text-[#1D1D1F]">Admin</Link>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-100 pt-6 text-xs text-[#86868B]">
          © {new Date().getFullYear()} {APP_NAME}. Built for Sri Lanka. Direct contact with owners, zero middleman fees.
        </div>
      </div>
    </footer>
  );
}