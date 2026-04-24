import { useEffect, useState } from 'react';
import { SettingsForm } from './SettingsForm';
import { ThemeSelector } from './ThemeSelector';
import { SoundSelector } from './SoundSelector';

interface SettingsDrawerProps {
  open: boolean;
  onClose: () => void;
}

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 640);
  useEffect(() => {
    const fn = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', fn);
    return () => window.removeEventListener('resize', fn);
  }, []);
  return isMobile;
}

export function SettingsDrawer({ open, onClose }: SettingsDrawerProps) {
  const isMobile = useIsMobile();

  const desktopStyle: React.CSSProperties = {
    top: '1rem',
    right: '1rem',
    bottom: '1rem',
    width: 'min(340px, 90vw)',
    borderRadius: '20px',
    border: '1px solid var(--color-border)',
    transform: open ? 'translateX(0)' : 'translateX(calc(100% + 1.5rem))',
    boxShadow: '-8px 0 48px rgba(0,0,0,0.45)',
    maxHeight: 'unset',
    left: 'unset',
  };

  const mobileStyle: React.CSSProperties = {
    bottom: 0,
    left: 0,
    right: 0,
    top: 'unset',
    width: '100%',
    borderRadius: '20px 20px 0 0',
    border: '1px solid var(--color-border)',
    borderBottom: 'none',
    transform: open ? 'translateY(0)' : 'translateY(100%)',
    boxShadow: '0 -8px 48px rgba(0,0,0,0.45)',
    maxHeight: '80vh',
  };

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 z-40"
        style={{
          background: 'rgba(0,0,0,0.5)',
          backdropFilter: 'blur(4px)',
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
          transition: 'opacity 0.3s ease',
        }}
      />

      {/* Drawer */}
      <div
        role="dialog"
        aria-label="Settings"
        aria-hidden={!open}
        className="fixed z-50 flex flex-col overflow-y-auto"
        style={{
          background: 'var(--color-surface)',
          transition: 'transform 0.38s cubic-bezier(0.32, 0.72, 0, 1)',
          ...(isMobile ? mobileStyle : desktopStyle),
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-5 pb-4 flex-shrink-0">
          <h2
            className="font-black"
            style={{ fontSize: '1.1rem', color: 'var(--color-text)', letterSpacing: '-0.02em' }}
          >
            Settings
          </h2>
          <button
            onClick={onClose}
            aria-label="Close settings"
            className="flex items-center justify-center rounded-full transition-opacity hover:opacity-60"
            style={{
              width: '30px',
              height: '30px',
              background: 'var(--color-ring-track)',
              border: '1px solid var(--color-border)',
              cursor: 'pointer',
              outline: 'none',
            }}
          >
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <line x1="1" y1="1" x2="9" y2="9" stroke="var(--color-text-muted)" strokeWidth="1.8" strokeLinecap="round"/>
              <line x1="9" y1="1" x2="1" y2="9" stroke="var(--color-text-muted)" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="flex flex-col gap-14 px-6 pb-8 overflow-y-auto">
          <Section title="Timer">
            <SettingsForm />
          </Section>
          <Section title="Appearance">
            <ThemeSelector />
          </Section>
          <Section title="Audio">
            <SoundSelector />
          </Section>
        </div>
      </div>
    </>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2.5">
        <span
          className="block rounded-full flex-shrink-0"
          style={{ width: '3px', height: '14px', background: 'var(--color-accent)' }}
        />
        <h3
          className="font-black uppercase tracking-wider"
          style={{ fontSize: '0.78rem', color: 'var(--color-text)', letterSpacing: '0.12em' }}
        >
          {title}
        </h3>
      </div>
      {children}
    </div>
  );
}
