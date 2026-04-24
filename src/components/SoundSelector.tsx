import { useSettingsStore } from '../store/settingsStore';
import { AVAILABLE_SOUNDS } from '../utils/soundFiles';

export function SoundSelector() {
  const { selectedSound, soundEnabled, setSound, toggleSound } = useSettingsStore();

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
      <select
        value={selectedSound}
        onChange={(e) => setSound(e.target.value)}
        disabled={!soundEnabled}
        className="rounded-xl px-3 py-2.5 font-semibold transition-opacity"
        style={{
          background: 'var(--color-ring-track)',
          color: 'var(--color-text)',
          border: '1px solid var(--color-border)',
          fontSize: '0.82rem',
          opacity: soundEnabled ? 1 : 0.35,
          cursor: soundEnabled ? 'pointer' : 'not-allowed',
          outline: 'none',
          fontFamily: 'Nunito, sans-serif',
        }}
      >
        {AVAILABLE_SOUNDS.map((file) => (
          <option key={file} value={file} style={{ background: 'var(--color-surface)' }}>
            {file.replace('.mp4', '')}
          </option>
        ))}
      </select>
      <p
        className="font-medium"
        style={{ fontSize: '0.68rem', color: 'var(--color-text-muted)' }}
      >
        Place .mp4 files in{' '}
        <code style={{ color: 'var(--color-accent)' }}>/public/sounds/</code>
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
