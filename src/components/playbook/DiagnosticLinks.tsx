import type { DiagnosticLink, Field } from '../../types/playbook';
import FieldTag from '../badges/FieldTag';

interface DiagnosticLinksProps {
  links: Field<DiagnosticLink>[];
}

function ExternalLinkIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M6.5 4H4a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1V9.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M9.5 2.5H13.5V6.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 9 13.2 2.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export default function DiagnosticLinks({ links }: DiagnosticLinksProps) {
  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
      {links.map((l) => (
        <a
          key={l.value.id}
          href={l.value.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-3 border border-border-2 bg-bg-2 px-3.5 py-3 transition-fast hover:border-accent/60 hover:bg-bg-3"
        >
          <div className="min-w-0">
            <div className="font-mono text-[10px] uppercase tracking-wide text-text-2">{l.value.system}</div>
            <div className="truncate text-sm font-medium text-text-0">{l.value.label}</div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <FieldTag source={l.source} />
            <span className="text-text-2">
              <ExternalLinkIcon />
            </span>
          </div>
        </a>
      ))}
    </div>
  );
}
