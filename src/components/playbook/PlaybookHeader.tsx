import type { Playbook } from '../../types/playbook';
import PriorityBadge from '../badges/PriorityBadge';
import { formatRelativeTime, formatTimestamp } from '../../lib/format';

interface PlaybookHeaderProps {
  playbook: Playbook;
  onResync: () => void;
}

function SyncIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M13.5 8A5.5 5.5 0 0 1 3.6 10.9M2.5 8A5.5 5.5 0 0 1 12.4 5.1"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path d="M12.2 2.6v2.7h-2.7M3.8 13.4v-2.7h2.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function PlaybookHeader({ playbook, onResync }: PlaybookHeaderProps) {
  return (
    <header className="sticky top-11 z-40 border-b border-border-2 bg-bg-1/95 backdrop-saturate-150">
      <div className="flex flex-wrap items-center gap-x-8 gap-y-3 px-6 py-4">
        <div className="flex items-center gap-3">
          <PriorityBadge tier={playbook.header.criticalityTier.value} size="md" />
          <div>
            <h1 className="text-lg font-bold leading-tight text-text-0">{playbook.header.appName.value}</h1>
            <div className="font-mono text-[11px] text-text-2">{playbook.header.appId.value} · v{playbook.version}</div>
          </div>
        </div>

        <div className="flex flex-1 flex-wrap items-center gap-x-8 gap-y-2">
          <HeaderStat label="SLA Target" value={playbook.header.slaTarget.value} />
          <HeaderStat label="RTO" value={playbook.header.rto.value} />
          <HeaderStat label="RPO" value={playbook.header.rpo.value} />
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="font-mono text-[11px] uppercase tracking-wide text-text-2">Last Synced</div>
            <div className="text-xs text-text-1" title={formatTimestamp(playbook.lastSyncedAt)}>
              {formatRelativeTime(playbook.lastSyncedAt)}
            </div>
          </div>
          <button
            type="button"
            onClick={onResync}
            className="flex items-center gap-2 border border-accent/40 bg-accent-dim px-3 py-2 text-xs font-semibold text-accent-text transition-fast hover:border-accent hover:bg-accent/20"
          >
            <SyncIcon />
            Re-sync from ServiceNow
          </button>
        </div>
      </div>
    </header>
  );
}

function HeaderStat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="font-mono text-[11px] uppercase tracking-wide text-text-2">{label}</div>
      <div className="font-mono text-sm font-semibold text-text-0">{value}</div>
    </div>
  );
}
