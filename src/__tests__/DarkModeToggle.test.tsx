import { render, screen, fireEvent } from '@testing-library/react';
import { DarkModeToggle } from '../components/DarkModeToggle';

describe('DarkModeToggle', () => {
  it('renders with label "Dark Mode"', () => {
    render(<DarkModeToggle theme="light" onToggle={jest.fn()} />);
    expect(screen.getByText('Dark Mode')).toBeInTheDocument();
  });

  it('renders a switch with role="switch"', () => {
    render(<DarkModeToggle theme="light" onToggle={jest.fn()} />);
    expect(screen.getByRole('switch')).toBeInTheDocument();
  });

  it('sets aria-checked to false for light theme', () => {
    render(<DarkModeToggle theme="light" onToggle={jest.fn()} />);
    expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'false');
  });

  it('sets aria-checked to true for dark theme', () => {
    render(<DarkModeToggle theme="dark" onToggle={jest.fn()} />);
    expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'true');
  });

  it('calls onToggle when clicked', () => {
    const onToggle = jest.fn();
    render(<DarkModeToggle theme="light" onToggle={onToggle} />);
    fireEvent.click(screen.getByRole('switch'));
    expect(onToggle).toHaveBeenCalledTimes(1);
  });

  it('calls onToggle on Enter key', () => {
    const onToggle = jest.fn();
    render(<DarkModeToggle theme="light" onToggle={onToggle} />);
    fireEvent.keyDown(screen.getByRole('switch'), { key: 'Enter' });
    expect(onToggle).toHaveBeenCalledTimes(1);
  });

  it('calls onToggle on Space key', () => {
    const onToggle = jest.fn();
    render(<DarkModeToggle theme="light" onToggle={onToggle} />);
    fireEvent.keyDown(screen.getByRole('switch'), { key: ' ' });
    expect(onToggle).toHaveBeenCalledTimes(1);
  });

  it('does not call onToggle for other keys', () => {
    const onToggle = jest.fn();
    render(<DarkModeToggle theme="light" onToggle={onToggle} />);
    fireEvent.keyDown(screen.getByRole('switch'), { key: 'Tab' });
    expect(onToggle).not.toHaveBeenCalled();
  });

  it('applies active class when dark theme', () => {
    render(<DarkModeToggle theme="dark" onToggle={jest.fn()} />);
    expect(screen.getByRole('switch')).toHaveClass('dark-mode-toggle__switch--active');
  });

  it('does not apply active class when light theme', () => {
    render(<DarkModeToggle theme="light" onToggle={jest.fn()} />);
    expect(screen.getByRole('switch')).not.toHaveClass('dark-mode-toggle__switch--active');
  });
});
