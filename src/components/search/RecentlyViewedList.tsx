import { Link } from 'react-router-dom';
import { usePlaybookStore } from '../../context/PlaybookStoreContext';
import PriorityBadge from '../badges/PriorityBadge';

export default function RecentlyViewedList() {
  const { recentlyViewed, getPlaybook } = usePlaybookStore();

  const items = recentlyViewed.map((id) => getPlaybook(id)).filter((p): p is NonNullable<typeof p> => Boolean(p));

  if (items.length === 0) return null;

  return (
    <div>
      <div className="mb-2 font-mono text-[11px] uppercase tracking-wide text-text-2">Recently Viewed</div>
      <div className="flex flex-col gap-1">
        {items.map((p) => (
          <Link
            key={p.id}
            to={`/playbook/${p.id}`}
            className="flex items-center gap-3 px-2 py-2 text-sm text-text-1 transition-fast hover:bg-bg-2 hover:text-text-0"
          >
            <PriorityBadge tier={p.header.criticalityTier.value} />
            <span className="truncate">{p.header.appName.value}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
