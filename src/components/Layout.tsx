interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center relative"
      style={{
        background: 'var(--color-bg)',
        transition: 'background-color 0.4s ease',
        overflowX: 'hidden',
      }}
    >
      {children}
    </div>
  );
}
