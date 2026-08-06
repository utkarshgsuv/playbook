import { useState, type ReactNode } from 'react';

interface CollapsibleSectionProps {
  title: string;
  subtitle?: string;
  defaultOpen?: boolean;
  children: ReactNode;
}

export default function CollapsibleSection({ title, subtitle, defaultOpen = false, children }: CollapsibleSectionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border border-border-2 bg-bg-1">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left transition-fast hover:bg-bg-2"
        aria-expanded={open}
      >
        <div>
          <div className="text-sm font-semibold text-text-0">{title}</div>
          {subtitle && <div className="mt-0.5 text-xs text-text-2">{subtitle}</div>}
        </div>
        <svg
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          className={`shrink-0 text-text-2 transition-fast ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        >
          <path d="M4 6.5 8 10.5 12 6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && <div className="border-t border-border-1 px-4 py-4">{children}</div>}
    </div>
  );
}
