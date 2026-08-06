import type { Field } from '../../types/playbook';
import FieldTag from '../badges/FieldTag';
import CopyIconButton from '../common/CopyIconButton';

interface QuickContactProps {
  label: string;
  team: Field<string>;
  contact: Field<string>;
}

export default function QuickContact({ label, team, contact }: QuickContactProps) {
  return (
    <div className="border border-border-2 bg-bg-2 px-3.5 py-3">
      <div className="flex items-center justify-between gap-2">
        <div className="font-mono text-[11px] uppercase tracking-wide text-text-2">{label}</div>
        <FieldTag source={team.source} />
      </div>
      <div className="mt-1 text-sm font-semibold text-text-0">{team.value}</div>
      <div className="mt-2 flex items-center justify-between gap-3 border-t border-border-1 pt-2">
        <span className="min-w-0 truncate text-xs text-text-1">{contact.value}</span>
        <CopyIconButton text={contact.value} label="Copy contact" />
      </div>
    </div>
  );
}
