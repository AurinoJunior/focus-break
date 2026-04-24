interface PausedOverlayProps {
  visible: boolean;
}

export function PausedOverlay({ visible }: PausedOverlayProps) {
  return (
    <div
      className="absolute inset-0 flex items-center justify-center pointer-events-none"
      style={{
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.25s ease',
      }}
    >
      <span
        className="font-black tracking-widest uppercase"
        style={{
          fontFamily: 'Nunito, sans-serif',
          fontSize: 'clamp(0.85rem, 3vw, 1.1rem)',
          color: 'var(--color-accent)',
          letterSpacing: '0.25em',
          marginTop: '6.5rem',
          textShadow: '0 0 20px var(--color-accent)',
        }}
      >
        PAUSED
      </span>
    </div>
  );
}
