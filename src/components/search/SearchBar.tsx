import { useEffect, useRef } from 'react';
import { useSearchFocus } from '../../context/SearchFocusContext';

interface SearchBarProps {
  value: string;
  onChange: (query: string) => void;
  placeholder?: string;
  autoFocus?: boolean;
}

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="m13 13-2.7-2.7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export default function SearchBar({ value, onChange, placeholder, autoFocus }: SearchBarProps) {
  const { registerSearchInput } = useSearchFocus();
  const localRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    registerSearchInput(localRef.current);
    return () => registerSearchInput(null);
  }, [registerSearchInput]);

  return (
    <div className="flex items-center gap-3 border border-border-3 bg-bg-1 px-4 py-3.5 transition-fast focus-within:border-accent">
      <span className="text-text-2">
        <SearchIcon />
      </span>
      <input
        ref={localRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoFocus={autoFocus}
        spellCheck={false}
        autoComplete="off"
        className="flex-1 bg-transparent text-base text-text-0 placeholder:text-text-2 focus:outline-none"
      />
      <kbd className="hidden shrink-0 items-center gap-0.5 border border-border-2 bg-bg-2 px-1.5 py-1 font-mono text-[11px] text-text-2 sm:inline-flex">
        Ctrl K
      </kbd>
    </div>
  );
}
