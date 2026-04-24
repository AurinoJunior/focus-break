import { useTimerStore } from '../store/timerStore';
import { useSettingsStore } from '../store/settingsStore';
import { useSound } from '../hooks/useSound';
import { getDurationForPhase } from '../utils/phaseUtils';
import { ProgressRing } from './ProgressRing';
import { TimerDisplay } from './TimerDisplay';
import { PausedOverlay } from './PausedOverlay';

export function TimerClock() {
  const { timeLeft, isRunning, isPaused, phase, phaseDuration, togglePause, start } =
    useTimerStore();
  const settings = useSettingsStore();
  const { playFile } = useSound();

  function handleClick() {
    if (!isRunning) {
      const duration = getDurationForPhase(phase, settings);
      start(duration);
      playFile('play.mp3');
    } else {
      togglePause();
    }
  }

  const showPaused = isRunning && isPaused;
  const showClickHint = !isRunning;

  return (
    <button
      onClick={handleClick}
      aria-label={
        !isRunning ? 'Start timer' : isPaused ? 'Resume timer' : 'Pause timer'
      }
      className="relative flex items-center justify-center rounded-full cursor-pointer group"
      style={{
        width: 'clamp(240px, 55vw, 320px)',
        height: 'clamp(240px, 55vw, 320px)',
        background: 'var(--color-surface)',
        boxShadow: `0 0 0 1px var(--color-border), 0 8px 48px rgba(0,0,0,0.35)`,
        transition: 'transform 0.15s ease, box-shadow 0.15s ease',
        outline: 'none',
        border: 'none',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.transform = 'scale(1.015)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
      }}
    >
      <ProgressRing
        value={timeLeft}
        max={phaseDuration}
        size={320}
        strokeWidth={10}
      />

      <div className="relative z-10 flex flex-col items-center gap-1">
        <TimerDisplay timeLeft={timeLeft} isPaused={showPaused} />
        {showClickHint && (
          <span
            className="font-semibold uppercase tracking-widest"
            style={{
              fontSize: '0.7rem',
              color: 'var(--color-text-muted)',
              letterSpacing: '0.2em',
            }}
          >
            click to start
          </span>
        )}
      </div>

      <PausedOverlay visible={showPaused} />
    </button>
  );
}
