import { useSettingsStore } from '../store/settingsStore';

interface NumberFieldProps {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
}

function NumberField({ label, value, min, max, onChange }: NumberFieldProps) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span
        className="font-semibold flex-1"
        style={{ fontSize: '0.85rem', color: 'var(--color-text)' }}
      >
        {label}
      </span>
      <div className="flex items-center gap-2">
        <button
          onClick={() => onChange(Math.max(min, value - 1))}
          className="flex items-center justify-center rounded-lg font-black transition-opacity hover:opacity-60 active:scale-95"
          style={{
            width: '30px',
            height: '30px',
            background: 'var(--color-ring-track)',
            color: 'var(--color-text)',
            border: '1px solid var(--color-border)',
            cursor: 'pointer',
            outline: 'none',
            fontSize: '1rem',
          }}
        >
          −
        </button>
        <div
          className="text-center font-black rounded-lg select-none"
          style={{
            width: '52px',
            height: '30px',
            lineHeight: '30px',
            background: 'var(--color-ring-track)',
            color: 'var(--color-text)',
            border: '1px solid var(--color-border)',
            fontSize: '0.88rem',
          }}
        >
          {value}
        </div>
        <button
          onClick={() => onChange(Math.min(max, value + 1))}
          className="flex items-center justify-center rounded-lg font-black transition-opacity hover:opacity-60 active:scale-95"
          style={{
            width: '30px',
            height: '30px',
            background: 'var(--color-ring-track)',
            color: 'var(--color-text)',
            border: '1px solid var(--color-border)',
            cursor: 'pointer',
            outline: 'none',
            fontSize: '1rem',
          }}
        >
          +
        </button>
      </div>
    </div>
  );
}

export function SettingsForm() {
  const {
    focusDuration,
    shortBreakDuration,
    longBreakDuration,
    cyclesBeforeLong,
    updateSettings,
  } = useSettingsStore();

  return (
    <div className="flex flex-col gap-3">
      <NumberField
        label="Focus"
        value={focusDuration}
        min={1}
        max={90}
        onChange={(v) => updateSettings({ focusDuration: v })}
      />
      <NumberField
        label="Short Break"
        value={shortBreakDuration}
        min={1}
        max={30}
        onChange={(v) => updateSettings({ shortBreakDuration: v })}
      />
      <NumberField
        label="Long Break"
        value={longBreakDuration}
        min={1}
        max={60}
        onChange={(v) => updateSettings({ longBreakDuration: v })}
      />
      <NumberField
        label="Cycles"
        value={cyclesBeforeLong}
        min={1}
        max={8}
        onChange={(v) => updateSettings({ cyclesBeforeLong: v })}
      />
    </div>
  );
}
