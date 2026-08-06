import type { EmergencyProtocol } from '../../types/playbook';
import CopyableCommand from '../common/CopyableCommand';

interface EmergencyCalloutProps {
  protocol: EmergencyProtocol;
}

function WarningIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 1.5 15 14H1L8 1.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M8 6v3.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="8" cy="11.6" r="0.75" fill="currentColor" />
    </svg>
  );
}

export default function EmergencyCallout({ protocol }: EmergencyCalloutProps) {
  return (
    <div className="border border-p1-border bg-p1-bg">
      <div className="flex items-start gap-3 px-4 pt-4">
        <span className="mt-0.5 shrink-0 text-p1">
          <WarningIcon />
        </span>
        <div className="min-w-0">
          <div className="text-base font-bold uppercase tracking-wide text-p1">{protocol.title}</div>
          <div className="mt-1 text-sm leading-relaxed text-text-0">{protocol.description}</div>
        </div>
      </div>

      <div className="px-4 pb-4 pt-3">
        <CopyableCommand command={protocol.command} />
      </div>

      {protocol.warning && (
        <div className="border-t border-p1-border px-4 py-3 text-xs leading-relaxed text-text-1">
          <span className="font-semibold text-p1">Warning: </span>
          {protocol.warning}
        </div>
      )}
    </div>
  );
}
