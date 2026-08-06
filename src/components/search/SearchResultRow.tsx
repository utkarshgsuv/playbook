import { Link } from 'react-router-dom';
import type { SearchResultItem } from '../../types/search';
import PriorityBadge from '../badges/PriorityBadge';

interface SearchResultRowProps {
  item: SearchResultItem;
  onNavigate?: () => void;
}

export default function SearchResultRow({ item, onNavigate }: SearchResultRowProps) {
  return (
    <Link
      to={`/playbook/${item.id}`}
      onClick={onNavigate}
      className="flex items-center gap-4 border border-border-1 bg-bg-1 px-4 py-3.5 transition-fast hover:border-border-3 hover:bg-bg-2"
    >
      <PriorityBadge tier={item.tier} size="md" />
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-semibold text-text-0">{item.name}</div>
        <div className="mt-0.5 truncate text-xs text-text-2">{item.oneLiner}</div>
      </div>
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="shrink-0 text-text-2" aria-hidden="true">
        <path d="M6 3.5 11 8l-5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Link>
  );
}
