import { formatTime } from '../utils/formatTime';

interface TimerDisplayProps {
  timeLeft: number;
  isPaused: boolean;
}

export function TimerDisplay({ timeLeft, isPaused }: TimerDisplayProps) {
  return (
    <div
      className="select-none transition-opacity duration-300"
      style={{ opacity: isPaused ? 0.5 : 1 }}
    >
      <span
        className="font-black tracking-tight"
        style={{
          fontFamily: 'Nunito, sans-serif',
          fontSize: 'clamp(3.5rem, 12vw, 6rem)',
          color: 'var(--color-text)',
          letterSpacing: '-0.03em',
        }}
      >
        {formatTime(timeLeft)}
      </span>
    </div>
  );
}
