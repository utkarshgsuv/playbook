import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from '../components/search/SearchBar';
import SearchResultRow from '../components/search/SearchResultRow';
import RecentlyViewedList from '../components/search/RecentlyViewedList';
import { usePlaybookStore } from '../context/PlaybookStoreContext';
import { filterPlaybooks } from '../lib/search';

export default function HomePage() {
  const [query, setQuery] = useState('');
  const { playbooksById } = usePlaybookStore();
  const navigate = useNavigate();

  const playbooks = useMemo(() => Object.values(playbooksById), [playbooksById]);
  const results = useMemo(() => filterPlaybooks(query, playbooks), [query, playbooks]);
  const hasQuery = query.trim().length > 0;

  return (
    <div className="flex min-h-screen flex-col bg-bg-0">
      <div className="flex flex-1 justify-center px-6 pb-24 pt-[12vh]">
        <div className="w-full max-w-3xl">
          <h1 className="mb-1.5 text-2xl font-bold text-text-0">Find the incident playbook</h1>
          <p className="mb-6 text-sm text-text-2">
            Search by application name to jump straight to its classification, triage steps, and runbooks.
          </p>

          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder="Search app name, e.g. Payments Gateway…"
            autoFocus
          />

          {hasQuery && (
            <div className="mt-4 flex flex-col gap-2 animate-fade-in">
              {results.length > 0 ? (
                results.map((r) => <SearchResultRow key={r.id} item={r} />)
              ) : (
                <div className="flex flex-col items-center gap-4 border border-dashed border-border-2 px-6 py-10 text-center">
                  <div className="text-sm text-text-1">No playbook found for "{query}"</div>
                  <button
                    type="button"
                    onClick={() => navigate(`/create?name=${encodeURIComponent(query)}`)}
                    className="border border-accent bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-fast hover:bg-accent/90"
                  >
                    Create playbook for "{query}"
                  </button>
                </div>
              )}
            </div>
          )}

          {!hasQuery && (
            <div className="mt-10 flex flex-col gap-8">
              <RecentlyViewedList />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
