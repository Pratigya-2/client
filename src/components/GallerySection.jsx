import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/festData.js';
import SectionHeader from './SectionHeader.jsx';

/**
 * PRATIGYA Season 1 asymmetric masonry gallery and accessible fullscreen lightbox.
 * Supports mouse clicks, backdrop close, and keyboard navigation (Escape, Left, Right).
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
    <section id="gallery" className="relative mx-auto max-w-[1200px] overflow-hidden px-[5vw] py-20">
      <SectionHeader
        eyebrow="MEMORIES & MOMENTS"
        title="PRATIGYA Season 1 Gallery"
        description="Highlights from the first season, a two-day university-level student festival organized in 2079 by SOES, School of Engineering, Far Western University."
      />

      <div className="rv mx-auto mt-10 max-w-[1250px]">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <span className="text-[11px] font-extrabold tracking-[0.2em] text-[#b58b35]">
            {String(GALLERY_PHOTOS.length).padStart(2, '0')} PHOTOGRAPHS
          </span>
          <span className="text-xs text-[#707f91]">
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
              className="gallery-tile group relative cursor-pointer overflow-hidden rounded-[13px] bg-[#e9edf4] text-left isolate"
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
                className="absolute top-3.5 right-3.5 z-10 grid h-9 w-9 scale-90 place-items-center rounded-full bg-white/92 text-base font-bold text-[#17345e] opacity-90 transition-all duration-300 sm:opacity-0 sm:group-hover:scale-100 sm:group-hover:opacity-100"
              >
                ↗
              </span>

              <div className="absolute inset-x-0 bottom-0 z-10 translate-y-1 p-4 text-white transition-transform duration-300 group-hover:translate-y-0 sm:p-5">
                <small className="mb-1 block text-[9px] font-bold tracking-[0.18em] text-[#e6c57d] sm:text-[10px]">
                  {photo.category}
                </small>
                <h4 className="font-display text-sm font-bold text-white sm:text-[17px]">
                  {photo.title}
                </h4>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#828c9c]/25 pt-4 text-[11px] font-bold tracking-wider text-[#707f91]">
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
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#050a16]/96 px-12 py-14 sm:px-20"
        >
          <button
            ref={closeBtnRef}
            type="button"
            onClick={closeLightbox}
            aria-label="Close image preview"
            className="absolute top-5 right-6 grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-white/15 text-white transition-colors hover:bg-[#b58b35]"
          >
            <X size={24} />
          </button>

          <button
            type="button"
            onClick={showPrevious}
            aria-label="Previous image"
            className="absolute top-1/2 left-2 grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/15 text-white transition-colors hover:bg-[#b58b35] sm:left-6 sm:h-12 sm:w-12"
          >
            <ChevronLeft size={22} />
          </button>

          <div className="flex h-full w-full max-w-[1100px] flex-col items-center justify-center">
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="max-h-[calc(100%-55px)] max-w-full rounded-lg object-contain shadow-[0_15px_60px_rgba(0,0,0,0.4)]"
            />
            <div className="flex w-full items-center justify-between gap-4 pt-4 text-sm text-white">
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
            className="absolute top-1/2 right-2 grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/15 text-white transition-colors hover:bg-[#b58b35] sm:right-6 sm:h-12 sm:w-12"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      )}
    </section>
  );
}
