export type Phase = 'FOCUS' | 'SHORT_BREAK' | 'LONG_BREAK';

export type Theme = 'dark' | 'light' | 'neon' | 'amber' | 'green';

export interface TimerState {
  timeLeft: number;
  isRunning: boolean;
  isPaused: boolean;
  phase: Phase;
  cycleCount: number;
  phaseDuration: number;
}

export interface Settings {
  focusDuration: number;
  shortBreakDuration: number;
  longBreakDuration: number;
  cyclesBeforeLong: number;
  breaksEnabled: boolean;
  theme: Theme;
  selectedSound: string;
  soundEnabled: boolean;
}

export interface ThemeConfig {
  id: Theme;
  label: string;
  bg: string;
  accent: string;
}
