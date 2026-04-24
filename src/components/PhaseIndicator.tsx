import { useTimerStore } from '../store/timerStore';
import { useSettingsStore } from '../store/settingsStore';
import { getPhaseLabel } from '../utils/phaseUtils';

export function PhaseIndicator() {
  const { phase, cycleCount } = useTimerStore();
  const { cyclesBeforeLong } = useSettingsStore();

  const focusCount = (cycleCount % cyclesBeforeLong) + (phase === 'FOCUS' ? 1 : 0);
  const display = Math.min(focusCount, cyclesBeforeLong);

  return (
    <div className="flex items-center gap-3">
      <span
        className="font-black uppercase tracking-widest"
        style={{
          fontSize: 'clamp(0.7rem, 2.5vw, 0.85rem)',
          color: 'var(--color-accent)',
          letterSpacing: '0.2em',
        }}
      >
        {getPhaseLabel(phase)}
      </span>
      <span
        className="font-semibold"
        style={{
          fontSize: 'clamp(0.65rem, 2vw, 0.78rem)',
          color: 'var(--color-text-muted)',
        }}
      >
        {display} / {cyclesBeforeLong}
      </span>
      <div className="flex gap-2">
        {Array.from({ length: cyclesBeforeLong }).map((_, i) => (
          <div
            key={i}
            className="rounded-full transition-all duration-300"
            style={{
              width: i < display ? '10px' : '9px',
              height: i < display ? '10px' : '9px',
              background: i < display ? 'var(--color-accent)' : 'var(--color-ring-track)',
              boxShadow: i < display ? '0 0 8px var(--color-accent)' : 'none',
            }}
          />
        ))}
      </div>
    </div>
  );
}
