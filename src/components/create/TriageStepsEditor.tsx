import type { TriageStep } from '../../types/playbook';

interface TriageStepsEditorProps {
  steps: TriageStep[];
  onChange: (steps: TriageStep[]) => void;
}

export default function TriageStepsEditor({ steps, onChange }: TriageStepsEditorProps) {
  function update(index: number, patch: Partial<TriageStep>) {
    const next = steps.slice();
    next[index] = { ...next[index], ...patch };
    onChange(next);
  }

  return (
    <div className="flex flex-col gap-3">
      {steps.map((step, i) => (
        <div key={step.order} className="border border-border-2 bg-bg-2 p-3.5">
          <div className="mb-2 flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center border border-border-3 font-mono text-xs font-bold text-text-1">
              {step.order}
            </span>
            <input
              type="text"
              value={step.title}
              onChange={(e) => update(i, { title: e.target.value })}
              placeholder={`Step ${step.order} title`}
              className="flex-1 border border-border-2 bg-bg-0 px-3 py-1.5 text-sm font-medium text-text-0 placeholder:text-text-2 focus:border-accent focus:outline-none"
            />
          </div>
          <textarea
            value={step.description}
            onChange={(e) => update(i, { description: e.target.value })}
            placeholder="What should the responder do in this step?"
            rows={2}
            className="w-full resize-none border border-border-2 bg-bg-0 px-3 py-2 text-sm text-text-0 placeholder:text-text-2 focus:border-accent focus:outline-none"
          />
        </div>
      ))}
    </div>
  );
}
