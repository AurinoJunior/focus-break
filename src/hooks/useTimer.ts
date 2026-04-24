import { useEffect, useRef } from 'react';
import { useTimerStore } from '../store/timerStore';
import { useSettingsStore } from '../store/settingsStore';
import { useSound } from './useSound';
import { getNextPhase, getDurationForPhase } from '../utils/phaseUtils';

export function useTimer() {
  const { timeLeft, isRunning, isPaused, phase, cycleCount, tick, advancePhase } =
    useTimerStore();
  const settings = useSettingsStore();
  const { play } = useSound();
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const transitioningRef = useRef(false);

  // Start/stop/pause the interval
  useEffect(() => {
    if (isRunning && !isPaused) {
      intervalRef.current = setInterval(() => {
        tick();
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isRunning, isPaused, tick]);

  // Phase transition when timeLeft reaches 0
  useEffect(() => {
    if (timeLeft === 0 && isRunning && !transitioningRef.current) {
      transitioningRef.current = true;

      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }

      play();

      const nextPhase = getNextPhase(phase, cycleCount, settings.cyclesBeforeLong, settings.breaksEnabled);
      const duration = getDurationForPhase(nextPhase, settings);

      // Small delay so the "00:00" state is visible briefly
      setTimeout(() => {
        advancePhase(nextPhase, duration);
        transitioningRef.current = false;
      }, 800);
    }
  }, [timeLeft, isRunning, phase, cycleCount, settings, play, advancePhase]);
}
