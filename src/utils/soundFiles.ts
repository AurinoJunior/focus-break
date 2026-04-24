// Scanned at build time — add .mp3 files to src/assets/sounds/ and rebuild
const modules = import.meta.glob('../assets/sounds/*.mp3', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

// { 'alarm.mp3': '/assets/alarm-BcD123.mp3', ... }
export const SOUND_MAP: Record<string, string> = Object.fromEntries(
  Object.entries(modules).map(([path, url]) => [path.split('/').pop() ?? '', url])
);

export const AVAILABLE_SOUNDS = Object.keys(SOUND_MAP).sort();

export const DEFAULT_SOUND = AVAILABLE_SOUNDS[0] ?? '';
