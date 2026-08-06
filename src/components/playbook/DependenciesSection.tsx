import type { DependencyItem, DependencyType, Field } from '../../types/playbook';
import FieldTag from '../badges/FieldTag';

interface DependenciesSectionProps {
  dependencies: Field<DependencyItem>[];
}

const GROUP_ORDER: DependencyType[] = ['upstream', 'downstream', 'database', 'external-gateway'];

const GROUP_LABEL: Record<DependencyType, string> = {
  upstream: 'Upstream',
  downstream: 'Downstream',
  database: 'Database',
  'external-gateway': 'External Gateways',
};

export default function DependenciesSection({ dependencies }: DependenciesSectionProps) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {GROUP_ORDER.map((type) => {
        const items = dependencies.filter((d) => d.value.type === type);
        if (items.length === 0) return null;
        return (
          <div key={type}>
            <div className="mb-1.5 font-mono text-[11px] uppercase tracking-wide text-text-2">{GROUP_LABEL[type]}</div>
            <ul className="flex flex-col gap-1.5">
              {items.map((d) => (
                <li key={d.value.id} className="flex items-start justify-between gap-3 border border-border-1 bg-bg-2 px-3 py-2.5">
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-text-0">{d.value.name}</div>
                    {d.value.description && <div className="mt-0.5 text-xs text-text-2">{d.value.description}</div>}
                  </div>
                  <FieldTag source={d.source} className="mt-0.5 shrink-0" />
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
