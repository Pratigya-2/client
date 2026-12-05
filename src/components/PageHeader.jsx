import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

/**
 * Formal technical page header used across inner pages (/competitions, /programme,
 * /register, /gallery, /sponsors, /about) with breadcrumb navigation and subtle HUD tag.
 */
export default function PageHeader({
  eyebrow,
  title,
  description,
  badge,
  currentLabel,
}) {
  return (
    <header className="relative overflow-hidden border-b border-[#cfe3f0]/75 bg-white/45 pt-28 pb-12 backdrop-blur-md sm:pt-32 sm:pb-14 dark:border-[#1c4b75]/75 dark:bg-[#04192e]/65">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[8%] h-64 w-64 rounded-full bg-[#38bdf8]/18 blur-3xl dark:bg-[#5eead4]/16"
      />
      <div className="relative z-10 mx-auto max-w-[1200px] px-[5vw]">
        {/* Breadcrumb & Section Badge */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-semibold text-[#4b6982] dark:text-[#89b4cf]">
            <Link
              to="/"
              className="transition-colors hover:text-[#0f5da8] dark:hover:text-[#5eead4]"
            >
              Home
            </Link>
            <ChevronRight size={14} className="opacity-60" />
            <span className="text-[#0f5da8] dark:text-[#5eead4]">{currentLabel || title}</span>
          </nav>

          {badge && (
            <span className="liquid-glass rounded-full px-3.5 py-1 font-mono text-[11px] font-bold tracking-[0.12em] text-[#0f5da8] uppercase dark:text-[#5eead4]">
              {badge}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="mb-3 block h-[3px] w-12 rounded-full bg-gradient-to-r from-[#0f5da8] to-[#0e8599] dark:from-[#38bdf8] dark:to-[#5eead4]"
        />

        {eyebrow && (
          <span className="mb-2 inline-block text-[11px] font-extrabold tracking-[0.2em] text-[#0e8599] uppercase dark:text-[#5eead4]">
            {eyebrow}
          </span>
        )}

        <h1 className="font-display text-[clamp(2rem,4.5vw,3.3rem)] leading-[1.1] font-bold text-[#0f2942] dark:text-[#ebf8ff]">
          {title}
        </h1>

        {description && (
          <p className="mt-3.5 max-w-2xl text-[0.98rem] leading-relaxed text-[#4b6982] sm:text-[1.04rem] dark:text-[#89b4cf]">
            {description}
          </p>
        )}
      </div>
    </header>
  );
}
