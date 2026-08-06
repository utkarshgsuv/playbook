import type { OwnershipInfo } from '../../types/playbook';
import FieldTag from '../badges/FieldTag';
import CopyIconButton from '../common/CopyIconButton';
import QuickContact from './QuickContact';

interface OwnershipSectionProps {
  ownership: OwnershipInfo;
}

function OwnerRow({ label, value, source }: { label: string; value: string; source: 'auto' | 'manual' }) {
  return (
    <div className="flex items-start justify-between gap-3 border border-border-1 bg-bg-2 px-3.5 py-2.5">
      <div className="min-w-0">
        <div className="font-mono text-[11px] uppercase tracking-wide text-text-2">{label}</div>
        <div className="mt-0.5 text-sm text-text-0">{value}</div>
      </div>
      <FieldTag source={source} className="mt-0.5 shrink-0" />
    </div>
  );
}

export default function OwnershipSection({ ownership }: OwnershipSectionProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="border border-border-1 bg-bg-2 px-3.5 py-3">
        <div className="flex items-center justify-between gap-2">
          <div className="font-mono text-[11px] uppercase tracking-wide text-text-2">Description</div>
          <FieldTag source={ownership.description.source} />
        </div>
        <div className="mt-1 text-sm leading-relaxed text-text-0">{ownership.description.value}</div>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <OwnerRow label="Business Owner" value={ownership.businessOwner.value} source={ownership.businessOwner.source} />
        <OwnerRow label="IT Owner" value={ownership.itOwner.value} source={ownership.itOwner.source} />
        <OwnerRow label="Hosting Platform" value={ownership.hostingPlatform.value} source={ownership.hostingPlatform.source} />
        <div className="flex items-start justify-between gap-3 border border-border-1 bg-bg-2 px-3.5 py-2.5">
          <div className="min-w-0">
            <div className="font-mono text-[11px] uppercase tracking-wide text-text-2">Support Group</div>
            <div className="mt-0.5 text-sm text-text-0">{ownership.supportGroup.value}</div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <FieldTag source={ownership.supportGroup.source} />
            <CopyIconButton text={ownership.supportGroup.value} />
          </div>
        </div>
      </div>

      <QuickContact label="On-Call Team" team={ownership.onCallTeam} contact={ownership.onCallContact} />
    </div>
  );
}
