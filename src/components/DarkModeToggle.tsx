import type { Theme } from '../types/theme.types';

interface DarkModeToggleProps {
  theme: Theme;
  onToggle: () => void;
}

export function DarkModeToggle({ theme, onToggle }: DarkModeToggleProps) {
  const isDark = theme === 'dark';

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onToggle();
    }
  };

  return (
    <div className="dark-mode-toggle">
      <label htmlFor="dark-mode-switch" className="dark-mode-toggle__label">
        Dark Mode
      </label>
      <button
        id="dark-mode-switch"
        role="switch"
        type="button"
        aria-checked={isDark}
        aria-label="Toggle dark mode"
        className={`dark-mode-toggle__switch ${isDark ? 'dark-mode-toggle__switch--active' : ''}`}
        onClick={onToggle}
        onKeyDown={handleKeyDown}
      >
        <span className="dark-mode-toggle__thumb" />
      </button>
    </div>
  );
}
