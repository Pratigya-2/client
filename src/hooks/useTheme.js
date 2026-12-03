import { useCallback, useEffect, useState } from 'react';
import {
  applyThemeToDocument,
  getStoredTheme,
  getSystemTheme,
  resolveEffectiveTheme,
  saveThemePreference,
  THEME_MODES,
} from '../utils/theme.js';

/**
 * React hook managing the user's theme mode ('light' | 'dark' | 'system')
 * and live OS color-scheme synchronization when 'system' is active.
 */
export function useTheme() {
  const [theme, setThemeState] = useState(() => getStoredTheme());
  const [systemTheme, setSystemTheme] = useState(() => getSystemTheme());

  const resolvedTheme = resolveEffectiveTheme(theme, systemTheme);

  const setTheme = useCallback((nextMode) => {
    if (!THEME_MODES.includes(nextMode)) return;
    saveThemePreference(nextMode);
    setThemeState(nextMode);
    applyThemeToDocument(nextMode);
  }, []);

  // Apply initial/updated theme to <html>
  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme, systemTheme]);

  // Listen for OS dark/light preference changes dynamically
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemChange = (event) => {
      const nextSystem = event.matches ? 'dark' : 'light';
      setSystemTheme(nextSystem);
    };

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleSystemChange);
      return () => mediaQuery.removeEventListener('change', handleSystemChange);
    }

    mediaQuery.addListener(handleSystemChange);
    return () => mediaQuery.removeListener(handleSystemChange);
  }, []);

  return {
    theme,
    resolvedTheme,
    systemTheme,
    setTheme,
  };
}
