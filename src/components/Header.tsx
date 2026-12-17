import { useState, useEffect } from 'react';

interface HeaderProps {
  onToggleSidebar: () => void;
}

export function Header({ onToggleSidebar }: HeaderProps) {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(timer);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');
  const full = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
  const short = `${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;

  return (
    <header className="fixed top-0 left-0 right-0 z-40 h-20 bg-bg/95 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex items-center justify-between gap-3 h-full py-2.5">
          <button
            data-nav-toggle
            onClick={onToggleSidebar}
            className="flex min-w-0 items-center gap-2.5 text-text-secondary hover:text-accent transition-colors"
            aria-label="Toggle sidebar"
          >
            <span className="font-mono text-3xl md:text-4xl font-semibold leading-none text-accent">K.</span>
            <span className="text-xl md:text-2xl font-medium leading-none whitespace-nowrap">导航</span>
          </button>

          <div className="flex h-full shrink-0 items-center">
            <span className="hidden md:inline font-mono tabular-nums whitespace-nowrap text-xl md:text-2xl text-accent">
              {full}
            </span>
            <span className="md:hidden font-mono tabular-nums whitespace-nowrap text-xl text-accent">
              {short}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
