import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/festData.js';

/**
 * Floating pill navigation bar with responsive mobile drawer menu.
 * Deepens its backdrop shadow when the user scrolls down (`isScrolled`).
 */
export default function Navbar({ isScrolled }) {
  const [menuOpen, setMenuOpen] = useState(false);

  // Close mobile menu when pressing Escape
  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav
      aria-label="Primary navigation"
      className={`fixed top-3.5 left-1/2 z-40 flex w-[min(1160px,calc(100%-24px))] -translate-x-1/2 items-center justify-between rounded-full border border-[#dbe4ed] py-2.5 pr-3 pl-5 backdrop-blur-md transition-all duration-300 ${
        isScrolled
          ? 'bg-white/98 shadow-[0_8px_26px_rgba(24,49,78,0.12)]'
          : 'bg-white/95 shadow-[0_6px_24px_rgba(24,49,78,0.08)]'
      }`}
    >
      <a
        href="#top"
        className="shrink-0 bg-gradient-to-r from-[#173e70] to-[#16877f] bg-clip-text text-xl font-extrabold text-transparent"
        style={{ fontFamily: 'var(--font-devanagari)' }}
        onClick={closeMenu}
      >
        प्रतिज्ञा 2.0
      </a>

      {/* Desktop Navigation Links */}
      <div className="hidden items-center gap-3 lg:flex xl:gap-4">
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="whitespace-nowrap text-[0.82rem] font-medium text-[#53677f] transition-colors hover:text-[#172b46] xl:text-[0.86rem]"
          >
            {link.label}
          </a>
        ))}
        <a
          href="#register"
          className="btn-primary ml-1 inline-flex shrink-0 items-center justify-center rounded-full px-4 py-2 text-[0.82rem] font-bold whitespace-nowrap text-white"
        >
          Registration details
        </a>
      </div>

      {/* Mobile Hamburger Toggle */}
      <button
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((prev) => !prev)}
        className="grid h-10 w-10 place-items-center rounded-full border border-[#d7e2eb] bg-[#f4f7fb] text-[#234762] transition-colors hover:border-[#16877f] lg:hidden"
      >
        {menuOpen ? <X size={18} /> : <Menu size={18} />}
      </button>

      {/* Mobile Dropdown Drawer */}
      {menuOpen && (
        <div className="absolute top-[calc(100%+10px)] right-0 flex w-[min(340px,calc(100vw-24px))] flex-col gap-1.5 rounded-2xl border border-[#dce5ef] bg-white p-5 shadow-[0_16px_40px_rgba(24,49,78,0.15)] lg:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="rounded-lg px-3 py-2 text-sm font-semibold text-[#29445f] transition-colors hover:bg-[#f4f7fb]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#register"
            onClick={closeMenu}
            className="btn-primary mt-2 inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-bold text-white"
          >
            Registration details
          </a>
        </div>
      )}
    </nav>
  );
}
