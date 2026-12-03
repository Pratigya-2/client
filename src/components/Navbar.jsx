import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/festData.js';
import ThemeToggle from './ThemeToggle.jsx';

/**
 * Floating pill navigation bar supporting both PC desktop navigation
 * and a touch-friendly mobile/tablet drawer with Light/Dark/System theme controls.
 */
export default function Navbar({ isScrolled, theme, systemTheme, onChangeTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  // Close drawer on Escape and prevent background scroll on narrow mobile screens
  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    const isNarrowViewport = window.innerWidth < 640;
    const prevOverflow = document.body.style.overflow;
    if (isNarrowViewport) {
      document.body.style.overflow = 'hidden';
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      if (isNarrowViewport) {
        document.body.style.overflow = prevOverflow;
      }
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {/* Backdrop overlay when mobile/tablet drawer is open */}
      {menuOpen && (
        <div
          aria-hidden="true"
          onClick={closeMenu}
          className="fixed inset-0 z-30 bg-[#0f233a]/30 backdrop-blur-[2px] xl:hidden dark:bg-black/55"
        />
      )}

      <nav
        aria-label="Primary navigation"
        className={`fixed top-[max(0.75rem,env(safe-area-inset-top))] left-1/2 z-40 flex w-[min(1240px,calc(100%-20px))] -translate-x-1/2 items-center justify-between gap-2 rounded-full border py-2 pr-2.5 pl-4 backdrop-blur-xl transition-all duration-300 sm:w-[min(1240px,calc(100%-28px))] sm:py-2.5 sm:pr-3 sm:pl-5 ${
          isScrolled
            ? 'border-[#dbe4ed] bg-white/98 shadow-[0_8px_26px_rgba(24,49,78,0.12)] dark:border-[#243d70] dark:bg-[#060e26]/90 dark:shadow-[0_14px_44px_rgba(0,0,0,0.55)]'
            : 'border-[#dbe4ed] bg-white/95 shadow-[0_6px_24px_rgba(24,49,78,0.08)] dark:border-[#243d70]/80 dark:bg-[#060e26]/70 dark:shadow-[0_10px_34px_rgba(0,0,0,0.35)]'
        }`}
      >
        <a
          href="#top"
          className="shrink-0 bg-gradient-to-r from-[#173e70] to-[#16877f] bg-clip-text text-lg font-extrabold text-transparent sm:text-xl dark:from-white dark:to-[#38e1ff]"
          style={{ fontFamily: 'var(--font-devanagari)' }}
          onClick={closeMenu}
        >
          प्रतिज्ञा 2.0
        </a>

        {/* Full Desktop Navigation (xl: 1280px+) */}
        <div className="hidden items-center gap-3 xl:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-[0.83rem] font-medium text-[#53677f] transition-colors hover:text-[#172b46] dark:text-[#93a7cf] dark:hover:text-white"
            >
              {link.label}
            </a>
          ))}

          <div className="ml-1 flex items-center gap-2">
            <ThemeToggle
              theme={theme}
              systemTheme={systemTheme}
              onChangeTheme={onChangeTheme}
              variant="dropdown"
            />
            <a
              href="#register"
              className="btn-primary inline-flex shrink-0 items-center justify-center rounded-full px-4 py-2 text-[0.83rem] font-bold whitespace-nowrap text-white"
            >
              Registration details
            </a>
          </div>
        </div>

        {/* Mobile & Tablet Action Cluster (< 1280px) */}
        <div className="flex items-center gap-2 xl:hidden">
          <ThemeToggle
            theme={theme}
            systemTheme={systemTheme}
            onChangeTheme={onChangeTheme}
            variant="dropdown"
          />
          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-[#d7e2eb] bg-[#f4f7fb] text-[#234762] transition-colors hover:border-[#16877f] dark:border-[#264278] dark:bg-[#0b193d] dark:text-[#eef4ff] dark:hover:border-[#38e1ff]"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Scrollable Mobile & Tablet Dropdown Drawer */}
        {menuOpen && (
          <div className="absolute top-[calc(100%+10px)] right-0 flex max-h-[calc(100svh-90px)] w-full flex-col gap-4 overflow-y-auto rounded-3xl border border-[#dce5ef] bg-white p-4 shadow-[0_18px_48px_rgba(24,49,78,0.18)] sm:w-[min(440px,calc(100vw-28px))] sm:p-5 xl:hidden dark:border-[#28457d] dark:bg-[#06112e] dark:shadow-[0_22px_60px_rgba(0,0,0,0.72)]">
            <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="flex min-h-[44px] items-center rounded-xl px-3.5 py-2 text-sm font-semibold text-[#29445f] transition-colors hover:bg-[#f4f7fb] dark:text-[#d5e3ff] dark:hover:bg-[#0e204a]"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="border-t border-[#e5ecf3] pt-3.5 dark:border-[#1f3463]">
              <p className="mb-2 px-1 text-[11px] font-extrabold tracking-[0.14em] text-[#5d6e83] uppercase dark:text-[#93a7cf]">
                Appearance
              </p>
              <ThemeToggle
                theme={theme}
                systemTheme={systemTheme}
                onChangeTheme={onChangeTheme}
                variant="segmented"
              />
            </div>

            <a
              href="#register"
              onClick={closeMenu}
              className="btn-primary inline-flex min-h-[46px] items-center justify-center rounded-full px-5 py-3 text-sm font-bold text-white"
            >
              Registration details
            </a>
          </div>
        )}
      </nav>
    </>
  );
}
