import { useSettingsStore } from '../store/settingsStore';
import type { Theme, ThemeConfig } from '../types';

const THEMES: ThemeConfig[] = [
  { id: 'dark', label: 'Dark', bg: '#0f0f0f', accent: '#6c63ff' },
  { id: 'light', label: 'Light', bg: '#f5f5f5', accent: '#ff6b6b' },
  { id: 'neon', label: 'Neon', bg: '#0d001a', accent: '#b026ff' },
  { id: 'amber', label: 'Amber', bg: '#1a0f00', accent: '#ff8c00' },
  { id: 'green', label: 'Green', bg: '#011a0e', accent: '#00e676' },
];

export function ThemeSelector() {
  const { theme, setTheme } = useSettingsStore();

  return (
    <div className="flex gap-3">
      {THEMES.map((t) => (
        <ThemeDot
          key={t.id}
          config={t}
          selected={theme === t.id}
          onSelect={() => setTheme(t.id as Theme)}
        />
      ))}
    </div>
  );
}

function ThemeDot({
  config,
  selected,
  onSelect,
}: {
  config: ThemeConfig;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      onClick={onSelect}
      aria-label={`Select ${config.label} theme`}
      className="relative flex items-center justify-center rounded-full transition-transform hover:scale-110"
      style={{
        width: '32px',
        height: '32px',
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        outline: 'none',
        padding: 0,
      }}
    >
      {/* Outer ring when selected */}
      {selected && (
        <span
          className="absolute inset-0 rounded-full"
          style={{
            border: `2px solid ${config.accent}`,
            borderRadius: '50%',
            boxShadow: `0 0 10px ${config.accent}66`,
          }}
        />
      )}
      {/* Color dot */}
      <span
        className="rounded-full"
        style={{
          width: selected ? '20px' : '24px',
          height: selected ? '20px' : '24px',
          background: config.accent,
          boxShadow: `0 2px 8px ${config.accent}55`,
          transition: 'width 0.15s ease, height 0.15s ease',
          display: 'block',
        }}
      />
    </button>
  );
}
