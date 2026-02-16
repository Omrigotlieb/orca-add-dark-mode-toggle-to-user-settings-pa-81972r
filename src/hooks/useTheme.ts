import { useState, useCallback, useEffect } from 'react';
import type { Theme } from '../types/theme.types';
import {
  getInitialTheme,
  saveThemePreference,
  applyThemeToDocument,
} from '../utils/themeStorage';

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

  const setTheme = useCallback((newTheme: Theme) => {
    setThemeState(newTheme);
    saveThemePreference(newTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: Theme = prev === 'light' ? 'dark' : 'light';
      saveThemePreference(next);
      return next;
    });
  }, []);

  return { theme, toggleTheme, setTheme };
}
