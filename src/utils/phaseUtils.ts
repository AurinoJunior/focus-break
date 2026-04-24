import type { Phase, Settings } from '../types';

export function getDurationForPhase(phase: Phase, settings: Settings): number {
  switch (phase) {
    case 'FOCUS':
      return settings.focusDuration * 60;
    case 'SHORT_BREAK':
      return settings.shortBreakDuration * 60;
    case 'LONG_BREAK':
      return settings.longBreakDuration * 60;
  }
}

export function getNextPhase(
  currentPhase: Phase,
  cycleCount: number,
  cyclesBeforeLong: number,
  breaksEnabled: boolean
): Phase {
  if (currentPhase === 'FOCUS') {
    if (!breaksEnabled) return 'FOCUS';
    const newCycleCount = cycleCount + 1;
    if (newCycleCount % cyclesBeforeLong === 0) {
      return 'LONG_BREAK';
    }
    return 'SHORT_BREAK';
  }
  return 'FOCUS';
}

export function getPhaseLabel(phase: Phase): string {
  switch (phase) {
    case 'FOCUS':
      return 'FOCUS';
    case 'SHORT_BREAK':
      return 'SHORT BREAK';
    case 'LONG_BREAK':
      return 'LONG BREAK';
  }
}
