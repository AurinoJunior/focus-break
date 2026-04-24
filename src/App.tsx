import { useEffect, useState } from 'react';
import { useTimer } from './hooks/useTimer';
import { useTheme } from './hooks/useTheme';
import { useSettingsStore } from './store/settingsStore';
import { useTimerStore } from './store/timerStore';
import { Layout } from './components/Layout';
import { TimerClock } from './components/TimerClock';
import { PhaseIndicator } from './components/PhaseIndicator';
import { StopButton } from './components/StopButton';
import { GearButton } from './components/GearButton';
import { SettingsDrawer } from './components/SettingsDrawer';

export default function App() {
  useTimer();
  useTheme();

  const focusDuration = useSettingsStore((s) => s.focusDuration);
  const setIdleDuration = useTimerStore((s) => s.setIdleDuration);
  const timeLeft = useTimerStore((s) => s.timeLeft);
  const phase = useTimerStore((s) => s.phase);
  const isRunning = useTimerStore((s) => s.isRunning);

  useEffect(() => {
    setIdleDuration(focusDuration * 60);
  }, [focusDuration, setIdleDuration]);

  useEffect(() => {
    if (!isRunning) {
      document.title = 'FocusBreak';
      return;
    }
    const label = phase === 'FOCUS' ? 'Foco' : 'Pausa';
    const mm = String(Math.floor(timeLeft / 60)).padStart(2, '0');
    const ss = String(timeLeft % 60).padStart(2, '0');
    document.title = `${label} - ${mm}:${ss}`;
  }, [timeLeft, phase, isRunning]);

  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <Layout>
      <GearButton onClick={() => setDrawerOpen(true)} />

      <div className="flex flex-col items-center gap-8 px-4">
        <PhaseIndicator />
        <TimerClock />
        <StopButton />
      </div>

      <SettingsDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </Layout>
  );
}
