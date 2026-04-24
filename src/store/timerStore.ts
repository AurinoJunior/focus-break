import { create } from 'zustand';
import type { Phase } from '../types';
import { useSettingsStore } from './settingsStore';

interface TimerStore {
  timeLeft: number;
  isRunning: boolean;
  isPaused: boolean;
  phase: Phase;
  cycleCount: number;
  phaseDuration: number;

  start: (duration: number) => void;
  tick: () => void;
  togglePause: () => void;
  reset: (duration: number) => void;
  advancePhase: (nextPhase: Phase, duration: number) => void;
  setIdleDuration: (duration: number) => void;
}

export const useTimerStore = create<TimerStore>()((set) => {
  const initialDuration = useSettingsStore.getState().focusDuration * 60;
  return {
  timeLeft: initialDuration,
  isRunning: false,
  isPaused: false,
  phase: 'FOCUS',
  cycleCount: 0,
  phaseDuration: initialDuration,

  start: (duration) =>
    set({
      timeLeft: duration,
      phaseDuration: duration,
      isRunning: true,
      isPaused: false,
    }),

  tick: () =>
    set((state) => ({
      timeLeft: state.timeLeft > 0 ? state.timeLeft - 1 : 0,
    })),

  togglePause: () =>
    set((state) => {
      if (!state.isRunning) {
        return { isRunning: true, isPaused: false };
      }
      return { isPaused: !state.isPaused };
    }),

  reset: (duration) =>
    set({
      timeLeft: duration,
      phaseDuration: duration,
      isRunning: false,
      isPaused: false,
      phase: 'FOCUS',
      cycleCount: 0,
    }),

  advancePhase: (nextPhase, duration) =>
    set((state) => ({
      phase: nextPhase,
      timeLeft: duration,
      phaseDuration: duration,
      isRunning: false,
      isPaused: false,
      cycleCount: state.phase === 'FOCUS' ? state.cycleCount + 1 : state.cycleCount,
    })),

  setIdleDuration: (duration) =>
    set((state) => {
      if (state.isRunning) return state;
      return { timeLeft: duration, phaseDuration: duration };
    }),
  };
});
