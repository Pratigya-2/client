import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  LogIn,
  LogOut,
  Menu,
  ShieldCheck,
  User,
  UserCheck,
  UserPlus,
  X,
} from 'lucide-react';
import { NAV_LINKS } from '../data/festData.js';
import { useAuth } from '../context/AuthContext.jsx';
import ThemeToggle from './ThemeToggle.jsx';

/**
 * Floating liquid-glass navigation bar supporting multi-page React Router navigation,
 * theme switching, and role-aware User/Admin account access menu.
 */
export default function Navbar({ isScrolled, theme, systemTheme, onChangeTheme }) {
  const navigate = useNavigate();
  const { account, isAuthenticated, isAdmin, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const accountMenuRef = useRef(null);

  // Close mobile drawer on Escape and prevent background scroll on narrow mobile screens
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

  // Close account dropdown on outside pointer click or Escape
  useEffect(() => {
    if (!accountMenuOpen) return undefined;

    const handlePointerDown = (event) => {
      if (accountMenuRef.current && !accountMenuRef.current.contains(event.target)) {
        setAccountMenuOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setAccountMenuOpen(false);
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown, { passive: true });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [accountMenuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const closeAccountMenu = () => setAccountMenuOpen(false);

  const handleLogout = () => {
    logout();
    closeAccountMenu();
    closeMenu();
    navigate('/');
  };

  const firstName =
    account?.fullName?.trim()?.split(/\s+/)[0] ||
    (isAdmin ? 'Admin' : 'Account');

  return (
    <>
      {/* Backdrop overlay when mobile/tablet drawer is open */}
      {menuOpen && (
        <div
          aria-hidden="true"
          onClick={closeMenu}
          className="fixed inset-0 z-30 bg-[#04192e]/35 backdrop-blur-[3px] lg:hidden dark:bg-black/60"
        />
      )}

      <nav
        aria-label="Primary navigation"
        className={`liquid-glass fixed top-[max(0.75rem,env(safe-area-inset-top))] left-1/2 z-40 flex w-[min(1240px,calc(100%-20px))] -translate-x-1/2 items-center justify-between gap-2 rounded-full py-2 pr-2.5 pl-4 transition-all duration-300 sm:w-[min(1240px,calc(100%-28px))] sm:py-2.5 sm:pr-3 sm:pl-5 ${
          isScrolled
            ? 'shadow-[0_14px_38px_rgba(14,116,144,0.16)] dark:shadow-[0_18px_50px_rgba(1,10,22,0.7)]'
            : ''
        }`}
      >
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2"
          onClick={() => {
            closeMenu();
            closeAccountMenu();
          }}
        >
          <span
            className="bg-gradient-to-r from-[#0f5da8] to-[#0e8599] bg-clip-text text-lg font-extrabold text-transparent sm:text-xl dark:from-[#e0f2fe] dark:to-[#5eead4]"
            style={{ fontFamily: 'var(--font-devanagari)' }}
          >
            प्रतिज्ञा 2.0
          </span>
          <span className="hidden rounded-full border border-[#cfe3f0] bg-white/75 px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-[#0f5da8] sm:inline-block dark:border-[#1e4a73] dark:bg-[#082442]/80 dark:text-[#5eead4]">
            FWU
          </span>
        </Link>

        {/* Full Desktop Navigation (lg: 1024px+) */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `rounded-full px-3.5 py-1.5 text-[0.84rem] font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-[#e0f2fe]/85 text-[#0f5da8] shadow-xs dark:bg-[#0c3559]/85 dark:text-[#5eead4]'
                    : 'text-[#395570] hover:bg-white/60 hover:text-[#0f2942] dark:text-[#9ac3df] dark:hover:bg-[#0b3152]/65 dark:hover:text-white'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Right Action Cluster: Theme, Account Icon Menu, Register CTA (desktop), Menu (mobile) */}
        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle
            theme={theme}
            systemTheme={systemTheme}
            onChangeTheme={onChangeTheme}
            variant="dropdown"
          />

          {/* Logged-out: direct Login button | Logged-in: Profile or Admin icon menu */}
          {!isAuthenticated ? (
            <Link
              to="/login"
              className="btn-glass inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full px-4 text-xs font-bold"
            >
              <LogIn size={15} className="shrink-0 text-[#0f5da8] dark:text-[#5eead4]" />
              <span>Login</span>
            </Link>
          ) : (
            <div ref={accountMenuRef} className="relative">
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={accountMenuOpen}
                aria-label={`Menu for ${isAdmin ? 'Committee Admin' : account.fullName}`}
                onClick={() => {
                  setAccountMenuOpen((prev) => !prev);
                  setMenuOpen(false);
                }}
                className="btn-glass inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border-[#0e8599]/40 px-3 text-xs font-bold text-[#0f5da8] dark:border-[#5eead4]/45 dark:text-[#5eead4]"
              >
                {isAdmin ? (
                  <ShieldCheck size={16} className="shrink-0 text-[#0e8599] dark:text-[#5eead4]" />
                ) : (
                  <UserCheck size={16} className="shrink-0 text-[#0e8599] dark:text-[#5eead4]" />
                )}
                <span className="hidden max-w-[90px] truncate sm:inline">
                  {firstName}
                </span>
                <ChevronDown
                  size={13}
                  className={`shrink-0 transition-transform duration-200 ${
                    accountMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {accountMenuOpen && (
                <div
                  role="menu"
                  aria-label="Session menu"
                  className="liquid-glass absolute right-0 z-50 mt-2.5 w-64 overflow-hidden rounded-2xl bg-white/94 p-2 shadow-[0_18px_48px_rgba(15,75,122,0.18)] dark:bg-[#061e36]/95 dark:shadow-[0_22px_58px_rgba(1,10,22,0.78)]"
                >
                  <div className="mb-1.5 rounded-xl bg-[#f0f8fc]/90 px-3 py-2.5 dark:bg-[#0a2c4a]/80">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-bold text-[#0f2942] dark:text-[#ebf8ff]">
                        {isAdmin ? 'Committee Admin' : account.fullName}
                      </p>
                      <span className="shrink-0 rounded-full bg-[#e0f2fe] px-2 py-0.5 text-[10px] font-bold uppercase text-[#0f5da8] dark:bg-[#0e426b] dark:text-[#5eead4]">
                        {isAdmin ? 'Admin' : 'User'}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-[#4b6982] dark:text-[#89b4cf]">
                      {account.email}
                    </p>
                  </div>

                  {isAdmin ? (
                    <Link
                      to="/admin"
                      onClick={closeAccountMenu}
                      className="flex min-h-[42px] items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-semibold text-[#0f2942] transition-colors hover:bg-[#e0f2fe]/70 dark:text-[#dff4ff] dark:hover:bg-[#0c3559]"
                    >
                      <ShieldCheck size={16} className="text-[#0e8599] dark:text-[#5eead4]" />
                      <span>Admin Dashboard</span>
                    </Link>
                  ) : (
                    <>
                      <Link
                        to="/profile"
                        onClick={closeAccountMenu}
                        className="flex min-h-[42px] items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-semibold text-[#0f2942] transition-colors hover:bg-[#e0f2fe]/70 dark:text-[#dff4ff] dark:hover:bg-[#0c3559]"
                      >
                        <User size={16} className="text-[#0e8599] dark:text-[#5eead4]" />
                        <span>My Profile &amp; Registrations</span>
                      </Link>
                      <Link
                        to="/register"
                        onClick={closeAccountMenu}
                        className="flex min-h-[42px] items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-semibold text-[#0f2942] transition-colors hover:bg-[#e0f2fe]/70 dark:text-[#dff4ff] dark:hover:bg-[#0c3559]"
                      >
                        <UserPlus size={16} className="text-[#0f5da8] dark:text-[#38bdf8]" />
                        <span>Register a Team</span>
                      </Link>
                    </>
                  )}

                  <div className="my-1 border-t border-[#d8eaf6] dark:border-[#1c4b75]" />
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex min-h-[42px] w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-semibold text-[#b94a3b] transition-colors hover:bg-[#fdf2f0] dark:text-[#ff9c90] dark:hover:bg-[#311215]/70"
                  >
                    <LogOut size={16} />
                    <span>Log out</span>
                  </button>
                </div>
              )}
            </div>
          )}

          <Link
            to="/register"
            className="btn-primary hidden h-10 shrink-0 items-center justify-center rounded-full px-4 text-[0.83rem] font-bold whitespace-nowrap text-white lg:inline-flex"
          >
            Register now
          </Link>

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => {
              setMenuOpen((prev) => !prev);
              setAccountMenuOpen(false);
            }}
            className="btn-glass grid h-10 w-10 cursor-pointer place-items-center rounded-full lg:hidden"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Scrollable Mobile & Tablet Dropdown Drawer */}
        {menuOpen && (
          <div className="liquid-glass absolute top-[calc(100%+10px)] right-0 flex max-h-[calc(100svh-90px)] w-full flex-col gap-4 overflow-y-auto rounded-3xl bg-white/95 p-4 shadow-[0_18px_48px_rgba(15,75,122,0.2)] sm:w-[min(440px,calc(100vw-28px))] sm:p-5 lg:hidden dark:bg-[#061e36]/96 dark:shadow-[0_22px_60px_rgba(1,10,22,0.82)]">
            <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `flex min-h-[44px] items-center rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#e0f2fe] text-[#0f5da8] dark:bg-[#0c3559] dark:text-[#5eead4]'
                        : 'text-[#29445f] hover:bg-white/70 dark:text-[#d5e3ff] dark:hover:bg-[#0a2c4a]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>

            <div className="border-t border-[#d8eaf6] pt-3.5 dark:border-[#1c4b75]">
              <p className="mb-2 px-1 text-[11px] font-extrabold tracking-[0.14em] text-[#4b6982] uppercase dark:text-[#89b4cf]">
                Account
              </p>
              {isAuthenticated ? (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    to={isAdmin ? '/admin' : '/profile'}
                    onClick={closeMenu}
                    className="btn-glass flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-bold"
                  >
                    {isAdmin ? <ShieldCheck size={15} /> : <User size={15} />}
                    {isAdmin ? 'Admin Dashboard' : 'My Profile'}
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="btn-glass flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-bold text-[#b94a3b] dark:text-[#ff9c90]"
                  >
                    <LogOut size={15} />
                    Log out
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className="btn-glass flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-bold"
                  >
                    <LogIn size={15} />
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    onClick={closeMenu}
                    className="btn-glass flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-bold"
                  >
                    <UserPlus size={15} />
                    Create Account
                  </Link>
                </div>
              )}
            </div>

            <div className="border-t border-[#d8eaf6] pt-3.5 dark:border-[#1c4b75]">
              <p className="mb-2 px-1 text-[11px] font-extrabold tracking-[0.14em] text-[#4b6982] uppercase dark:text-[#89b4cf]">
                Appearance
              </p>
              <ThemeToggle
                theme={theme}
                systemTheme={systemTheme}
                onChangeTheme={onChangeTheme}
                variant="segmented"
              />
            </div>

            <Link
              to="/register"
              onClick={closeMenu}
              className="btn-primary inline-flex min-h-[46px] items-center justify-center rounded-full px-5 py-3 text-sm font-bold text-white"
            >
              Register now
            </Link>
          </div>
        )}
      </nav>
    </>
  );
}
