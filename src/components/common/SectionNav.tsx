import { useEffect, useState, type MouseEvent } from 'react';

type SectionStatus = 'complete' | 'incomplete' | 'optional';

interface SectionNavItem {
  id: string;
  label: string;
  status?: SectionStatus;
}

interface SectionNavProps {
  sections: SectionNavItem[];
}

const STATUS_DOT: Record<SectionStatus, string> = {
  complete: 'bg-success',
  incomplete: 'bg-p2',
  optional: 'border border-border-3 bg-bg-1',
};

export default function SectionNav({ sections }: SectionNavProps) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? '');

  useEffect(() => {
    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          const topMost = visible.reduce((a, b) => (a.boundingClientRect.top < b.boundingClientRect.top ? a : b));
          setActiveId(topMost.target.id);
        }
      },
      { rootMargin: '-15% 0px -70% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  function handleClick(e: MouseEvent, id: string) {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <nav aria-label="Sections" className="flex flex-col gap-0.5">
      {sections.map((s) => (
        <a
          key={s.id}
          href={`#${s.id}`}
          onClick={(e) => handleClick(e, s.id)}
          className={`flex items-center gap-2 border-l-2 px-3 py-1.5 text-xs font-medium transition-fast ${
            activeId === s.id
              ? 'border-accent bg-accent-dim text-text-0'
              : 'border-transparent text-text-2 hover:border-border-3 hover:text-text-1'
          }`}
        >
          {s.status && <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${STATUS_DOT[s.status]}`} aria-hidden="true" />}
          <span className="min-w-0 truncate">{s.label}</span>
        </a>
      ))}
    </nav>
  );
}
