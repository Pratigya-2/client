/**
 * Theme management helpers supporting 'light', 'dark', and 'system' modes.
 * Persists user preference in localStorage and resolves OS color scheme safely.
 */

export const THEME_STORAGE_KEY = 'pratigya-theme';
export const THEME_MODES = ['light', 'dark', 'system'];

/**
 * Reads the persisted theme preference from localStorage, defaulting to 'system'.
 * Safe to execute in non-browser environments (e.g. Node unit tests).
 */
export function getStoredTheme() {
  if (typeof window === 'undefined') return 'system';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return THEME_MODES.includes(saved) ? saved : 'system';
  } catch {
    return 'system';
  }
}

/**
 * Persists the selected theme mode in localStorage.
 */
export function saveThemePreference(mode) {
  if (typeof window === 'undefined' || !THEME_MODES.includes(mode)) return;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, mode);
  } catch {
    // Ignore storage failures in private/restricted browsing contexts
  }
}

/**
 * Returns the current OS color scheme ('dark' or 'light').
 */
export function getSystemTheme() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return 'light';
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/**
 * Resolves a theme preference ('light' | 'dark' | 'system') to an active appearance ('light' | 'dark').
 */
export function resolveEffectiveTheme(mode, systemPreference = getSystemTheme()) {
  if (mode === 'light' || mode === 'dark') return mode;
  return systemPreference === 'dark' ? 'dark' : 'light';
}

/**
 * Applies the resolved theme class (`dark`) and `color-scheme` CSS property to `<html>`.
 */
export function applyThemeToDocument(mode) {
  const resolved = resolveEffectiveTheme(mode);
  if (typeof document !== 'undefined') {
    const root = document.documentElement;
    root.classList.toggle('dark', resolved === 'dark');
    root.dataset.theme = resolved;
    root.dataset.themeMode = mode;
    root.style.colorScheme = resolved;
  }
  return resolved;
}
