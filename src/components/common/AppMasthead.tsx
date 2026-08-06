import { Link, useLocation } from 'react-router-dom';

export default function AppMasthead() {
  const location = useLocation();
  const onCreate = location.pathname === '/create';

  return (
    <header className="sticky top-0 z-50 flex h-11 shrink-0 items-center justify-between bg-navy px-6">
      <Link to="/" className="flex items-center gap-2.5 transition-fast hover:opacity-90">
        <span className="flex h-5 w-5 items-center justify-center bg-accent text-[10px] font-bold text-white">IR</span>
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-white">
          Incident Resolution Assist
        </span>
      </Link>

      {!onCreate && (
        <Link
          to="/create"
          className="border border-white/25 px-3 py-1 text-xs font-medium text-white transition-fast hover:border-white/50 hover:bg-white/10"
        >
          + New Playbook
        </Link>
      )}
    </header>
  );
}
