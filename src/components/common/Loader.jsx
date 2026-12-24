import React from 'react';

export default function Loader({ text = 'Loading rentals...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-gray-200 border-t-[#0071E3]" />
      <p className="mt-3 text-sm text-[#86868B]">{text}</p>
    </div>
  );
}