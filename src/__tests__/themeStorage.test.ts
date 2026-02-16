import {
  saveThemePreference,
  loadThemePreference,
  clearThemePreference,
  getSystemThemePreference,
  getInitialTheme,
  applyThemeToDocument,
} from '../utils/themeStorage';

describe('themeStorage', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('dark-mode');
  });

  describe('saveThemePreference', () => {
    it('saves "dark" to localStorage', () => {
      saveThemePreference('dark');
      expect(localStorage.getItem('theme-preference')).toBe('dark');
    });

    it('saves "light" to localStorage', () => {
      saveThemePreference('light');
      expect(localStorage.getItem('theme-preference')).toBe('light');
    });

    it('handles localStorage errors gracefully', () => {
      const spy = jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
        throw new Error('QuotaExceededError');
      });
      expect(() => saveThemePreference('dark')).not.toThrow();
      spy.mockRestore();
    });
  });

  describe('loadThemePreference', () => {
    it('returns "dark" when stored', () => {
      localStorage.setItem('theme-preference', 'dark');
      expect(loadThemePreference()).toBe('dark');
    });

    it('returns "light" when stored', () => {
      localStorage.setItem('theme-preference', 'light');
      expect(loadThemePreference()).toBe('light');
    });

    it('returns null when nothing stored', () => {
      expect(loadThemePreference()).toBeNull();
    });

    it('returns null for invalid stored value', () => {
      localStorage.setItem('theme-preference', 'invalid');
      expect(loadThemePreference()).toBeNull();
    });

    it('handles localStorage errors gracefully', () => {
      const spy = jest.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
        throw new Error('SecurityError');
      });
      expect(loadThemePreference()).toBeNull();
      spy.mockRestore();
    });
  });

  describe('clearThemePreference', () => {
    it('removes the theme key from localStorage', () => {
      localStorage.setItem('theme-preference', 'dark');
      clearThemePreference();
      expect(localStorage.getItem('theme-preference')).toBeNull();
    });

    it('handles localStorage errors gracefully', () => {
      const spy = jest.spyOn(Storage.prototype, 'removeItem').mockImplementation(() => {
        throw new Error('SecurityError');
      });
      expect(() => clearThemePreference()).not.toThrow();
      spy.mockRestore();
    });
  });

  describe('getSystemThemePreference', () => {
    it('returns "dark" when system prefers dark', () => {
      Object.defineProperty(window, 'matchMedia', {
        writable: true,
        value: jest.fn().mockReturnValue({ matches: true }),
      });
      expect(getSystemThemePreference()).toBe('dark');
    });

    it('returns "light" when system prefers light', () => {
      Object.defineProperty(window, 'matchMedia', {
        writable: true,
        value: jest.fn().mockReturnValue({ matches: false }),
      });
      expect(getSystemThemePreference()).toBe('light');
    });
  });

  describe('getInitialTheme', () => {
    it('returns stored preference over system preference', () => {
      localStorage.setItem('theme-preference', 'dark');
      Object.defineProperty(window, 'matchMedia', {
        writable: true,
        value: jest.fn().mockReturnValue({ matches: false }),
      });
      expect(getInitialTheme()).toBe('dark');
    });

    it('falls back to system preference when nothing stored', () => {
      Object.defineProperty(window, 'matchMedia', {
        writable: true,
        value: jest.fn().mockReturnValue({ matches: true }),
      });
      expect(getInitialTheme()).toBe('dark');
    });
  });

  describe('applyThemeToDocument', () => {
    it('adds dark-mode class for dark theme', () => {
      applyThemeToDocument('dark');
      expect(document.documentElement.classList.contains('dark-mode')).toBe(true);
    });

    it('removes dark-mode class for light theme', () => {
      document.documentElement.classList.add('dark-mode');
      applyThemeToDocument('light');
      expect(document.documentElement.classList.contains('dark-mode')).toBe(false);
    });
  });
});
