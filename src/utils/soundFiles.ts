export const AVAILABLE_SOUNDS = [
  'bell.mp4',
  'chime.mp4',
  'gong.mp4',
  'ding.mp4',
  'beep.mp4',
  'notification.mp4',
  'alert.mp4',
] as const;

export type SoundFile = (typeof AVAILABLE_SOUNDS)[number];

export const DEFAULT_SOUND: SoundFile = 'bell.mp4';
