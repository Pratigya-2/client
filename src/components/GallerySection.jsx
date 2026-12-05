import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/festData.js';
import SectionHeader from './SectionHeader.jsx';

/**
 * PRATIGYA Season 1 asymmetric masonry gallery and accessible fullscreen lightbox.
 * Supports mouse/touch taps, backdrop close, and keyboard navigation (Escape, Left, Right).
 */
export default function GallerySection() {
  const [activeIndex, setActiveIndex] = useState(null);
  const lastTriggerRef = useRef(null);
  const closeBtnRef = useRef(null);

  const isLightboxOpen = activeIndex !== null;
  const activePhoto = isLightboxOpen ? GALLERY_PHOTOS[activeIndex] : null;

  const openLightbox = (index, triggerEl) => {
    lastTriggerRef.current = triggerEl;
    setActiveIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
    if (lastTriggerRef.current) {
      lastTriggerRef.current.focus();
    }
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % GALLERY_PHOTOS.length));
  }, []);

  const showPrevious = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
    );
  }, []);

  // Lock body scroll and attach Escape / Arrow key shortcuts while lightbox is active
  useEffect(() => {
    if (!isLightboxOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowRight') showNext();
      if (event.key === 'ArrowLeft') showPrevious();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isLightboxOpen, closeLightbox, showNext, showPrevious]);

  return (
    <section
      id="gallery"
      className="relative mx-auto max-w-[1200px] overflow-hidden px-[5vw] py-14 sm:py-20"
    >
      <SectionHeader
        eyebrow="MEMORIES & MOMENTS"
        title="PRATIGYA Season 1 Gallery"
        description="Highlights from the first season, a two-day university-level student festival organized in 2079 by SOES, School of Engineering, Far Western University."
      />

      <div className="rv mx-auto mt-8 max-w-[1250px] sm:mt-10">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <span className="text-[11px] font-extrabold tracking-[0.2em] text-[#b58b35] dark:text-[#e6c57d]">
            {String(GALLERY_PHOTOS.length).padStart(2, '0')} PHOTOGRAPHS
          </span>
          <span className="text-xs text-[#707f91] dark:text-[#93a7cf]">
            A glimpse into innovation and creativity
          </span>
        </div>

        {/* Asymmetric Masonry Photo Grid */}
        <div className="gallery-masonry" aria-live="polite">
          {GALLERY_PHOTOS.map((photo, index) => (
            <button
              key={photo.title}
              type="button"
              onClick={(e) => openLightbox(index, e.currentTarget)}
              aria-label={`View ${photo.title}`}
              className="gallery-tile group relative cursor-pointer overflow-hidden rounded-2xl bg-[#e0f0f8] text-left isolate dark:border dark:border-[#1c4b75]/80 dark:bg-[#051d36]"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                className="block h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-107"
              />

              {/* Dark gradient vignette for crisp text readability */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#08142b]/88 via-[#08142b]/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100"
              />

              <span
                aria-hidden="true"
                className="absolute top-3 right-3 z-10 grid h-8 w-8 scale-95 place-items-center rounded-full bg-white/92 text-sm font-bold text-[#17345e] opacity-90 transition-all duration-300 sm:top-3.5 sm:right-3.5 sm:h-9 sm:w-9 sm:scale-90 sm:text-base sm:opacity-0 sm:group-hover:scale-100 sm:group-hover:opacity-100"
              >
                ↗
              </span>

              <div className="absolute inset-x-0 bottom-0 z-10 translate-y-1 p-3 transition-transform duration-300 group-hover:translate-y-0 sm:p-5">
                <small className="mb-1 block text-[8px] font-bold tracking-[0.18em] text-[#e6c57d] sm:text-[10px]">
                  {photo.category}
                </small>
                <h4 className="font-display text-xs font-bold text-white sm:text-[17px]">
                  {photo.title}
                </h4>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#cfe3f0]/75 pt-4 text-[10px] font-bold tracking-wider text-[#4b6982] sm:text-[11px] dark:border-[#1c4b75]/75 dark:text-[#89b4cf]">
          <span>PRATIGYA SEASON 1 · 2079</span>
          <span>Captured moments. Lasting memories.</span>
        </div>
      </div>

      {/* Fullscreen Lightbox Dialog */}
      {isLightboxOpen && activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeLightbox();
          }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#050a16]/96 px-3 py-16 sm:px-16 sm:py-14"
        >
          <button
            ref={closeBtnRef}
            type="button"
            onClick={closeLightbox}
            aria-label="Close image preview"
            className="absolute top-[max(1rem,env(safe-area-inset-top))] right-4 grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-white/15 text-white transition-colors hover:bg-[#b58b35] sm:right-6"
          >
            <X size={24} />
          </button>

          <button
            type="button"
            onClick={showPrevious}
            aria-label="Previous image"
            className="absolute bottom-5 left-4 grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-white/15 text-white transition-colors hover:bg-[#b58b35] sm:top-1/2 sm:bottom-auto sm:left-6 sm:h-12 sm:w-12 sm:-translate-y-1/2"
          >
            <ChevronLeft size={22} />
          </button>

          <div className="flex h-full w-full max-w-[1100px] flex-col items-center justify-center">
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="max-h-[calc(100%-64px)] max-w-full rounded-lg object-contain shadow-[0_15px_60px_rgba(0,0,0,0.4)]"
            />
            <div className="flex w-full items-center justify-between gap-4 pt-3 text-xs text-white sm:pt-4 sm:text-sm">
              <span className="font-semibold">{activePhoto.title}</span>
              <span className="font-bold text-[#d8b86b]">
                {activeIndex + 1} / {GALLERY_PHOTOS.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={showNext}
            aria-label="Next image"
            className="absolute right-4 bottom-5 grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-white/15 text-white transition-colors hover:bg-[#b58b35] sm:top-1/2 sm:right-6 sm:bottom-auto sm:h-12 sm:w-12 sm:-translate-y-1/2"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      )}
    </section>
  );
}
