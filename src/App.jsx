import { useCallback, useState } from 'react';
import RegistrationModal from './components/RegistrationModal.jsx';
import Toast from './components/Toast.jsx';
import { useScrollReveal } from './hooks/useScrollReveal.js';
import { useTheme } from './hooks/useTheme.js';
import { useToast } from './hooks/useToast.js';
import HomePage from './pages/HomePage.jsx';

/**
 * Root application shell managing global theme preference ('light' | 'dark' | 'system'),
 * modal registration state, scroll-reveal observers, and toast notification banners.
 */
export default function App() {
  const { scrollProgress, isScrolled } = useScrollReveal();
  const { theme, systemTheme, setTheme } = useTheme();
  const { toast, showToast, hideToast } = useToast(4500);

  const [modalState, setModalState] = useState({
    isOpen: false,
    competition: 'exhibition',
  });

  const handleOpenRegistration = useCallback((competition = 'exhibition') => {
    setModalState({ isOpen: true, competition });
  }, []);

  const handleCloseRegistration = useCallback(() => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const handleCompetitionChange = useCallback((competition) => {
    setModalState((prev) => ({ ...prev, competition }));
  }, []);

  return (
    <div className="relative min-h-screen">
      {/* Subtle fixed ambient background & dark-mode engineering grid */}
      <div aria-hidden="true" className="page-backdrop" />
      <div aria-hidden="true" className="page-grid-overlay" />

      <HomePage
        isScrolled={isScrolled}
        scrollProgress={scrollProgress}
        onOpenRegistration={handleOpenRegistration}
        theme={theme}
        systemTheme={systemTheme}
        onChangeTheme={setTheme}
      />

      <RegistrationModal
        isOpen={modalState.isOpen}
        competition={modalState.competition}
        onCompetitionChange={handleCompetitionChange}
        onClose={handleCloseRegistration}
        onSuccess={(message) => showToast(message, 'success')}
        onError={(message) => showToast(message, 'error')}
      />

      <Toast toast={toast} onDismiss={hideToast} />
    </div>
  );
}
