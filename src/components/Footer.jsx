import { useEffect, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Phone } from 'lucide-react';

function footerNavClass({ isActive }) {
  return `block py-0.5 transition-colors ${
    isActive ? 'font-bold text-[#5eead4]' : 'hover:text-[#5eead4]'
  }`;
}

/**
 * Small crisp Facebook & Gmail brand logos rendered cleanly without text labels.
 */
function FacebookLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="#ffffff" aria-hidden="true">
      <path d="M13.5 21v-8.2h2.75l.41-3.2H13.5V7.55c0-.93.26-1.56 1.59-1.56h1.7V3.13c-.3-.04-1.31-.13-2.48-.13-2.46 0-4.14 1.5-4.14 4.25V9.6H7.4v3.2h2.77V21h3.33z" />
    </svg>
  );
}

function GmailLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M3 6.5v11c0 .83.67 1.5 1.5 1.5H6V10.1L3.3 8.1A1 1 0 0 0 3 6.5z"
      />
      <path
        fill="#34A853"
        d="M21 6.5v11c0 .83-.67 1.5-1.5 1.5H18v-8.9l2.7-2a1 1 0 0 1 .3-1.6z"
      />
      <path
        fill="#FBBC05"
        d="M18 10.1V5.6l-1.5 1.12L12 10.1 7.5 6.72 6 5.6v4.5l6 4.5 6-4.5z"
      />
      <path
        fill="#EA4335"
        d="M3 6.5c0-.95 1.07-1.48 1.83-.91L6 6.46l6 4.5 6-4.5 1.17-.87c.76-.57 1.83-.04 1.83.91 0 .54-.26 1.05-.69 1.37L12 14.1 3.69 7.87A1.7 1.7 0 0 1 3 6.5z"
      />
      <path fill="#C5221F" d="M3 6.5v1.37L6 10.1V6.46l-1.17-.87C4.07 5.02 3 5.55 3 6.5z" />
    </svg>
  );
}

const WAVE_FILL_PATH =
  'M0,46 C120,16 240,16 360,46 C480,76 600,76 720,46 C840,16 960,16 1080,46 C1200,76 1320,76 1440,46 C1560,16 1680,16 1800,46 C1920,76 2040,76 2160,46 C2280,16 2400,16 2520,46 C2640,76 2760,76 2880,46 L2880,115 L0,115 Z';

const WAVE_CREST_PATH =
  'M0,46 C120,16 240,16 360,46 C480,76 600,76 720,46 C840,16 960,16 1080,46 C1200,76 1320,76 1440,46 C1560,16 1680,16 1800,46 C1920,76 2040,76 2160,46 C2280,16 2400,16 2520,46 C2640,76 2760,76 2880,46';

/**
 * Lightweight, auto-sleeping overlay canvas mounted on top of the wavy deep-sea Footer.
 * Renders elliptical fish-dive plunge rings and splash droplets when the cursor crosses
 * the wavy sea border or touches the ocean surface, while keeping the fish hidden inside the footer.
 */
function FooterSeaRippleCanvas({ footerRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const footerEl = footerRef.current;
    if (!canvas || !footerEl) return undefined;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const coarsePointer = window.matchMedia?.('(pointer: coarse)').matches;
    const saveData = Boolean(navigator.connection?.saveData);
    const lowCpu =
      typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2;

    if (reducedMotion || coarsePointer || saveData || lowCpu) {
      return undefined;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let lastBorderRippleAt = 0;
    let wasInsideSea = false;

    const ripples = [];
    const droplets = [];

    const resize = () => {
      const rect = footerEl.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const ensureLoopRunning = () => {
      if (!rafId && !document.hidden) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const spawnDipSplash = (localX, localY, intensity = 1) => {
      if (ripples.length >= 18) ripples.shift();
      const ringCount = intensity > 1 ? 3 : 1;
      for (let i = 0; i < ringCount; i += 1) {
        ripples.push({
          x: localX,
          y: localY,
          radius: 5 + i * 7,
          maxRadius: (34 + i * 16) * intensity,
          speed: (0.95 + i * 0.28) * Math.min(intensity, 1.2),
          alpha: (0.58 - i * 0.14) * Math.min(intensity, 1.1),
          lineWidth: Math.max(0.9, 1.9 - i * 0.4),
        });
      }

      if (intensity > 0.9) {
        const dropCount = intensity > 1.05 ? 8 : 4;
        for (let i = 0; i < dropCount; i += 1) {
          if (droplets.length >= 28) droplets.shift();
          const spread = (Math.random() - 0.5) * 3.4;
          droplets.push({
            x: localX + (Math.random() - 0.5) * 14,
            y: localY - 2,
            vx: spread,
            vy: -(1.8 + Math.random() * 2.2) * Math.min(intensity, 1.25),
            radius: 1.5 + Math.random() * 2,
            life: 0,
            maxLife: 24 + Math.random() * 14,
          });
        }
      }

      ensureLoopRunning();
    };

    const handleSeaDipEvent = (event) => {
      const detail = event?.detail;
      if (!detail) return;
      const rect = footerEl.getBoundingClientRect();
      const localX = Math.max(16, Math.min(width - 16, detail.x - rect.left));
      const localY = Math.max(24, Math.min(68, detail.y - rect.top));
      spawnDipSplash(localX, localY, detail.burst ? 1.28 : 0.95);
    };

    const handlePointerMove = (event) => {
      if (event.pointerType === 'touch') return;
      const rect = footerEl.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top + 8 &&
        event.clientY <= rect.bottom;

      if (!inside) {
        wasInsideSea = false;
        return;
      }

      const now = performance.now();
      const localX = event.clientX - rect.left;
      const localY = event.clientY - rect.top;
      const onWaveBorder = localY <= 86;

      if (!wasInsideSea) {
        wasInsideSea = true;
        lastBorderRippleAt = now;
        spawnDipSplash(localX, Math.max(26, Math.min(64, localY)), 1.2);
      } else if (now - lastBorderRippleAt > 95) {
        lastBorderRippleAt = now;
        spawnDipSplash(localX, Math.max(22, localY), onWaveBorder ? 0.95 : 0.65);
      }
    };

    function drawFrame() {
      if (document.hidden) {
        rafId = 0;
        return;
      }

      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains('dark');

      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const r = ripples[i];
        r.radius += r.speed;
        const progress = r.radius / r.maxRadius;
        if (progress >= 1) {
          ripples.splice(i, 1);
          continue;
        }
        const fade = (1 - progress) * (1 - progress) * r.alpha;
        ctx.beginPath();
        // Horizontal foreshortened ellipse mimicking ocean-surface dive ripples
        ctx.ellipse(r.x, r.y, r.radius, r.radius * 0.34, 0, 0, Math.PI * 2);
        ctx.strokeStyle = isDark
          ? `rgba(94, 234, 212, ${fade})`
          : `rgba(186, 230, 253, ${Math.min(0.85, fade * 1.15)})`;
        ctx.lineWidth = r.lineWidth * (1 - progress * 0.45);
        ctx.stroke();
      }

      for (let i = droplets.length - 1; i >= 0; i -= 1) {
        const d = droplets[i];
        d.x += d.vx;
        d.y += d.vy;
        d.vy += 0.16;
        d.life += 1;
        const progress = d.life / d.maxLife;
        if (progress >= 1) {
          droplets.splice(i, 1);
          continue;
        }
        const alpha = (1 - progress) * 0.72;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.radius * (1 - progress * 0.3), 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? `rgba(165, 243, 252, ${alpha})`
          : `rgba(224, 242, 254, ${alpha})`;
        ctx.fill();
      }

      if (ripples.length > 0 || droplets.length > 0) {
        rafId = window.requestAnimationFrame(drawFrame);
      } else {
        rafId = 0;
      }
    }

    const handleVisibility = () => {
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!document.hidden && (ripples.length > 0 || droplets.length > 0)) {
        ensureLoopRunning();
      }
    };

    resize();
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    resizeObserver?.observe(footerEl);

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pratigya:sea-dip', handleSeaDipEvent);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pratigya:sea-dip', handleSeaDipEvent);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [footerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 block h-full w-full"
    />
  );
}

/**
 * Animated deep-sea Footer matching the site's ocean palette (`#072e54 -> #031528` in light mode,
 * `#051d36 -> #020b16` in dark mode) with multi-layered moving waves, surface dive ripples,
 * route-highlighted links, and Contact SOES channels.
 */
export default function Footer() {
  const footerRef = useRef(null);
  const { pathname } = useLocation();
  const isAuthRoute = pathname === '/login' || pathname === '/signup';

  return (
    <footer
      ref={footerRef}
      data-sea-footer
      className="relative overflow-hidden bg-transparent px-[5vw] pt-24 pb-[max(2.5rem,env(safe-area-inset-bottom))] text-[#bdd4e8] sm:pt-28 dark:text-[#89b4cf]"
    >
      {/* Animated Moving Sea Waves Header (replaces straight top border) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[84px] overflow-hidden select-none sm:h-[98px]"
      >
        <div className="sea-wave-track-slow absolute inset-y-0 left-0 opacity-90">
          <svg
            viewBox="0 0 2880 110"
            preserveAspectRatio="none"
            className="h-full w-full translate-y-[2px]"
          >
            <path
              d={WAVE_FILL_PATH}
              className="fill-[#38bdf8]/30 dark:fill-[#38bdf8]/16"
            />
          </svg>
        </div>

        <div className="sea-wave-track-mid absolute inset-y-0 left-0">
          <svg
            viewBox="0 0 2880 110"
            preserveAspectRatio="none"
            className="h-full w-full translate-y-[6px]"
          >
            <path
              d={WAVE_FILL_PATH}
              className="fill-[#0e8599]/55 dark:fill-[#0e7490]/42"
            />
          </svg>
        </div>

        <div className="sea-wave-track-front absolute inset-y-0 left-0">
          <svg
            viewBox="0 0 2880 110"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <path
              d={WAVE_FILL_PATH}
              className="fill-[#072e54] dark:fill-[#051d36]"
            />
            <path
              d={WAVE_CREST_PATH}
              fill="none"
              strokeWidth="2.4"
              className="stroke-[#7dd3fc]/60 dark:stroke-[#5eead4]/45"
            />
          </svg>
        </div>
      </div>

      {/* Deep Sea Ocean Body seamlessly continuing below the moving front wave */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[82px] bottom-0 z-0 bg-[radial-gradient(60%_50%_at_22%_18%,rgba(14,133,153,0.22),transparent_70%),radial-gradient(52%_48%_at_80%_28%,rgba(56,189,248,0.14),transparent_72%),linear-gradient(180deg,#072e54_0%,#05213d_48%,#031528_100%)] sm:top-[96px] dark:bg-[radial-gradient(58%_48%_at_78%_16%,rgba(56,189,248,0.16),transparent_68%),radial-gradient(48%_44%_at_18%_45%,rgba(45,212,191,0.12),transparent_72%),linear-gradient(180deg,#051d36_0%,#031426_48%,#020b16_100%)]"
      />

      {/* Interactive Surface Plunge Ripples & Splash Droplets */}
      <FooterSeaRippleCanvas footerRef={footerRef} />

      <div className="relative z-10 mx-auto grid max-w-[1200px] grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1fr]">
        <div>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `inline-block bg-gradient-to-r from-white to-[#5eead4] bg-clip-text text-xl font-extrabold text-transparent transition-opacity ${
                isActive ? 'opacity-100' : 'opacity-90 hover:opacity-100'
              }`
            }
            style={{ fontFamily: 'var(--font-devanagari)' }}
          >
            प्रतिज्ञा 2.0
          </NavLink>
          <p className="mt-3 text-sm leading-relaxed text-[#bdd4e8] dark:text-[#89b4cf]">
            Nepal National Tech-Fest &amp; Exhibition. Organized by the School of Engineering,
            Far Western University, Nepal.
          </p>
          <p className="mt-3 font-mono text-[11px] tracking-[0.12em] text-[#7dd3fc] uppercase dark:text-[#5eead4]/90">
            SOES · FWU · MAGH 16, 2083 B.S. · 10 AM
          </p>
        </div>

        <div>
          <h5 className="mb-3.5 text-base font-bold text-white">Explore</h5>
          <div className="space-y-2 text-sm">
            <NavLink to="/competitions" className={footerNavClass}>
              Competitions &amp; Themes
            </NavLink>
            <NavLink to="/programme" className={footerNavClass}>
              Programme &amp; Schedule
            </NavLink>
            <NavLink to="/register" className={footerNavClass}>
              Team Registration
            </NavLink>
            <NavLink to="/gallery" className={footerNavClass}>
              Season 1 Gallery
            </NavLink>
            <NavLink to="/sponsors" className={footerNavClass}>
              Sponsorship Tiers
            </NavLink>
          </div>
        </div>

        <div>
          <h5 className="mb-3.5 text-base font-bold text-white">Participant Portal</h5>
          <div className="space-y-2 text-sm">
            <NavLink to="/login" className={() => footerNavClass({ isActive: isAuthRoute })}>
              Participant Login / Sign Up
            </NavLink>
            <NavLink to="/profile" className={footerNavClass}>
              My Profile &amp; Status
            </NavLink>
            <NavLink to="/about" className={footerNavClass}>
              School of Engineering &amp; FAQs
            </NavLink>
            <a
              href="https://fwu.edu.np"
              target="_blank"
              rel="noopener noreferrer"
              className="block py-0.5 transition-colors hover:text-[#5eead4]"
            >
              Far Western University
            </a>
          </div>
        </div>

        <div>
          <h5 className="mb-3.5 text-base font-bold text-white">Contact SOES</h5>
          <p className="mb-3 text-sm leading-relaxed text-[#bdd4e8] dark:text-[#89b4cf]">
            Reach the Society of Engineering Students and Far Western University channels directly.
          </p>
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-3">
              <a
                href="https://www.facebook.com/profile.php?id=100083543161885"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SOES Facebook page"
                title="SOES on Facebook"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#1877f2]/55 bg-[#1877f2] shadow-sm transition-transform hover:-translate-y-0.5 hover:brightness-110"
              >
                <FacebookLogo />
              </a>
              <a
                href="mailto:societyofengineeringstudent@gmail.com"
                aria-label="Email SOES"
                title="societyofengineeringstudent@gmail.com"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/60 bg-white shadow-sm transition-transform hover:-translate-y-0.5 hover:brightness-95"
              >
                <GmailLogo />
              </a>
              <a
                href="tel:+9779868534261"
                aria-label="Call SOES"
                title="Call SOES (+977-9868534261)"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#38bdf8]/55 bg-[#0284c7] text-white shadow-sm transition-transform hover:-translate-y-0.5 hover:brightness-110"
              >
                <Phone size={16} />
              </a>
            </div>

            <a
              href="tel:+9779767461623"
              className="block pt-0.5 text-xs transition-colors hover:text-[#5eead4]"
            >
              Contact Developer:{' '}
              <span className="font-semibold text-white">+977 9767461623</span>
            </a>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-10 mb-8 max-w-[1200px] border-t border-[#154166]/65 pt-5 text-xs text-[#9ec2de] sm:mb-10 dark:border-[#123352]/75 dark:text-[#7ca7c4]">
        © 2026 School of Engineering, Far Western University, Nepal. All rights reserved.
      </div>
    </footer>
  );
}
