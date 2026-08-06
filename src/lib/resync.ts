import type { Playbook } from '../types/playbook';
import type { ResyncDiffEntry } from '../types/create';

const SNOW_DRIFT_POOL: Array<{ label: string; path: keyof Playbook['ownership']; next: string }> = [
  { label: 'Hosting Platform', path: 'hostingPlatform', next: 'AWS EKS (ap-south-1 / us-west-2)' },
  { label: 'Business Owner', path: 'businessOwner', next: 'Priya Nair, VP Platform Engineering' },
  { label: 'Support Group', path: 'supportGroup', next: 'ITM-L2-CoreBanking' },
];

export function simulateResync(playbook: Playbook): { updated: Playbook; diff: ResyncDiffEntry[] } {
  const diff: ResyncDiffEntry[] = [];
  const updatedOwnership = { ...playbook.ownership };

  for (const drift of SNOW_DRIFT_POOL) {
    const current = updatedOwnership[drift.path];
    if (current.source !== 'auto') continue;
    if (current.value === drift.next) continue;

    diff.push({
      fieldPath: `ownership.${drift.path}`,
      label: drift.label,
      previousValue: current.value,
      newValue: drift.next,
    });

    updatedOwnership[drift.path] = { value: drift.next, source: 'auto' };
  }

  const updated: Playbook = {
    ...playbook,
    ownership: updatedOwnership,
    version: playbook.version + 1,
    lastSyncedAt: new Date().toISOString(),
  };

  return { updated, diff };
}
