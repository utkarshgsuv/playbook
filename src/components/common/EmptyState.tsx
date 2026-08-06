import type { ReactNode } from 'react';

interface EmptyStateProps {
  title: string;
  description?: string;
  action?: ReactNode;
}

export default function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-3 border border-dashed border-border-2 px-6 py-10 text-center">
      <div className="text-sm font-medium text-text-1">{title}</div>
      {description && <div className="max-w-md text-xs text-text-2">{description}</div>}
      {action}
    </div>
  );
}
