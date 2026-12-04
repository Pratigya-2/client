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
    <header className="relative overflow-hidden border-b border-[#dce5ef] bg-white/55 pt-28 pb-12 backdrop-blur-xs sm:pt-32 sm:pb-14 dark:border-[#1f3463] dark:bg-[#060f28]/65">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[8%] h-64 w-64 rounded-full bg-[#16877f]/8 blur-3xl dark:bg-[#38e1ff]/12"
      />
      <div className="relative z-10 mx-auto max-w-[1200px] px-[5vw]">
        {/* Breadcrumb & Technical Tag */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-semibold text-[#5d6e83] dark:text-[#93a7cf]">
            <Link
              to="/"
              className="transition-colors hover:text-[#174e91] dark:hover:text-[#38e1ff]"
            >
              Home
            </Link>
            <ChevronRight size={14} className="opacity-60" />
            <span className="text-[#174e91] dark:text-[#38e1ff]">{currentLabel || title}</span>
          </nav>

          {badge && (
            <span className="rounded-full border border-[#dce5ef] bg-[#f4f7fb] px-3 py-1 font-mono text-[11px] font-bold tracking-[0.12em] text-[#174e91] uppercase dark:border-[#243d70] dark:bg-[#0b193d] dark:text-[#38e1ff]">
              {badge}
            </span>
          )}
        </div>

        <span
          aria-hidden="true"
          className="mb-3 block h-[3px] w-12 rounded-full bg-[#16877f] dark:bg-gradient-to-r dark:from-[#3b82ff] dark:to-[#38e1ff]"
        />

        {eyebrow && (
          <span className="mb-2 inline-block text-[11px] font-extrabold tracking-[0.2em] text-[#b58b35] uppercase dark:text-[#e6c57d]">
            {eyebrow}
          </span>
        )}

        <h1 className="font-display text-[clamp(2rem,4.5vw,3.3rem)] leading-[1.1] font-bold text-[#172b46] dark:text-[#eef4ff]">
          {title}
        </h1>

        {description && (
          <p className="mt-3.5 max-w-2xl text-[0.98rem] leading-relaxed text-[#52657a] sm:text-[1.04rem] dark:text-[#93a7cf]">
            {description}
          </p>
        )}
      </div>
    </header>
  );
}
