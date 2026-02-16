import { useTheme } from '../hooks/useTheme';
import { DarkModeToggle } from './DarkModeToggle';

export function UserSettingsPage() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="user-settings-page">
      <h1>Settings</h1>
      <section aria-labelledby="appearance-heading">
        <h2 id="appearance-heading">Appearance</h2>
        <DarkModeToggle theme={theme} onToggle={toggleTheme} />
      </section>
    </div>
  );
}
