import type { MissingField } from '../../lib/validation';

interface MissingFieldsNudgeProps {
  missing: MissingField[];
}

export default function MissingFieldsNudge({ missing }: MissingFieldsNudgeProps) {
  if (missing.length === 0) return null;

  return (
    <div className="border border-p2-border bg-p2-bg px-4 py-3">
      <div className="text-sm font-semibold text-p2-ink">Missing {missing.length} required field{missing.length === 1 ? '' : 's'}</div>
      <ul className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-text-1">
        {missing.map((m) => (
          <li key={m.path} className="flex items-center gap-1.5">
            <span className="h-1 w-1 rounded-full bg-p2-ink" />
            {m.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
