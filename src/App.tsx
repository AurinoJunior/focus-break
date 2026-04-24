import { useState } from 'react';
import { useTimer } from './hooks/useTimer';
import { useTheme } from './hooks/useTheme';
import { Layout } from './components/Layout';
import { TimerClock } from './components/TimerClock';
import { PhaseIndicator } from './components/PhaseIndicator';
import { StopButton } from './components/StopButton';
import { GearButton } from './components/GearButton';
import { SettingsDrawer } from './components/SettingsDrawer';

export default function App() {
  useTimer();
  useTheme();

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
