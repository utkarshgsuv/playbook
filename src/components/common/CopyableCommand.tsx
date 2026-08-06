import CopyIconButton from './CopyIconButton';

interface CopyableCommandProps {
  command: string;
  label?: string;
}

export default function CopyableCommand({ command, label }: CopyableCommandProps) {
  return (
    <div className="border border-border-2 bg-bg-0">
      {label && (
        <div className="border-b border-border-1 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wide text-text-2">
          {label}
        </div>
      )}
      <div className="flex items-center justify-between gap-3 px-3 py-2.5">
        <code className="overflow-x-auto whitespace-pre font-mono text-[13px] text-text-0">{command}</code>
        <div className="shrink-0">
          <CopyIconButton text={command} />
        </div>
      </div>
    </div>
  );
}
