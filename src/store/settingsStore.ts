import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Settings, Theme } from '../types';
import { DEFAULT_SOUND } from '../utils/soundFiles';

interface SettingsStore extends Settings {
  updateSettings: (partial: Partial<Settings>) => void;
  setTheme: (theme: Theme) => void;
  setSound: (sound: string) => void;
  toggleSound: () => void;
}

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      focusDuration: 25,
      shortBreakDuration: 5,
      longBreakDuration: 15,
      cyclesBeforeLong: 4,
      breaksEnabled: true,
      theme: 'dark',
      selectedSound: DEFAULT_SOUND,
      soundEnabled: true,

      updateSettings: (partial) => set((state) => ({ ...state, ...partial })),
      setTheme: (theme) => set({ theme }),
      setSound: (sound) => set({ selectedSound: sound }),
      toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
    }),
    {
      name: 'focusbreak-settings',
      partialize: (state) => ({
        focusDuration: state.focusDuration,
        shortBreakDuration: state.shortBreakDuration,
        longBreakDuration: state.longBreakDuration,
        cyclesBeforeLong: state.cyclesBeforeLong,
        breaksEnabled: state.breaksEnabled,
        theme: state.theme,
        selectedSound: state.selectedSound,
        soundEnabled: state.soundEnabled,
      }),
    }
  )
);
