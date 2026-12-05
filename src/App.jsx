import { useCallback, useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Footer from './components/Footer.jsx';
import Navbar from './components/Navbar.jsx';
import RegistrationModal from './components/RegistrationModal.jsx';
import Toast from './components/Toast.jsx';
import { useScrollReveal } from './hooks/useScrollReveal.js';
import { useTheme } from './hooks/useTheme.js';
import { useToast } from './hooks/useToast.js';
import AboutPage from './pages/AboutPage.jsx';
import AdminPage from './pages/AdminPage.jsx';
import AuthPage from './pages/AuthPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import WaterSurfaceCanvas from './components/WaterSurfaceCanvas.jsx';
import CompetitionsPage from './pages/CompetitionsPage.jsx';
import GalleryPage from './pages/GalleryPage.jsx';
import HomePage from './pages/HomePage.jsx';
import ProgrammePage from './pages/ProgrammePage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import SponsorsPage from './pages/SponsorsPage.jsx';

/**
 * Root multi-page application shell managing routing, global theme preference
 * ('light' | 'dark' | 'system'), modal quick-registration state, scroll-reveal
 * observers across page transitions, and toast notification banners.
 */
export default function App() {
  const location = useLocation();
  const { scrollProgress, isScrolled } = useScrollReveal(`${location.pathname}${location.search}`);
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
      {/* Liquid glacial / deep pelagic ambient background & interactive water ripples */}
      <div aria-hidden="true" className="page-backdrop" />
      <div aria-hidden="true" className="page-grid-overlay" />
      <WaterSurfaceCanvas />

      {/* Fixed top scroll-progress bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 z-50 h-0.5 w-full origin-left bg-gradient-to-r from-[#174e91] to-[#16877f] dark:from-[#3b82ff] dark:to-[#38e1ff]"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <Navbar
        isScrolled={isScrolled}
        theme={theme}
        systemTheme={systemTheme}
        onChangeTheme={setTheme}
      />

      <main className="flex-1">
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
      </main>

      <Footer />

      <RegistrationModal
        isOpen={modalState.isOpen}
        competition={modalState.competition}
        onCompetitionChange={handleCompetitionChange}
        onClose={handleCloseRegistration}
        onSuccess={handleSuccessToast}
        onError={handleErrorToast}
      />

      <Toast toast={toast} onDismiss={hideToast} />
    </div>
  );
}
