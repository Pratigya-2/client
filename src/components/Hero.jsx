import { useRef } from 'react';
import { HERO_CHIPS } from '../data/festData.js';

/**
 * Hero section featuring the Himalayan backdrop illustration, Devanagari festival title,
 * reach metric chips, primary CTAs, and an interactive 3D isometric engineering stack
 * that tilts smoothly in response to pointer movement.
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
      className="relative mx-auto grid min-h-[84svh] max-w-[1200px] grid-cols-1 items-center gap-6 px-[5vw] pt-32 pb-16 lg:grid-cols-[1.12fr_0.88fr]"
    >
      {/* Subtle Himalayan mountain silhouette backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[min(64vh,580px)] overflow-hidden"
      >
        <img
          src="/nepal-himalaya.svg"
          alt=""
          className="absolute -right-[2%] -bottom-[14%] h-auto w-[min(820px,84vw)] opacity-25 mix-blend-multiply select-none"
        />
      </div>

      {/* Left Column: Brand Copy, CTAs & Reach Chips */}
      <div className="hero-stagger relative z-10">
        <span
          className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#d8e6e9] border-l-[3px] border-l-[#b94a3b] bg-[#edf4f7]/90 px-4 py-2 text-sm font-medium text-[#315b68]"
          style={{ fontFamily: 'var(--font-devanagari)' }}
        >
          विद्यार्थी नवप्रवर्तन महोत्सव{' '}
          <span className="font-sans text-[0.72rem] font-bold tracking-[0.1em] text-[#8a5960]">
            · NEPAL
          </span>
        </span>

        <h1
          className="mb-3 bg-gradient-to-r from-[#163d6d] via-[#175582] to-[#176b83] bg-clip-text text-[clamp(3.3rem,11vw,6.8rem)] leading-[1.08] font-extrabold tracking-normal text-transparent"
          style={{ fontFamily: 'var(--font-devanagari)' }}
        >
          प्रतिज्ञा 2.0
        </h1>

        <h2 className="font-display mb-4 text-[clamp(1.05rem,2.4vw,1.5rem)] font-bold tracking-[0.04em] text-[#29445f]">
          NEPAL NATIONAL TECH-FEST &amp; EXHIBITION
        </h2>

        <p className="mb-7 max-w-[590px] text-[1.06rem] leading-relaxed text-[#52657a]">
          A platform for students across Nepal to turn ideas into working projects, present
          engineering models and build technology solutions together. Organised by the School
          of Engineering, Far Western University.
        </p>

        <div className="mb-8 flex flex-wrap gap-3.5">
          <a
            href="#register"
            className="btn-primary inline-flex w-full items-center justify-center rounded-full px-7 py-3.5 text-[0.95rem] font-bold text-white sm:w-auto"
          >
            Registration details
          </a>
          <a
            href="#competitions"
            className="inline-flex w-full items-center justify-center rounded-full border border-[#cbd9e6] bg-white px-7 py-3.5 text-[0.95rem] font-bold text-[#21486f] transition-all hover:-translate-y-0.5 hover:border-[#16877f] hover:shadow-[0_4px_14px_rgba(22,135,127,0.12)] sm:w-auto"
          >
            Explore competitions
          </a>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {HERO_CHIPS.map((chip) => (
            <span
              key={chip.label}
              className="rounded-2xl border border-[#e0e7ef] bg-white px-4 py-2 text-[0.82rem] text-[#53677f] shadow-xs"
            >
              <strong className="mr-1.5 font-bold text-[#214b76]">{chip.metric}</strong>
              {chip.label}
            </span>
          ))}
        </div>
      </div>

      {/* Right Column: Interactive 3D Isometric Engineering Stack */}
      <div
        aria-hidden="true"
        className="iso-scene relative z-10 grid h-[min(460px,72vw)] place-items-center lg:h-[min(500px,54vw)]"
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
          <div className="iso-layer iso-layer-3 font-display text-[clamp(1.8rem,4.8vw,3rem)] font-extrabold text-white">
            2.0
          </div>
        </div>
      </div>
    </header>
  );
}
