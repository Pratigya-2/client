import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HERO_CHIPS } from '../data/festData.js';
import NepalLandscapeArtwork from './NepalLandscapeArtwork.jsx';

/**
 * Hero section featuring:
 * - Transparent Nepal blue Himalayan & heritage landscape (tuned cleanly for both Light & Dark sea modes)
 * - Clean editorial copy without noisy HUD clutter
 * - Unified Liquid Glass CTAs and interactive 3D Sea-Glass 2.0 Prism
 */
export default function Hero() {
  const stackRef = useRef(null);

  const handlePointerMove = (event) => {
    if (event.pointerType === 'touch') return;
    const stackEl = stackRef.current;
    if (!stackEl) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const xRatio = (event.clientX - rect.left) / rect.width;
    const yRatio = (event.clientY - rect.top) / rect.height;

    stackEl.style.setProperty('--ry', `${(xRatio - 0.5) * 22}deg`);
    stackEl.style.setProperty('--rx', `${(yRatio - 0.5) * -14}deg`);
  };

  const handlePointerLeave = () => {
    const stackEl = stackRef.current;
    if (!stackEl) return;
    stackEl.style.setProperty('--ry', '0deg');
    stackEl.style.setProperty('--rx', '0deg');
  };

  return (
    <header
      id="top"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto grid min-h-[84svh] max-w-[1200px] grid-cols-1 items-center gap-8 px-[5vw] pt-28 pb-12 sm:pt-32 sm:pb-16 lg:grid-cols-[1.12fr_0.88fr]"
    >
      {/* Theme-Reactive Nepal Himalayan & Heritage Vector Landscape */}
      <NepalLandscapeArtwork />

      {/* Left Column: Brand Copy, CTAs & Reach Chips */}
      <div className="hero-stagger relative z-10">
        <span
          className="liquid-glass mb-5 inline-flex items-center gap-2.5 rounded-full border-l-[3px] border-l-[#b94a3b] px-4 py-1.5 text-xs font-semibold text-[#184b68] sm:py-2 sm:text-sm dark:border-l-[#2dd4bf] dark:text-[#cdeeff]"
          style={{ fontFamily: 'var(--font-devanagari)' }}
        >
          विद्यार्थी नवप्रवर्तन महोत्सव
          <span className="font-sans text-[0.7rem] font-bold tracking-[0.12em] text-[#8a5960] dark:text-[#5eead4]">
            · NEPAL
          </span>
        </span>

        <h1
          className="mb-3 bg-gradient-to-r from-[#0d3b66] via-[#0f5da8] to-[#0e8599] bg-clip-text text-[clamp(2.9rem,12.5vw,6.7rem)] leading-[1.08] font-extrabold tracking-normal text-transparent dark:from-[#f0f9ff] dark:via-[#7dd3fc] dark:to-[#2dd4bf]"
          style={{ fontFamily: 'var(--font-devanagari)' }}
        >
          प्रतिज्ञा 2.0
        </h1>

        <h2 className="font-display mb-4 text-[clamp(0.98rem,2.4vw,1.45rem)] font-bold tracking-[0.04em] text-[#1d466b] dark:text-[#d8effc]">
          NEPAL NATIONAL TECH-FEST &amp; EXHIBITION
        </h2>

        <p className="mb-7 max-w-[580px] text-[0.98rem] leading-relaxed text-[#43647e] sm:text-[1.06rem] dark:text-[#9cc7de]">
          A national stage for students across Nepal to build working prototypes, pitch
          original ideas, and engineer autonomous robotics. Organised by the School of
          Engineering, Far Western University.
        </p>

        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-3.5">
          <Link
            to="/register"
            className="btn-primary inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-7 py-3 text-[0.95rem] font-bold text-white sm:w-auto"
          >
            Register your team
            <ArrowRight size={16} />
          </Link>
          <Link
            to="/competitions"
            className="btn-glass inline-flex min-h-[48px] w-full items-center justify-center rounded-full px-7 py-3 text-[0.95rem] font-bold sm:w-auto"
          >
            Explore competitions
          </Link>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {HERO_CHIPS.map((chip) => (
            <span
              key={chip.label}
              className="liquid-glass rounded-2xl px-4 py-2 text-[0.8rem] text-[#43647e] sm:text-[0.83rem] dark:text-[#a6cfe4]"
            >
              <strong className="mr-1.5 font-bold text-[#0f3b66] dark:text-white">
                {chip.metric}
              </strong>
              {chip.label}
            </span>
          ))}
        </div>
      </div>

      {/* Right Column: Interactive 3D Liquid-Glass Prism Stack */}
      <div
        aria-hidden="true"
        className="iso-scene relative z-10 grid h-[270px] place-items-center sm:h-[360px] lg:h-[min(480px,50vw)]"
      >
        <div ref={stackRef} className="iso-stack">
          <div className="iso-layer iso-layer-1" />
          <div className="iso-layer iso-layer-2">
            <svg viewBox="0 0 340 340" className="h-full w-full">
              <path d="M0 90H100L130 120H240" />
              <path d="M340 250H230L200 220H110" style={{ animationDelay: '-2s' }} />
              <path d="M90 340V230L120 200" style={{ animationDelay: '-3.5s' }} />
              <path d="M250 0V100L220 130" style={{ animationDelay: '-1s' }} />
            </svg>
          </div>
          <div className="iso-layer iso-layer-3 font-display text-[clamp(1.7rem,4.8vw,3rem)] font-extrabold text-white">
            2.0
          </div>
        </div>
      </div>
    </header>
  );
}
