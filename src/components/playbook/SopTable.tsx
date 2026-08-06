import { useMemo, useState } from 'react';
import type { SopRow, Field } from '../../types/playbook';
import FieldTag from '../badges/FieldTag';
import EmptyState from '../common/EmptyState';

interface SopTableProps {
  rows: Field<SopRow>[];
}

export default function SopTable({ rows }: SopTableProps) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((r) =>
      [r.value.failureScenario, r.value.rootCause, r.value.mitigationAction].join(' ').toLowerCase().includes(q)
    );
  }, [rows, query]);

  return (
    <div>
      <div className="mb-3 flex items-center gap-2 border border-border-2 bg-bg-1 px-3 py-2">
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="shrink-0 text-text-2" aria-hidden="true">
          <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.4" />
          <path d="m13 13-2.7-2.7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter by scenario, root cause, or action…"
          className="w-full bg-transparent text-sm text-text-0 placeholder:text-text-2 focus:outline-none"
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No matching remediation entries" description={`No SOP rows match "${query}".`} />
      ) : (
        <div className="overflow-x-auto border border-border-2">
          <table className="w-full min-w-[760px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border-2 bg-bg-1 text-left font-mono text-[11px] uppercase tracking-wide text-text-2">
                <th className="w-1/4 px-4 py-2.5 font-medium">Failure Scenario</th>
                <th className="w-1/4 px-4 py-2.5 font-medium">Root Cause</th>
                <th className="px-4 py-2.5 font-medium">Mitigation Action</th>
                <th className="w-8 px-3 py-2.5" />
              </tr>
            </thead>
            <tbody>
              {filtered.map((r, i) => (
                <tr key={r.value.id} className={`${i % 2 === 0 ? 'bg-bg-1' : 'bg-bg-0'} border-b border-border-1 align-top`}>
                  <td className="px-4 py-3 font-medium text-text-0">{r.value.failureScenario}</td>
                  <td className="px-4 py-3 text-text-1">{r.value.rootCause}</td>
                  <td className="px-4 py-3 font-mono text-[13px] leading-relaxed text-text-1">{r.value.mitigationAction}</td>
                  <td className="px-3 py-3">
                    <FieldTag source={r.source} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
