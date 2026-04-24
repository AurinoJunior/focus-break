interface ConfirmDialogProps {
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({ message, onConfirm, onCancel }: ConfirmDialogProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
      onClick={onCancel}
    >
      <div
        className="rounded-2xl p-6 flex flex-col gap-5 w-full max-w-xs"
        style={{
          background: 'var(--color-surface)',
          boxShadow: '0 0 0 1px var(--color-border), 0 24px 48px rgba(0,0,0,0.5)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <p
          className="font-semibold text-center"
          style={{ color: 'var(--color-text)', fontSize: '0.95rem' }}
        >
          {message}
        </p>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 rounded-xl py-2.5 font-bold text-sm transition-opacity hover:opacity-70"
            style={{
              background: 'var(--color-ring-track)',
              color: 'var(--color-text-muted)',
            }}
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 rounded-xl py-2.5 font-black text-sm transition-opacity hover:opacity-85"
            style={{
              background: 'var(--color-accent)',
              color: '#fff',
            }}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
