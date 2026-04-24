import { useSettingsStore } from '../store/settingsStore';
import { useSound } from '../hooks/useSound';
import { AVAILABLE_SOUNDS } from '../utils/soundFiles';

export function SoundSelector() {
  const { selectedSound, soundEnabled, setSound, toggleSound } = useSettingsStore();
  const { playFile } = useSound();

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <span
          className="font-semibold"
          style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}
        >
          {soundEnabled ? 'On' : 'Off'}
        </span>
        <ToggleSwitch enabled={soundEnabled} onToggle={toggleSound} />
      </div>

      {/* Select + Play button row */}
      <div className="flex items-center gap-2">
        {/* Custom select wrapper to control arrow margin */}
        <div className="relative flex-1">
          <select
            value={selectedSound}
            onChange={(e) => setSound(e.target.value)}
            disabled={!soundEnabled}
            className="w-full rounded-xl font-semibold transition-opacity appearance-none"
            style={{
              background: 'var(--color-ring-track)',
              color: 'var(--color-text)',
              border: '1px solid var(--color-border)',
              fontSize: '0.82rem',
              opacity: soundEnabled ? 1 : 0.35,
              cursor: soundEnabled ? 'pointer' : 'not-allowed',
              outline: 'none',
              fontFamily: 'Nunito, sans-serif',
              padding: '0.6rem 2.2rem 0.6rem 0.75rem',
            }}
          >
            {AVAILABLE_SOUNDS.map((file) => (
              <option key={file} value={file} style={{ background: 'var(--color-surface)' }}>
                {file.replace('.mp3', '')}
              </option>
            ))}
          </select>
          {/* Custom arrow */}
          <span
            className="pointer-events-none absolute top-1/2 -translate-y-1/2"
            style={{ right: '0.75rem', color: 'var(--color-text-muted)' }}
          >
            <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
              <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
        </div>

        {/* Preview play button */}
        <button
          onClick={() => playFile(selectedSound)}
          disabled={!soundEnabled}
          aria-label="Preview sound"
          className="flex items-center justify-center rounded-xl transition-opacity hover:opacity-70 active:scale-95 flex-shrink-0"
          style={{
            width: '36px',
            height: '36px',
            background: 'var(--color-ring-track)',
            border: '1px solid var(--color-border)',
            cursor: soundEnabled ? 'pointer' : 'not-allowed',
            opacity: soundEnabled ? 1 : 0.35,
            outline: 'none',
          }}
        >
          <svg width="12" height="13" viewBox="0 0 12 13" fill="none">
            <path d="M2 1.5L10 6.5L2 11.5V1.5Z" fill="var(--color-accent)" stroke="var(--color-accent)" strokeWidth="1" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      <p
        className="font-medium"
        style={{ fontSize: '0.68rem', color: 'var(--color-text-muted)' }}
      >
        Add .mp3 files to{' '}
        <code style={{ color: 'var(--color-accent)' }}>src/assets/sounds/</code>
        {' '}and rebuild.
      </p>
    </div>
  );
}

function ToggleSwitch({ enabled, onToggle }: { enabled: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      role="switch"
      aria-checked={enabled}
      aria-label="Toggle sound"
      className="relative rounded-full"
      style={{
        width: '38px',
        height: '22px',
        background: enabled ? 'var(--color-accent)' : 'var(--color-ring-track)',
        border: '1px solid var(--color-border)',
        cursor: 'pointer',
        outline: 'none',
        transition: 'background 0.2s ease',
        flexShrink: 0,
      }}
    >
      <span
        className="absolute rounded-full"
        style={{
          width: '16px',
          height: '16px',
          top: '2px',
          left: enabled ? '18px' : '2px',
          background: '#fff',
          transition: 'left 0.2s ease',
          boxShadow: '0 1px 4px rgba(0,0,0,0.3)',
        }}
      />
    </button>
  );
}
