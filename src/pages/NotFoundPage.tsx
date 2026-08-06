import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-bg-0 px-6 text-center">
      <div className="font-mono text-xs uppercase tracking-widest text-text-2">404</div>
      <h1 className="text-lg font-semibold text-text-0">Page not found</h1>
      <Link
        to="/"
        className="border border-border-2 bg-bg-2 px-4 py-2 text-sm font-medium text-text-0 transition-fast hover:border-accent hover:text-accent-text"
      >
        Back to search
      </Link>
    </div>
  );
}
