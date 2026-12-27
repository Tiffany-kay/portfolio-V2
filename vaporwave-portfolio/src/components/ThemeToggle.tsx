import { useTheme } from '@/contexts/ThemeContext';

const ThemeToggle = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  return (
    <button
      onClick={toggleTheme}
      aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
      className="relative flex h-8 w-8 items-center justify-center opacity-80 transition-opacity hover:opacity-100"
      style={{ color: 'inherit' }}
    >
      <svg viewBox="0 0 24 24" className="stroke-art h-[18px] w-[18px]" aria-hidden="true">
        {isDarkMode ? (
          <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4 6.8 6.8 0 0 0 20 14.5Z" />
        ) : (
          <g>
            <circle cx="12" cy="12" r="4" />
            {Array.from({ length: 8 }).map((_, i) => {
              const a = (i * Math.PI) / 4;
              return <line key={i} x1={+(12 + Math.cos(a) * 7).toFixed(2)} y1={+(12 + Math.sin(a) * 7).toFixed(2)} x2={+(12 + Math.cos(a) * 10).toFixed(2)} y2={+(12 + Math.sin(a) * 10).toFixed(2)} />;
            })}
          </g>
        )}
      </svg>
    </button>
  );
};

export default ThemeToggle;
