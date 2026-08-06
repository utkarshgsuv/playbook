import type { Playbook } from '../types/playbook';
import type { SearchResultItem } from '../types/search';

export function toSearchResultItem(playbook: Playbook): SearchResultItem {
  return {
    id: playbook.id,
    name: playbook.header.appName.value,
    tier: playbook.header.criticalityTier.value,
    oneLiner: playbook.oneLiner,
  };
}

export function filterPlaybooks(query: string, playbooks: Playbook[]): SearchResultItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  return playbooks
    .filter((p) => {
      const haystack = [
        p.header.appName.value,
        p.header.appId.value,
        p.oneLiner,
        p.ownership.supportGroup.value,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    })
    .map(toSearchResultItem);
}
