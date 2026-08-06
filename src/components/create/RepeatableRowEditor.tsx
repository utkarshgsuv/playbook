import type { ReactNode } from 'react';

interface RepeatableRowEditorProps<T> {
  rows: T[];
  onChange: (rows: T[]) => void;
  newRow: () => T;
  renderRow: (row: T, update: (patch: Partial<T>) => void, index: number) => ReactNode;
  addLabel: string;
  emptyLabel: string;
}

export default function RepeatableRowEditor<T>({
  rows,
  onChange,
  newRow,
  renderRow,
  addLabel,
  emptyLabel,
}: RepeatableRowEditorProps<T>) {
  function updateAt(index: number, patch: Partial<T>) {
    const next = rows.slice();
    next[index] = { ...next[index], ...patch };
    onChange(next);
  }

  function removeAt(index: number) {
    onChange(rows.filter((_, i) => i !== index));
  }

  function add() {
    onChange([...rows, newRow()]);
  }

  return (
    <div className="flex flex-col gap-2.5">
      {rows.length === 0 && <div className="border border-dashed border-border-2 px-4 py-4 text-xs text-text-2">{emptyLabel}</div>}

      {rows.map((row, i) => (
        <div key={i} className="relative border border-border-2 bg-bg-2 p-3.5 pr-10">
          {renderRow(row, (patch) => updateAt(i, patch), i)}
          <button
            type="button"
            onClick={() => removeAt(i)}
            aria-label="Remove row"
            className="absolute right-2.5 top-2.5 flex h-6 w-6 items-center justify-center border border-border-2 text-text-2 transition-fast hover:border-p1-border hover:text-p1"
          >
            <svg width="11" height="11" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 3 13 13M13 3 3 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={add}
        className="self-start border border-border-2 bg-bg-1 px-3 py-2 text-xs font-medium text-text-1 transition-fast hover:border-border-3 hover:text-text-0"
      >
        + {addLabel}
      </button>
    </div>
  );
}
