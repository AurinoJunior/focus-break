import { useEffect, useRef } from 'react';
import { useSettingsStore } from '../store/settingsStore';

export function useSound() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const selectedSound = useSettingsStore((s) => s.selectedSound);
  const soundEnabled = useSettingsStore((s) => s.soundEnabled);

  useEffect(() => {
    if (!selectedSound) return;
    const audio = new Audio(`/sounds/${selectedSound}`);
    audio.load();
    audioRef.current = audio;
  }, [selectedSound]);

  function play() {
    if (!soundEnabled || !audioRef.current) return;
    audioRef.current.currentTime = 0;
    audioRef.current.play().catch(() => {
      // Autoplay blocked — silently ignore
    });
  }

  return { play };
}
