import { useTimerStore } from '../store/timerStore';
import { useSettingsStore } from '../store/settingsStore';
import { useSound } from '../hooks/useSound';
import { getDurationForPhase } from '../utils/phaseUtils';

export function StopButton() {
  const { isRunning, reset } = useTimerStore();
  const settings = useSettingsStore();
  const { playFile } = useSound();

  function handleReset() {
    const duration = getDurationForPhase('FOCUS', settings);
    reset(duration);
    playFile('reset.mp3');
  }

  return (
    <button
      onClick={handleReset}
      disabled={!isRunning}
      aria-label="Reset timer"
      className="rounded-full font-black uppercase tracking-widest transition-all active:scale-95"
      style={{
        fontFamily: 'Nunito, sans-serif',
        fontSize: '0.85rem',
        letterSpacing: '0.18em',
        padding: '0.85rem 2.5rem',
        background: 'transparent',
        border: '1.5px solid var(--color-border)',
        color: 'var(--color-text-muted)',
        cursor: isRunning ? 'pointer' : 'not-allowed',
        opacity: isRunning ? 1 : 0.3,
      }}
    >
      RESET
    </button>
  );
}
