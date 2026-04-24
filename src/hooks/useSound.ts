import { useEffect, useRef } from 'react';
import { useSettingsStore } from '../store/settingsStore';
import { SOUND_MAP } from '../utils/soundFiles';

export function useSound() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const previewRef = useRef<HTMLAudioElement | null>(null);
  const selectedSound = useSettingsStore((s) => s.selectedSound);
  const soundEnabled = useSettingsStore((s) => s.soundEnabled);

  useEffect(() => {
    const url = SOUND_MAP[selectedSound] ?? Object.values(SOUND_MAP)[0];
    if (!url) return;
    const audio = new Audio(url);
    audio.load();
    audioRef.current = audio;

    // Stop any preview playing when selection changes
    if (previewRef.current) {
      previewRef.current.pause();
      previewRef.current = null;
    }
  }, [selectedSound]);

  function play() {
    if (!soundEnabled || !audioRef.current) return;
    audioRef.current.currentTime = 0;
    audioRef.current.play().catch(() => {});
  }

  function playFile(filename: string) {
    if (!soundEnabled) return;
    const url = SOUND_MAP[filename];
    if (!url) return;

    // Stop previous preview before starting a new one
    if (previewRef.current) {
      previewRef.current.pause();
      previewRef.current = null;
    }

    const audio = new Audio(url);
    previewRef.current = audio;
    audio.play().catch(() => {});
    audio.onended = () => { previewRef.current = null; };
  }

  return { play, playFile };
}
