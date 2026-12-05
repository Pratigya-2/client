import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Footer from './components/Footer.jsx';
import Navbar from './components/Navbar.jsx';
import Toast from './components/Toast.jsx';
import WaterSurfaceCanvas from './components/WaterSurfaceCanvas.jsx';
import { useScrollReveal } from './hooks/useScrollReveal.js';
import { useTheme } from './hooks/useTheme.js';
import { useToast } from './hooks/useToast.js';
import HomePage from './pages/HomePage.jsx';

// Route-level code splitting keeps initial Home load lean for slow Wi-Fi & low-end devices
const CompetitionsPage = lazy(() => import('./pages/CompetitionsPage.jsx'));
const ProgrammePage = lazy(() => import('./pages/ProgrammePage.jsx'));
const RegisterPage = lazy(() => import('./pages/RegisterPage.jsx'));
const GalleryPage = lazy(() => import('./pages/GalleryPage.jsx'));
const SponsorsPage = lazy(() => import('./pages/SponsorsPage.jsx'));
const AboutPage = lazy(() => import('./pages/AboutPage.jsx'));
const AuthPage = lazy(() => import('./pages/AuthPage.jsx'));
const ForgotPasswordPage = lazy(() => import('./pages/ForgotPasswordPage.jsx'));
const ProfilePage = lazy(() => import('./pages/ProfilePage.jsx'));
const AdminPage = lazy(() => import('./pages/AdminPage.jsx'));
const RegistrationModal = lazy(() => import('./components/RegistrationModal.jsx'));

function RouteLoader() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-[1200px] items-center justify-center px-[5vw] py-24">
      <div className="liquid-glass inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-xs font-bold tracking-wider text-[#0f5da8] uppercase dark:text-[#5eead4]">
        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#0e8599] dark:bg-[#5eead4]" />
        Loading view…
      </div>
    </div>
  );
}

/**
 * Root multi-page application shell managing lazy-loaded routes, global theme preference
 * ('light' | 'dark' | 'system'), modal quick-registration state, zero-re-render scroll
 * progress indicators, and toast notification banners.
 */
export default function App() {
  const location = useLocation();
  const { progressBarRef, isScrolled } = useScrollReveal(`${location.pathname}${location.search}`);
  const { theme, systemTheme, setTheme } = useTheme();
  const { toast, showToast, hideToast } = useToast(4500);

  const [modalState, setModalState] = useState({
    isOpen: false,
    competition: 'exhibition',
  });

  // Scroll to hash anchor or top of page on route navigation
  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname, location.hash]);

  const handleOpenRegistration = useCallback((competition = 'exhibition') => {
    setModalState({ isOpen: true, competition });
  }, []);

  const handleCloseRegistration = useCallback(() => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const handleCompetitionChange = useCallback((competition) => {
    setModalState((prev) => ({ ...prev, competition }));
  }, []);

  const handleSuccessToast = useCallback(
    (message) => showToast(message, 'success'),
    [showToast]
  );

  const handleErrorToast = useCallback(
    (message) => showToast(message, 'error'),
    [showToast]
  );

  return (
    <div className="relative flex min-h-screen flex-col">
      {/* Liquid glacial / deep pelagic ambient background & auto-pausing swimming fish wake */}
      <div aria-hidden="true" className="page-backdrop" />
      <div aria-hidden="true" className="page-grid-overlay" />
      <WaterSurfaceCanvas />

      {/* GPU-composited top scroll-progress bar */}
      <div
        ref={progressBarRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-50 h-0.5 w-full origin-left bg-gradient-to-r from-[#0f5da8] to-[#0e8599] will-change-transform dark:from-[#38bdf8] dark:to-[#5eead4]"
        style={{ transform: 'scaleX(0)' }}
      />

      <Navbar
        isScrolled={isScrolled}
        theme={theme}
        systemTheme={systemTheme}
        onChangeTheme={setTheme}
      />

      <main className="flex-1">
        <Suspense fallback={<RouteLoader />}>
          <Routes>
            <Route
              path="/"
              element={<HomePage onOpenRegistration={handleOpenRegistration} />}
            />
            <Route
              path="/competitions"
              element={<CompetitionsPage onOpenRegistration={handleOpenRegistration} />}
            />
            <Route path="/programme" element={<ProgrammePage />} />
            <Route
              path="/register"
              element={
                <RegisterPage
                  onSuccess={handleSuccessToast}
                  onError={handleErrorToast}
                />
              }
            />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/sponsors" element={<SponsorsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route
              path="/login"
              element={
                <AuthPage
                  pageType="login"
                  onSuccess={handleSuccessToast}
                  onError={handleErrorToast}
                />
              }
            />
            <Route
              path="/signup"
              element={
                <AuthPage
                  pageType="signup"
                  onSuccess={handleSuccessToast}
                  onError={handleErrorToast}
                />
              }
            />
            <Route
              path="/forgot-password"
              element={
                <ForgotPasswordPage
                  onSuccess={handleSuccessToast}
                  onError={handleErrorToast}
                />
              }
            />
            <Route
              path="/auth"
              element={
                <AuthPage
                  onSuccess={handleSuccessToast}
                  onError={handleErrorToast}
                />
              }
            />
            <Route
              path="/profile"
              element={
                <ProfilePage
                  onSuccess={handleSuccessToast}
                  onError={handleErrorToast}
                />
              }
            />
            <Route
              path="/admin"
              element={
                <AdminPage
                  onSuccess={handleSuccessToast}
                  onError={handleErrorToast}
                />
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />

      {modalState.isOpen && (
        <Suspense fallback={null}>
          <RegistrationModal
            isOpen={modalState.isOpen}
            competition={modalState.competition}
            onCompetitionChange={handleCompetitionChange}
            onClose={handleCloseRegistration}
            onSuccess={handleSuccessToast}
            onError={handleErrorToast}
          />
        </Suspense>
      )}

      <Toast toast={toast} onDismiss={hideToast} />
    </div>
  );
}
