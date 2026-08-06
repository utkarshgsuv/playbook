import type { TriageStep } from '../../types/playbook';

interface TriageChecklistProps {
  steps: TriageStep[];
  checked: boolean[];
  onToggle: (index: number) => void;
}

export default function TriageChecklist({ steps, checked, onToggle }: TriageChecklistProps) {
  const doneCount = checked.filter(Boolean).length;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="font-mono text-xs uppercase tracking-wide text-text-2">
          {doneCount} / {steps.length} steps completed
        </div>
        <div className="h-1 w-32 bg-bg-3">
          <div
            className="h-full bg-accent transition-fast"
            style={{ width: `${steps.length ? (doneCount / steps.length) * 100 : 0}%` }}
          />
        </div>
      </div>

      <ol className="flex flex-col gap-2.5">
        {steps.map((step, i) => {
          const isChecked = checked[i] ?? false;
          return (
            <li
              key={step.order}
              className={`flex gap-4 border px-4 py-3.5 transition-fast ${
                isChecked ? 'border-success-bg bg-success-bg/40' : 'border-border-2 bg-bg-2'
              }`}
            >
              <button
                type="button"
                onClick={() => onToggle(i)}
                aria-pressed={isChecked}
                aria-label={`Mark step ${step.order} ${isChecked ? 'incomplete' : 'complete'}`}
                className={`flex h-8 w-8 shrink-0 items-center justify-center border font-mono text-sm font-bold transition-fast ${
                  isChecked
                    ? 'border-success bg-success text-white'
                    : 'border-border-3 bg-bg-1 text-text-1 hover:border-accent hover:text-accent-text'
                }`}
              >
                {isChecked ? (
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3.5 8.5 6.5 11.5 12.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  step.order
                )}
              </button>
              <div className="min-w-0 flex-1">
                <div className={`text-base font-semibold ${isChecked ? 'text-text-1 line-through decoration-text-3' : 'text-text-0'}`}>
                  {step.title}
                </div>
                <div className="mt-1 text-sm leading-relaxed text-text-1">{step.description}</div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
