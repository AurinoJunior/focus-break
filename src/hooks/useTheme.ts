import { useEffect } from 'react';
import { useSettingsStore } from '../store/settingsStore';
import type { Theme } from '../types';

const THEME_CLASSES: Theme[] = ['dark', 'light', 'neon', 'amber', 'green'];

export function useTheme() {
  const theme = useSettingsStore((s) => s.theme);

  useEffect(() => {
    const el = document.documentElement;
    THEME_CLASSES.forEach((t) => el.classList.remove(`theme-${t}`));
    el.classList.add(`theme-${theme}`);
  }, [theme]);
}
