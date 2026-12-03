import { useRef } from 'react';
import { HERO_CHIPS } from '../data/festData.js';

/**
 * Hero section featuring the Himalayan backdrop illustration, Devanagari festival title,
 * reach metric chips, primary CTAs, and an interactive 3D isometric engineering stack
 * optimized for both mobile viewports and widescreen PCs.
 */
export default function Hero() {
  const stackRef = useRef(null);

  const handlePointerMove = (event) => {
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
      className="relative mx-auto grid min-h-[82svh] max-w-[1200px] grid-cols-1 items-center gap-6 px-[5vw] pt-28 pb-12 sm:pt-32 sm:pb-16 lg:grid-cols-[1.12fr_0.88fr]"
    >
      {/* Subtle Himalayan mountain silhouette backdrop (adapts cleanly between light & dark) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[min(58vh,560px)] overflow-hidden"
      >
        <img
          src="/nepal-himalaya.svg"
          alt=""
          className="absolute -right-[4%] -bottom-[12%] h-auto w-[min(820px,95vw)] opacity-25 mix-blend-multiply select-none dark:opacity-20 dark:invert dark:mix-blend-screen"
        />
      </div>

      {/* Left Column: Brand Copy, CTAs & Reach Chips */}
      <div className="hero-stagger relative z-10">
        <span
          className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-[#d8e6e9] border-l-[3px] border-l-[#b94a3b] bg-[#edf4f7]/90 px-4 py-1.5 text-xs font-medium text-[#315b68] sm:mb-5 sm:py-2 sm:text-sm dark:border-[#244075] dark:border-l-[#38e1ff] dark:bg-[#0b193d]/85 dark:text-[#c7dbff]"
          style={{ fontFamily: 'var(--font-devanagari)' }}
        >
          विद्यार्थी नवप्रवर्तन महोत्सव{' '}
          <span className="font-sans text-[0.7rem] font-bold tracking-[0.1em] text-[#8a5960] dark:text-[#38e1ff]">
            · NEPAL
          </span>
        </span>

        <h1
          className="mb-2.5 bg-gradient-to-r from-[#163d6d] via-[#175582] to-[#176b83] bg-clip-text text-[clamp(2.9rem,12.5vw,6.8rem)] leading-[1.08] font-extrabold tracking-normal text-transparent sm:mb-3 dark:from-white dark:via-[#8fbcff] dark:to-[#38e1ff]"
          style={{ fontFamily: 'var(--font-devanagari)' }}
        >
          प्रतिज्ञा 2.0
        </h1>

        <h2 className="font-display mb-3.5 text-[clamp(0.98rem,2.5vw,1.5rem)] font-bold tracking-[0.04em] text-[#29445f] sm:mb-4 dark:text-[#dbe8ff]">
          NEPAL NATIONAL TECH-FEST &amp; EXHIBITION
        </h2>

        <p className="mb-6 max-w-[590px] text-[0.98rem] leading-relaxed text-[#52657a] sm:mb-7 sm:text-[1.06rem] dark:text-[#93a7cf]">
          A platform for students across Nepal to turn ideas into working projects, present
          engineering models and build technology solutions together. Organised by the School
          of Engineering, Far Western University.
        </p>

        <div className="mb-7 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:flex-wrap sm:gap-3.5">
          <a
            href="#register"
            className="btn-primary inline-flex min-h-[46px] w-full items-center justify-center rounded-full px-7 py-3.5 text-[0.95rem] font-bold text-white sm:w-auto"
          >
            Registration details
          </a>
          <a
            href="#competitions"
            className="inline-flex min-h-[46px] w-full items-center justify-center rounded-full border border-[#cbd9e6] bg-white px-7 py-3.5 text-[0.95rem] font-bold text-[#21486f] transition-all hover:-translate-y-0.5 hover:border-[#16877f] hover:shadow-[0_4px_14px_rgba(22,135,127,0.12)] sm:w-auto dark:border-[#2a457a] dark:bg-[#0c1b42]/80 dark:text-[#dbe8ff] dark:hover:border-[#38e1ff] dark:hover:shadow-[0_0_24px_rgba(56,225,255,0.22)]"
          >
            Explore competitions
          </a>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {HERO_CHIPS.map((chip) => (
            <span
              key={chip.label}
              className="rounded-2xl border border-[#e0e7ef] bg-white px-3.5 py-2 text-[0.8rem] text-[#53677f] shadow-xs sm:px-4 sm:text-[0.82rem] dark:border-[#243d70] dark:bg-[#091538]/85 dark:text-[#93a7cf]"
            >
              <strong className="mr-1.5 font-bold text-[#214b76] dark:text-white">
                {chip.metric}
              </strong>
              {chip.label}
            </span>
          ))}
        </div>
      </div>

      {/* Right Column: Interactive 3D Isometric Engineering Stack */}
      <div
        aria-hidden="true"
        className="iso-scene relative z-10 grid h-[270px] place-items-center sm:h-[360px] lg:h-[min(500px,54vw)]"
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
