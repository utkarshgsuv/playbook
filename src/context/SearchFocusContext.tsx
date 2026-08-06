import { createContext, useCallback, useContext, useMemo, useRef, type ReactNode } from 'react';

interface SearchFocusContextValue {
  registerSearchInput: (el: HTMLInputElement | null) => void;
  focusSearch: () => void;
}

const SearchFocusContext = createContext<SearchFocusContextValue | null>(null);

export function SearchFocusProvider({ children }: { children: ReactNode }) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const registerSearchInput = useCallback((el: HTMLInputElement | null) => {
    inputRef.current = el;
  }, []);

  const focusSearch = useCallback(() => {
    inputRef.current?.focus();
    inputRef.current?.select();
  }, []);

  const value = useMemo(() => ({ registerSearchInput, focusSearch }), [registerSearchInput, focusSearch]);

  return <SearchFocusContext.Provider value={value}>{children}</SearchFocusContext.Provider>;
}

export function useSearchFocus(): SearchFocusContextValue {
  const ctx = useContext(SearchFocusContext);
  if (!ctx) throw new Error('useSearchFocus must be used within SearchFocusProvider');
  return ctx;
}
