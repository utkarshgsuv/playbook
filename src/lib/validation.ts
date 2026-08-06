import type { PlaybookDraft } from '../types/create';

export interface MissingField {
  path: string;
  label: string;
}

export function getMissingCriticalFields(draft: PlaybookDraft): MissingField[] {
  const missing: MissingField[] = [];

  if (!draft.header.appName.value.trim()) {
    missing.push({ path: 'header.appName', label: 'Application name' });
  }
  if (!draft.ownership.onCallTeam.value.trim()) {
    missing.push({ path: 'ownership.onCallTeam', label: 'On-call team' });
  }
  if (!draft.ownership.onCallContact.value.trim()) {
    missing.push({ path: 'ownership.onCallContact', label: 'On-call contact' });
  }
  if (draft.classificationMatrix.length === 0) {
    missing.push({ path: 'classificationMatrix', label: 'P1 criteria (Incident Classification & Response Matrix)' });
  }
  if (
    draft.triageSteps.value.length === 0 ||
    draft.triageSteps.value.some((s) => !s.title.trim() || !s.description.trim())
  ) {
    missing.push({ path: 'triageSteps', label: 'First-response triage steps' });
  }

  return missing;
}
