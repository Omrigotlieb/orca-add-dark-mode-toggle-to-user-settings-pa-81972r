import type { Theme } from '../types/theme.types';

const THEME_STORAGE_KEY = 'theme-preference';
const DARK_MODE_CLASS = 'dark-mode';

const isValidTheme = (value: unknown): value is Theme =>
  value === 'light' || value === 'dark';

export function saveThemePreference(theme: Theme): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // localStorage may be unavailable (private browsing, quota exceeded)
  }
}

export function loadThemePreference(): Theme | null {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    return isValidTheme(stored) ? stored : null;
  } catch {
    return null;
  }
}

export function clearThemePreference(): void {
  try {
    localStorage.removeItem(THEME_STORAGE_KEY);
  } catch {
    // localStorage may be unavailable
  }
}

export function getSystemThemePreference(): Theme {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return 'light';
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

export function getInitialTheme(): Theme {
  const stored = loadThemePreference();
  if (stored) {
    return stored;
  }
  return getSystemThemePreference();
}

export function applyThemeToDocument(theme: Theme): void {
  if (typeof document === 'undefined') {
    return;
  }
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add(DARK_MODE_CLASS);
  } else {
    root.classList.remove(DARK_MODE_CLASS);
  }
}
