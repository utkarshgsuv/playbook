import type { ResyncDiffEntry } from '../../types/create';

interface ResyncDiffModalProps {
  diff: ResyncDiffEntry[];
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ResyncDiffModal({ diff, onConfirm, onCancel }: ResyncDiffModalProps) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 px-4" role="dialog" aria-modal="true">
      <div className="w-full max-w-lg border border-border-3 bg-bg-1">
        <div className="border-b border-border-2 px-5 py-4">
          <h2 className="text-base font-semibold text-text-0">Re-sync from ServiceNow</h2>
          <p className="mt-1 text-xs text-text-2">Review changes before applying. Manual entries are always preserved.</p>
        </div>

        <div className="max-h-80 overflow-y-auto px-5 py-4">
          {diff.length === 0 ? (
            <p className="text-sm text-text-1">No changes detected — this playbook is already up to date with ServiceNow.</p>
          ) : (
            <>
              <p className="mb-3 text-sm text-text-1">
                <span className="font-semibold text-accent-text">{diff.length}</span> field{diff.length === 1 ? '' : 's'} updated from
                ServiceNow. Your manual entries were preserved.
              </p>
              <div className="flex flex-col gap-2">
                {diff.map((d) => (
                  <div key={d.fieldPath} className="border border-border-2 bg-bg-2 px-3.5 py-2.5">
                    <div className="font-mono text-[11px] uppercase tracking-wide text-text-2">{d.label}</div>
                    <div className="mt-1 flex items-center gap-2 text-sm">
                      <span className="text-p1 line-through decoration-p1/60">{d.previousValue}</span>
                      <span className="text-text-2">→</span>
                      <span className="font-medium text-success">{d.newValue}</span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-border-2 px-5 py-4">
          <button
            type="button"
            onClick={onCancel}
            className="border border-border-2 px-4 py-2 text-sm font-medium text-text-1 transition-fast hover:border-border-3 hover:text-text-0"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="border border-accent bg-accent px-4 py-2 text-sm font-semibold text-white transition-fast hover:bg-accent/90"
          >
            Confirm & Save
          </button>
        </div>
      </div>
    </div>
  );
}
