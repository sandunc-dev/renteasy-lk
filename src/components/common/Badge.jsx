import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function Badge({ type = 'verified', text }) {
  if (type === 'verified') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-white/95 backdrop-blur-md px-2.5 py-1 text-xs font-medium text-[#0071E3] shadow-sm">
        <CheckCircle2 className="h-3.5 w-3.5 fill-[#0071E3] text-white" />
        {text || 'Verified'}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur-md px-2.5 py-1 text-xs font-medium text-emerald-700 shadow-sm">
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
      {text || 'Available Now'}
    </span>
  );
}