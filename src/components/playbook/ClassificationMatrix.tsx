import type { ClassificationRow, CriticalityTier } from '../../types/playbook';
import type { Field } from '../../types/playbook';
import PriorityBadge from '../badges/PriorityBadge';
import FieldTag from '../badges/FieldTag';

interface ClassificationMatrixProps {
  rows: Field<ClassificationRow>[];
}

const ROW_ACCENT: Record<CriticalityTier, string> = {
  P1: 'border-l-p1',
  P2: 'border-l-p2',
  P3: 'border-l-p3',
};

export default function ClassificationMatrix({ rows }: ClassificationMatrixProps) {
  return (
    <div className="overflow-x-auto border border-border-2">
      <table className="w-full min-w-[720px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-border-2 bg-bg-1 text-left font-mono text-[11px] uppercase tracking-wide text-text-2">
            <th className="px-4 py-2.5 font-medium">Tier</th>
            <th className="px-4 py-2.5 font-medium">Criteria</th>
            <th className="px-4 py-2.5 font-medium text-right">ACK SLA</th>
            <th className="px-4 py-2.5 font-medium">Comm Cadence</th>
            <th className="px-4 py-2.5 font-medium">Escalation Path</th>
            <th className="w-8 px-3 py-2.5" />
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr
              key={r.value.tier}
              className={`border-l-4 ${ROW_ACCENT[r.value.tier]} ${i % 2 === 0 ? 'bg-bg-1' : 'bg-bg-0'} border-b border-border-1 align-top`}
            >
              <td className="px-4 py-3">
                <PriorityBadge tier={r.value.tier} />
              </td>
              <td className="px-4 py-3 text-text-0">{r.value.criteria}</td>
              <td className="px-4 py-3 text-right font-mono font-semibold text-text-0">{r.value.ackSlaMinutes}m</td>
              <td className="px-4 py-3 text-text-1">{r.value.commCadence}</td>
              <td className="px-4 py-3 text-text-1">{r.value.escalationPath}</td>
              <td className="px-3 py-3">
                <FieldTag source={r.source} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
