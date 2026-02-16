import { render, screen, fireEvent } from '@testing-library/react';
import { UserSettingsPage } from '../components/UserSettingsPage';

describe('UserSettingsPage', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('dark-mode');
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: jest.fn().mockReturnValue({ matches: false }),
    });
  });

  it('renders the Settings heading', () => {
    render(<UserSettingsPage />);
    expect(screen.getByRole('heading', { name: 'Settings', level: 1 })).toBeInTheDocument();
  });

  it('renders the Appearance section heading', () => {
    render(<UserSettingsPage />);
    expect(screen.getByRole('heading', { name: 'Appearance', level: 2 })).toBeInTheDocument();
  });

  it('renders the dark mode toggle', () => {
    render(<UserSettingsPage />);
    expect(screen.getByRole('switch')).toBeInTheDocument();
  });

  it('toggles dark mode when switch is clicked', () => {
    render(<UserSettingsPage />);
    const toggle = screen.getByRole('switch');
    expect(toggle).toHaveAttribute('aria-checked', 'false');
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-checked', 'true');
    expect(document.documentElement.classList.contains('dark-mode')).toBe(true);
  });

  it('persists preference to localStorage on toggle', () => {
    render(<UserSettingsPage />);
    fireEvent.click(screen.getByRole('switch'));
    expect(localStorage.getItem('theme-preference')).toBe('dark');
  });

  it('has an accessible Appearance section', () => {
    render(<UserSettingsPage />);
    const section = screen.getByRole('region', { name: 'Appearance' });
    expect(section).toBeInTheDocument();
  });
});
