import type { CriticalityTier } from '../../types/playbook';

interface PriorityBadgeProps {
  tier: CriticalityTier;
  size?: 'sm' | 'md';
}

const TIER_STYLES: Record<CriticalityTier, string> = {
  P1: 'text-p1 border-p1-border bg-p1-bg',
  P2: 'text-p2-ink border-p2-border bg-p2-bg',
  P3: 'text-p3-ink border-p3-border bg-p3-bg',
};

const TIER_LABEL: Record<CriticalityTier, string> = {
  P1: 'P1 · Tier 1',
  P2: 'P2 · Tier 2',
  P3: 'P3 · Tier 3',
};

export default function PriorityBadge({ tier, size = 'sm' }: PriorityBadgeProps) {
  const sizeClasses = size === 'md' ? 'px-2.5 py-1 text-sm' : 'px-1.5 py-0.5 text-xs';
  return (
    <span
      className={`inline-flex items-center rounded-xs border font-mono font-semibold uppercase tracking-wide ${sizeClasses} ${TIER_STYLES[tier]}`}
    >
      {size === 'md' ? TIER_LABEL[tier] : tier}
    </span>
  );
}
