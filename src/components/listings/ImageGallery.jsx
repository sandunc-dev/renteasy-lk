import React, { useState } from 'react';

export default function ImageGallery({ images = [], title = '' }) {
  const safeImages =
    images.length > 0
      ? images
      : ['https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=80'];

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
      {/* Main Large Photo */}
      <div className="overflow-hidden rounded-2xl bg-gray-100 md:col-span-2">
        <img
          src={safeImages[activeIndex]}
          alt={title}
          className="h-72 w-full object-cover sm:h-96"
        />
      </div>

      {/* Thumbnails */}
      <div className="grid grid-cols-3 gap-2 md:grid-cols-2 md:grid-rows-2">
        {safeImages.slice(0, 4).map((img, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className={`overflow-hidden rounded-xl border-2 transition ${
              activeIndex === idx ? 'border-[#0071E3]' : 'border-transparent opacity-80 hover:opacity-100'
            }`}
          >
            <img src={img} alt={`${title} ${idx + 1}`} className="h-24 w-full object-cover md:h-full" />
          </button>
        ))}
      </div>
    </div>
  );
}