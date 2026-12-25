import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, Compass, Plus, Heart, User } from 'lucide-react';

export default function MobileBottomNav() {
  const location = useLocation();

  // Hide bottom tab bar on ItemDetailPage so Call/WhatsApp sticky bar has full space
  if (location.pathname.startsWith('/item/')) {
    return null;
  }

  const tabClass = ({ isActive }) =>
    `flex flex-1 flex-col items-center justify-center gap-1 py-1.5 text-[10px] font-semibold transition-transform active:scale-90 ${
      isActive ? 'text-[#0071E3]' : 'text-[#86868B]'
    }`;

  return (
    <nav
      aria-label="Mobile Navigation"
      className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-gray-200/80 bg-white/95 px-2 pt-1.5 backdrop-blur-xl md:hidden"
    >
      <div className="mx-auto flex max-w-md items-center justify-around">
        <NavLink to="/" end className={tabClass}>
          <Home className="h-5 w-5" />
          <span>Home</span>
        </NavLink>

        <NavLink to="/explore" className={tabClass}>
          <Compass className="h-5 w-5" />
          <span>Explore</span>
        </NavLink>

        {/* Center Raised + Post Action */}
        <NavLink
          to="/post"
          className="flex flex-1 flex-col items-center justify-center -mt-4 active:scale-95 transition-transform"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0071E3] text-white shadow-lg shadow-[#0071E3]/30 ring-4 ring-white">
            <Plus className="h-6 w-6" />
          </div>
          <span className="mt-1 text-[10px] font-bold text-[#0071E3]">Post Ad</span>
        </NavLink>

        <NavLink to="/profile?tab=saved" className={tabClass}>
          <Heart className="h-5 w-5" />
          <span>Saved</span>
        </NavLink>

        <NavLink to="/profile" end className={tabClass}>
          <User className="h-5 w-5" />
          <span>Profile</span>
        </NavLink>
      </div>
    </nav>
  );
}