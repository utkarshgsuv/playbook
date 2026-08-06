interface CreateSubHeaderProps {
  appName: string;
  requiredTotal: number;
  requiredDone: number;
}

export default function CreateSubHeader({ appName, requiredTotal, requiredDone }: CreateSubHeaderProps) {
  const pct = requiredTotal > 0 ? Math.round((requiredDone / requiredTotal) * 100) : 0;
  const ready = requiredDone >= requiredTotal;

  return (
    <header className="sticky top-11 z-40 border-b border-border-2 bg-bg-1/95 backdrop-saturate-150">
      <div className="flex flex-wrap items-center gap-x-8 gap-y-3 px-6 py-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="border border-p2-border bg-p2-bg px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-p2-ink">
              Draft
            </span>
            <h1 className="text-lg font-bold leading-tight text-text-0">{appName || 'New Playbook'}</h1>
          </div>
          <div className="mt-0.5 font-mono text-[11px] text-text-2">Not yet saved · will publish as v1</div>
        </div>

        <div className="flex flex-1 items-center gap-3 min-w-[220px]">
          <div className="h-1.5 w-full max-w-56 bg-bg-3">
            <div
              className={`h-full transition-fast ${ready ? 'bg-success' : 'bg-accent'}`}
              style={{ width: `${pct}%` }}
            />
          </div>
          <span className="shrink-0 font-mono text-xs text-text-1">
            {requiredDone}/{requiredTotal} required sections complete
          </span>
        </div>
      </div>
    </header>
  );
}
