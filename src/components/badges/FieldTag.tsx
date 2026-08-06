import type { FieldSource } from '../../types/playbook';

interface FieldTagProps {
  source: FieldSource;
  className?: string;
}

function SyncIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 16 16" fill="none" aria-hidden="true">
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

function PencilIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M11.3 2.3a1.4 1.4 0 0 1 2 2L4.7 12.9l-2.7.7.7-2.7L11.3 2.3Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function FieldTag({ source, className = '' }: FieldTagProps) {
  const isAuto = source === 'auto';
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-xs border px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wide ${
        isAuto ? 'border-accent-text/30 bg-accent-dim text-accent-text' : 'border-border-3 bg-bg-3 text-text-1'
      } ${className}`}
      title={isAuto ? 'Synced automatically from ServiceNow' : 'Entered manually by app owner'}
    >
      {isAuto ? <SyncIcon /> : <PencilIcon />}
      {isAuto ? 'Auto' : 'Manual'}
    </span>
  );
}
