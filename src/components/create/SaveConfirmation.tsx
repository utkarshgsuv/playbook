interface SaveConfirmationProps {
  appName: string;
  version: number;
  timestamp: string;
}

export default function SaveConfirmation({ appName, version, timestamp }: SaveConfirmationProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-bg-0 px-6 text-center animate-fade-in">
      <div className="flex h-14 w-14 items-center justify-center border border-success bg-success-bg text-success">
        <svg width="26" height="26" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M3.5 8.5 6.5 11.5 12.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div>
        <div className="text-lg font-bold text-text-0">Playbook created — v{version}</div>
        <div className="mt-1 text-sm text-text-2">{appName} · {new Date(timestamp).toLocaleString()}</div>
      </div>
      <div className="text-xs text-text-2">Redirecting to playbook…</div>
    </div>
  );
}
