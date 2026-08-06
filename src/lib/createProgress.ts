import type { PlaybookDraft } from '../types/create';

export interface CreateSectionStatus {
  id: string;
  label: string;
  required: boolean;
  complete: boolean;
}

export function getCreateSections(draft: PlaybookDraft): CreateSectionStatus[] {
  const inputComplete =
    draft.ownership.onCallTeam.value.trim() !== '' &&
    draft.ownership.onCallContact.value.trim() !== '' &&
    draft.ownership.description.value.trim() !== '';

  const triageComplete =
    draft.triageSteps.value.length > 0 &&
    draft.triageSteps.value.every((s) => s.title.trim() !== '' && s.description.trim() !== '');

  return [
    { id: 'servicenow', label: 'From ServiceNow', required: true, complete: true },
    { id: 'input', label: 'Needs Your Input', required: true, complete: inputComplete },
    { id: 'classification', label: 'Classification Matrix', required: true, complete: draft.classificationMatrix.length > 0 },
    { id: 'triage', label: 'First-Response Triage', required: true, complete: triageComplete },
    { id: 'diagnostics', label: 'Diagnostic Links', required: false, complete: draft.diagnosticLinks.length > 0 },
    { id: 'sop', label: 'Remediation SOPs', required: false, complete: draft.sopRows.length > 0 },
    { id: 'dependencies', label: 'Dependencies', required: false, complete: draft.dependencies.length > 0 },
  ];
}
