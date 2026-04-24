import { useSettingsStore } from '../store/settingsStore';
import { useHoldRepeat } from '../hooks/useHoldRepeat';

interface NumberFieldProps {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
}

function NumberField({ label, value, min, max, onChange }: NumberFieldProps) {
  const decHandlers = useHoldRepeat(() => onChange(Math.max(min, value - 1)));
  const incHandlers = useHoldRepeat(() => onChange(Math.min(max, value + 1)));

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
          {...decHandlers}
          className="flex items-center justify-center rounded-lg font-black transition-opacity hover:opacity-60 active:scale-95 select-none"
          style={{
            width: '30px',
            height: '30px',
            background: 'var(--color-ring-track)',
            color: 'var(--color-text)',
            border: '1px solid var(--color-border)',
            cursor: 'pointer',
            outline: 'none',
            fontSize: '1rem',
            userSelect: 'none',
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
          {...incHandlers}
          className="flex items-center justify-center rounded-lg font-black transition-opacity hover:opacity-60 active:scale-95 select-none"
          style={{
            width: '30px',
            height: '30px',
            background: 'var(--color-ring-track)',
            color: 'var(--color-text)',
            border: '1px solid var(--color-border)',
            cursor: 'pointer',
            outline: 'none',
            fontSize: '1rem',
            userSelect: 'none',
          }}
        >
          +
        </button>
      </div>
    </div>
  );
}

function ToggleRow({
  label,
  enabled,
  onToggle,
}: {
  label: string;
  enabled: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span
        className="font-semibold flex-1"
        style={{ fontSize: '0.85rem', color: 'var(--color-text)' }}
      >
        {label}
      </span>
      <button
        onClick={onToggle}
        role="switch"
        aria-checked={enabled}
        className="relative rounded-full flex-shrink-0"
        style={{
          width: '38px',
          height: '22px',
          background: enabled ? 'var(--color-accent)' : 'var(--color-ring-track)',
          border: '1px solid var(--color-border)',
          cursor: 'pointer',
          outline: 'none',
          transition: 'background 0.2s ease',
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
    </div>
  );
}

export function SettingsForm() {
  const {
    focusDuration,
    shortBreakDuration,
    longBreakDuration,
    cyclesBeforeLong,
    breaksEnabled,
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
        label="Cycles"
        value={cyclesBeforeLong}
        min={1}
        max={8}
        onChange={(v) => updateSettings({ cyclesBeforeLong: v })}
      />
      <ToggleRow
        label="Breaks"
        enabled={breaksEnabled}
        onToggle={() => updateSettings({ breaksEnabled: !breaksEnabled })}
      />
      {breaksEnabled && (
        <>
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
        </>
      )}
    </div>
  );
}
