import { useState, type FormEvent } from 'react';

interface AppNameStepProps {
  initialValue?: string;
  onSubmit: (appName: string) => void;
}

export default function AppNameStep({ initialValue = '', onSubmit }: AppNameStepProps) {
  const [name, setName] = useState(initialValue);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (name.trim()) onSubmit(name.trim());
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto w-full max-w-2xl">
      <h1 className="mb-1.5 text-xl font-bold text-text-0">Create a new playbook</h1>
      <p className="mb-6 text-sm text-text-2">
        Enter the application name as it appears in ServiceNow. We'll pull what we can automatically — you'll fill in the rest.
      </p>

      <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wide text-text-2">Application Name</label>
      <div className="flex gap-3">
        <input
          type="text"
          autoFocus
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Trade Settlement Service"
          className="flex-1 border border-border-3 bg-bg-1 px-4 py-3 text-base text-text-0 placeholder:text-text-2 focus:border-accent focus:outline-none"
        />
        <button
          type="submit"
          disabled={!name.trim()}
          className="shrink-0 border border-accent bg-accent px-5 py-3 text-sm font-semibold text-white transition-fast hover:bg-accent/90 disabled:cursor-not-allowed disabled:border-border-2 disabled:bg-bg-2 disabled:text-text-2"
        >
          Fetch from ServiceNow
        </button>
      </div>
    </form>
  );
}
