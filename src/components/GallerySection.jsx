import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/festData.js';
import SectionHeader from './SectionHeader.jsx';

/**
 * PRATIGYA Season 1 asymmetric masonry gallery and accessible fullscreen lightbox.
 * Portaled directly into `document.body` so parent route/scroll transforms never
 * displace the centered dialog or cover it with the sticky navbar.
 */
export default function GallerySection() {
  const [activeIndex, setActiveIndex] = useState(null);
  const lastTriggerRef = useRef(null);
  const closeBtnRef = useRef(null);
  const touchStartXRef = useRef(null);

  const isLightboxOpen = activeIndex !== null;
  const activePhoto = isLightboxOpen ? GALLERY_PHOTOS[activeIndex] : null;

  const openLightbox = (index, triggerEl) => {
    lastTriggerRef.current = triggerEl;
    setActiveIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
    const triggerEl = lastTriggerRef.current;
    if (triggerEl && typeof triggerEl.focus === 'function') {
      requestAnimationFrame(() => {
        triggerEl.focus({ preventScroll: true });
      });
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

  // Lock body scroll without jumping scroll position and support keyboard shortcuts
  useEffect(() => {
    if (!isLightboxOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus({ preventScroll: true });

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

  const handleTouchStart = (event) => {
    touchStartXRef.current = event.touches?.[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event) => {
    if (touchStartXRef.current === null) return;
    const endX = event.changedTouches?.[0]?.clientX ?? touchStartXRef.current;
    const deltaX = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(deltaX) >= 45) {
      if (deltaX < 0) showNext();
      else showPrevious();
    }
  };

  const lightboxModal =
    isLightboxOpen && activePhoto && typeof document !== 'undefined'
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-lightbox-title"
            onClick={(event) => {
              if (event.target === event.currentTarget) closeLightbox();
            }}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-[#020c18]/88 p-3 backdrop-blur-md sm:p-6"
          >
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative flex max-h-[92svh] w-full max-w-[960px] flex-col overflow-hidden rounded-3xl border border-[#7dd3fc]/25 bg-[#04192e]/95 text-white shadow-[0_28px_90px_rgba(0,0,0,0.72)]"
            >
              {/* Top Bar with Category Badge, Counter, and Close Button */}
              <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full border border-[#5eead4]/35 bg-[#0e8599]/20 px-3 py-0.5 text-[11px] font-extrabold tracking-[0.16em] text-[#5eead4] uppercase">
                    {activePhoto.category}
                  </span>
                  <span className="font-mono text-xs font-bold text-[#9cc7de]">
                    {activeIndex + 1} / {GALLERY_PHOTOS.length}
                  </span>
                </div>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close image preview"
                  className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-[#0e8599]"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Centered Image Stage with Left / Right Controls */}
              <div className="relative flex min-h-0 flex-1 items-center justify-center bg-[#020e1c]/80 p-3 sm:px-16 sm:py-5">
                <button
                  type="button"
                  onClick={showPrevious}
                  aria-label="Previous image"
                  className="hidden h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#04192e]/85 text-white shadow-lg transition-colors hover:border-[#5eead4] hover:bg-[#0e8599] sm:absolute sm:top-1/2 sm:left-3.5 sm:flex sm:-translate-y-1/2"
                >
                  <ChevronLeft size={22} />
                </button>

                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  className="max-h-[52svh] w-auto max-w-full rounded-xl object-contain shadow-[0_16px_48px_rgba(0,0,0,0.45)] sm:max-h-[60svh]"
                />

                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next image"
                  className="hidden h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#04192e]/85 text-white shadow-lg transition-colors hover:border-[#5eead4] hover:bg-[#0e8599] sm:absolute sm:top-1/2 sm:right-3.5 sm:flex sm:-translate-y-1/2"
                >
                  <ChevronRight size={22} />
                </button>
              </div>

              {/* Title, Description, and Mobile Left/Right Controls */}
              <div className="border-t border-white/10 bg-[#051d36]/95 px-4 py-4 sm:px-6">
                <h4
                  id="gallery-lightbox-title"
                  className="font-display text-base font-bold text-white sm:text-xl"
                >
                  {activePhoto.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[#bdd4e8] sm:text-sm">
                  {activePhoto.description || activePhoto.alt}
                </p>

                <div className="mt-3 flex items-center justify-between gap-3 sm:hidden">
                  <button
                    type="button"
                    onClick={showPrevious}
                    aria-label="Previous image"
                    className="inline-flex h-10 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/10 text-xs font-bold text-white transition-colors hover:bg-[#0e8599]"
                  >
                    <ChevronLeft size={16} />
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next image"
                    className="inline-flex h-10 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/10 text-xs font-bold text-white transition-colors hover:bg-[#0e8599]"
                  >
                    Next
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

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
            Click any photograph to view details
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

      {lightboxModal}
    </section>
  );
}
