import type { Playbook } from './playbook';

export type PlaybookDraft = Omit<Playbook, 'version' | 'lastSyncedAt'>;

export interface ResyncDiffEntry {
  fieldPath: string;
  label: string;
  previousValue: string;
  newValue: string;
}
