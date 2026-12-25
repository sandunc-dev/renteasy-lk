import React, { useState } from 'react';
import { Images, X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function ImageGallery({ images = [], title = 'Listing' }) {
  const safeImages =
    images.length > 0
      ? images
      : ['https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80'];

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);

  const openAt = (idx) => {
    setCurrentIdx(idx);
    setLightboxOpen(true);
  };

  const nextSlide = (e) => {
    e?.stopPropagation();
    setCurrentIdx((prev) => (prev + 1) % safeImages.length);
  };

  const prevSlide = (e) => {
    e?.stopPropagation();
    setCurrentIdx((prev) => (prev - 1 + safeImages.length) % safeImages.length);
  };

  return (
    <>
      {/* Mobile Swipeable Gallery */}
      <div className="relative -mx-4 sm:mx-0 lg:hidden">
        <div className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto sm:rounded-3xl">
          {safeImages.map((src, idx) => (
            <div
              key={idx}
              onClick={() => openAt(idx)}
              className="aspect-[4/3] w-full shrink-0 snap-center bg-gray-100"
            >
              <img
                src={src}
                alt={`${title} - ${idx + 1}`}
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => openAt(0)}
          className="absolute bottom-3 right-4 inline-flex items-center gap-1.5 rounded-full bg-[#14213D]/85 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm"
        >
          <Images className="h-3.5 w-3.5" />
          <span>{safeImages.length} photos</span>
        </button>
      </div>

      {/* Desktop 1 Large + 3 Thumbnails Grid */}
      <div className="relative hidden h-[410px] grid-cols-4 grid-rows-2 gap-3 overflow-hidden rounded-3xl lg:grid">
        {/* Main Large Photo */}
        <button
          type="button"
          onClick={() => openAt(0)}
          className={`group relative overflow-hidden bg-gray-100 focus:outline-none ${
            safeImages.length === 1 ? 'col-span-4 row-span-2' : 'col-span-3 row-span-2'
          }`}
        >
          <img
            src={safeImages[0]}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </button>

        {/* Right Side Thumbnails */}
        {safeImages.length > 1 && (
          <button
            type="button"
            onClick={() => openAt(1)}
            className={`group relative overflow-hidden bg-gray-100 focus:outline-none ${
              safeImages.length === 2 ? 'col-span-1 row-span-2' : 'col-span-1 row-span-1'
            }`}
          >
            <img
              src={safeImages[1]}
              alt={`${title} 2`}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </button>
        )}

        {safeImages.length === 3 && (
          <button
            type="button"
            onClick={() => openAt(2)}
            className="group relative col-span-1 row-span-1 overflow-hidden bg-gray-100 focus:outline-none"
          >
            <img
              src={safeImages[2]}
              alt={`${title} 3`}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#14213D] shadow-sm">
              <Images className="h-3.5 w-3.5" />
              View all photos
            </span>
          </button>
        )}

        {safeImages.length >= 4 && (
          <div className="col-span-1 row-span-1 grid grid-rows-2 gap-3">
            <button
              type="button"
              onClick={() => openAt(2)}
              className="group relative overflow-hidden bg-gray-100 focus:outline-none"
            >
              <img
                src={safeImages[2]}
                alt={`${title} 3`}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </button>
            <button
              type="button"
              onClick={() => openAt(3)}
              className="group relative overflow-hidden bg-gray-100 focus:outline-none"
            >
              <img
                src={safeImages[3]}
                alt={`${title} 4`}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-[#14213D]/50 text-xs font-bold text-white backdrop-blur-[1px]">
                View all ({safeImages.length})
              </span>
            </button>
          </div>
        )}

        {safeImages.length === 1 && (
          <button
            type="button"
            onClick={() => openAt(0)}
            className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-[#14213D] shadow-md transition hover:bg-white"
          >
            <Images className="h-3.5 w-3.5" />
            View full photo
          </button>
        )}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#14213D]/95 p-4 text-white sm:p-6"
        >
          <div className="mx-auto flex w-full max-w-5xl items-center justify-between">
            <span className="text-sm font-semibold">
              {currentIdx + 1} / {safeImages.length}
            </span>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative mx-auto my-4 flex w-full max-w-5xl flex-1 items-center justify-center">
            {safeImages.length > 1 && (
              <button
                type="button"
                onClick={prevSlide}
                className="absolute left-1 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 hover:bg-white/25"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
            )}

            <img
              src={safeImages[currentIdx]}
              alt={title}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[78vh] max-w-full rounded-2xl object-contain"
            />

            {safeImages.length > 1 && (
              <button
                type="button"
                onClick={nextSlide}
                className="absolute right-1 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 hover:bg-white/25"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            )}
          </div>

          <p className="pb-2 text-center text-xs text-white/75">{title}</p>
        </div>
      )}
    </>
  );
}