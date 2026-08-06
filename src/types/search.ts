import type { CriticalityTier } from './playbook';

export interface SearchResultItem {
  id: string;
  name: string;
  tier: CriticalityTier;
  oneLiner: string;
}
