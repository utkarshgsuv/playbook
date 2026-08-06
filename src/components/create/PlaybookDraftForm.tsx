import type { ReactNode } from 'react';
import type { PlaybookDraft } from '../../types/create';
import type { ClassificationRow, CriticalityTier, DependencyItem, DependencyType, DiagnosticLink, DiagnosticSystem, SopRow } from '../../types/playbook';
import { manual } from '../../lib/fieldSource';
import FormField from './FormField';
import TriageStepsEditor from './TriageStepsEditor';
import RepeatableRowEditor from './RepeatableRowEditor';

interface PlaybookDraftFormProps {
  draft: PlaybookDraft;
  onChange: (draft: PlaybookDraft) => void;
}

function newId(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
}

const TIERS: CriticalityTier[] = ['P1', 'P2', 'P3'];
const DEP_TYPES: DependencyType[] = ['upstream', 'downstream', 'database', 'external-gateway'];
const DIAG_SYSTEMS: DiagnosticSystem[] = ['Splunk', 'CloudWatch', 'Grafana', 'Datadog', 'ServiceNow', 'PagerDuty', 'Kibana'];

const inputClass =
  'border border-border-2 bg-bg-0 px-3 py-2 text-sm text-text-0 focus:border-accent focus:outline-none transition-fast';

export default function PlaybookDraftForm({ draft, onChange }: PlaybookDraftFormProps) {
  function patchHeader(patch: Partial<PlaybookDraft['header']>) {
    onChange({ ...draft, header: { ...draft.header, ...patch } });
  }
  function patchOwnership(patch: Partial<PlaybookDraft['ownership']>) {
    onChange({ ...draft, ownership: { ...draft.ownership, ...patch } });
  }

  return (
    <div className="flex flex-col gap-6">
      <FormSection
        id="servicenow"
        index={1}
        required
        title="From ServiceNow"
        subtitle="Auto-populated from the CI record — verify accuracy, editable if ServiceNow data is stale."
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <FormField
            label="Application ID"
            source={draft.header.appId.source}
            value={draft.header.appId.value}
            onChange={(v) => patchHeader({ appId: { ...draft.header.appId, value: v } })}
          />
          <FormField
            label="Application Name"
            source={draft.header.appName.source}
            value={draft.header.appName.value}
            onChange={(v) => patchHeader({ appName: { ...draft.header.appName, value: v } })}
          />
          <FormField
            label="Hosting Platform"
            source={draft.ownership.hostingPlatform.source}
            value={draft.ownership.hostingPlatform.value}
            onChange={(v) => patchOwnership({ hostingPlatform: { ...draft.ownership.hostingPlatform, value: v } })}
          />
          <FormField
            label="Business Owner"
            source={draft.ownership.businessOwner.source}
            value={draft.ownership.businessOwner.value}
            onChange={(v) => patchOwnership({ businessOwner: { ...draft.ownership.businessOwner, value: v } })}
          />
          <FormField
            label="IT Owner"
            source={draft.ownership.itOwner.source}
            value={draft.ownership.itOwner.value}
            onChange={(v) => patchOwnership({ itOwner: { ...draft.ownership.itOwner, value: v } })}
          />
          <FormField
            label="Support Group"
            source={draft.ownership.supportGroup.source}
            value={draft.ownership.supportGroup.value}
            onChange={(v) => patchOwnership({ supportGroup: { ...draft.ownership.supportGroup, value: v } })}
          />
        </div>
      </FormSection>

      <FormSection
        id="input"
        index={2}
        required
        title="Needs Your Input"
        subtitle="An incident responder will rely on these fields directly during a live incident — get them right."
      >
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <div className="mb-1 flex items-center justify-between gap-2">
                <label className="font-mono text-[11px] uppercase tracking-wide text-text-2">Criticality Tier</label>
              </div>
              <select
                value={draft.header.criticalityTier.value}
                onChange={(e) => patchHeader({ criticalityTier: { value: e.target.value as CriticalityTier, source: 'manual' } })}
                className={`w-full ${inputClass}`}
              >
                {TIERS.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <FormField
              label="SLA Target"
              source="manual"
              value={draft.header.slaTarget.value}
              placeholder="e.g. 99.9%"
              onChange={(v) => patchHeader({ slaTarget: { value: v, source: 'manual' } })}
            />
            <FormField
              label="RTO"
              source={draft.header.rto.source}
              value={draft.header.rto.value}
              placeholder="e.g. 15 min"
              onChange={(v) => patchHeader({ rto: { ...draft.header.rto, value: v } })}
            />
            <FormField
              label="RPO"
              source={draft.header.rpo.source}
              value={draft.header.rpo.value}
              placeholder="e.g. 0 min"
              onChange={(v) => patchHeader({ rpo: { ...draft.header.rpo, value: v } })}
            />
            <FormField
              label="On-Call Team"
              source={draft.ownership.onCallTeam.source}
              value={draft.ownership.onCallTeam.value}
              placeholder="e.g. Payments Platform SRE"
              onChange={(v) => patchOwnership({ onCallTeam: { ...draft.ownership.onCallTeam, value: v } })}
            />
            <FormField
              label="On-Call Contact"
              source={draft.ownership.onCallContact.source}
              value={draft.ownership.onCallContact.value}
              placeholder="Phone / Slack / PagerDuty"
              onChange={(v) => patchOwnership({ onCallContact: { ...draft.ownership.onCallContact, value: v } })}
            />
          </div>

          <FormField
            label="Description"
            source={draft.ownership.description.source}
            value={draft.ownership.description.value}
            placeholder="What does this application do, and what's the blast radius if it's down?"
            multiline
            onChange={(v) => patchOwnership({ description: { ...draft.ownership.description, value: v } })}
          />
        </div>
      </FormSection>

      <FormSection
        id="classification"
        index={3}
        required
        title="Incident Classification & Response Matrix"
        subtitle="Define P1/P2/P3 criteria, ACK SLA, and escalation path. At least one tier row is required."
      >
        <RepeatableRowEditor<ClassificationRow>
          rows={draft.classificationMatrix.map((f) => f.value)}
          onChange={(rows) => onChange({ ...draft, classificationMatrix: rows.map((r) => manual(r)) })}
          newRow={() => ({ tier: 'P3', criteria: '', ackSlaMinutes: 15, commCadence: '', escalationPath: '' })}
          addLabel="Add tier row"
          emptyLabel="No classification rows yet — add P1 criteria at minimum."
          renderRow={(row, update) => (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <select
                value={row.tier}
                onChange={(e) => update({ tier: e.target.value as CriticalityTier })}
                className={inputClass}
              >
                {TIERS.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
              <input
                type="number"
                value={row.ackSlaMinutes}
                onChange={(e) => update({ ackSlaMinutes: Number(e.target.value) })}
                placeholder="ACK SLA (min)"
                className={inputClass}
              />
              <input
                type="text"
                value={row.criteria}
                onChange={(e) => update({ criteria: e.target.value })}
                placeholder="Criteria"
                className={`sm:col-span-2 ${inputClass}`}
              />
              <input
                type="text"
                value={row.commCadence}
                onChange={(e) => update({ commCadence: e.target.value })}
                placeholder="Comm cadence"
                className={inputClass}
              />
              <input
                type="text"
                value={row.escalationPath}
                onChange={(e) => update({ escalationPath: e.target.value })}
                placeholder="Escalation path"
                className={inputClass}
              />
            </div>
          )}
        />
      </FormSection>

      <FormSection
        id="triage"
        index={4}
        required
        title="First-Response Triage — First 15 Mins"
        subtitle="The exact steps a responder follows before the incident bridge kicks in. All 3 steps are required."
      >
        <TriageStepsEditor
          steps={draft.triageSteps.value}
          onChange={(steps) => onChange({ ...draft, triageSteps: manual(steps) })}
        />
      </FormSection>

      <FormSection
        id="diagnostics"
        index={5}
        title="Quick Diagnostic Links & Dashboards"
        subtitle="Splunk, CloudWatch, Grafana — anywhere a responder needs to look first. Optional but recommended."
      >
        <RepeatableRowEditor<DiagnosticLink>
          rows={draft.diagnosticLinks.map((f) => f.value)}
          onChange={(rows) => onChange({ ...draft, diagnosticLinks: rows.map((r) => manual(r)) })}
          newRow={() => ({ id: newId('dl'), label: '', url: '', system: 'Grafana' })}
          addLabel="Add diagnostic link"
          emptyLabel="No diagnostic links yet."
          renderRow={(row, update) => (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <select
                value={row.system}
                onChange={(e) => update({ system: e.target.value as DiagnosticSystem })}
                className={inputClass}
              >
                {DIAG_SYSTEMS.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              <input
                type="text"
                value={row.label}
                onChange={(e) => update({ label: e.target.value })}
                placeholder="Label"
                className={inputClass}
              />
              <input
                type="text"
                value={row.url}
                onChange={(e) => update({ url: e.target.value })}
                placeholder="https://…"
                className={`font-mono text-xs ${inputClass}`}
              />
            </div>
          )}
        />
      </FormSection>

      <FormSection
        id="sop"
        index={6}
        title="Standard Remediation Playbooks (SOPs)"
        subtitle="Known failure scenarios, root causes, and mitigation actions. Optional but recommended."
      >
        <RepeatableRowEditor<SopRow>
          rows={draft.sopRows.map((f) => f.value)}
          onChange={(rows) => onChange({ ...draft, sopRows: rows.map((r) => manual(r)) })}
          newRow={() => ({ id: newId('sop'), failureScenario: '', rootCause: '', mitigationAction: '' })}
          addLabel="Add SOP row"
          emptyLabel="No SOP rows yet."
          renderRow={(row, update) => (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <input
                type="text"
                value={row.failureScenario}
                onChange={(e) => update({ failureScenario: e.target.value })}
                placeholder="Failure scenario"
                className={inputClass}
              />
              <input
                type="text"
                value={row.rootCause}
                onChange={(e) => update({ rootCause: e.target.value })}
                placeholder="Root cause"
                className={inputClass}
              />
              <input
                type="text"
                value={row.mitigationAction}
                onChange={(e) => update({ mitigationAction: e.target.value })}
                placeholder="Mitigation action"
                className={`font-mono text-xs ${inputClass}`}
              />
            </div>
          )}
        />
      </FormSection>

      <FormSection
        id="dependencies"
        index={7}
        title="Architecture & Critical Dependencies"
        subtitle="Upstream, downstream, database, and external gateway dependencies. Optional but recommended."
      >
        <RepeatableRowEditor<DependencyItem>
          rows={draft.dependencies.map((f) => f.value)}
          onChange={(rows) => onChange({ ...draft, dependencies: rows.map((r) => manual(r)) })}
          newRow={() => ({ id: newId('dep'), name: '', type: 'upstream', description: '' })}
          addLabel="Add dependency"
          emptyLabel="No dependencies listed yet."
          renderRow={(row, update) => (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <select
                value={row.type}
                onChange={(e) => update({ type: e.target.value as DependencyType })}
                className={inputClass}
              >
                {DEP_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
              <input
                type="text"
                value={row.name}
                onChange={(e) => update({ name: e.target.value })}
                placeholder="Name"
                className={inputClass}
              />
              <input
                type="text"
                value={row.description ?? ''}
                onChange={(e) => update({ description: e.target.value })}
                placeholder="Description"
                className={inputClass}
              />
            </div>
          )}
        />
      </FormSection>
    </div>
  );
}

function FormSection({
  id,
  index,
  title,
  subtitle,
  required,
  children,
}: {
  id: string;
  index: number;
  title: string;
  subtitle: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-[136px] border border-border-2 bg-bg-1">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border-1 px-6 py-4">
        <div className="flex items-start gap-3">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-border-3 font-mono text-xs font-bold text-text-2">
            {index}
          </span>
          <div>
            <h2 className="text-base font-bold leading-tight text-text-0">{title}</h2>
            <p className="mt-0.5 text-xs text-text-2">{subtitle}</p>
          </div>
        </div>
        <span
          className={`shrink-0 border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide ${
            required ? 'border-p2-border bg-p2-bg text-p2-ink' : 'border-border-2 bg-bg-2 text-text-2'
          }`}
        >
          {required ? 'Required' : 'Optional'}
        </span>
      </div>
      <div className="px-6 py-6">{children}</div>
    </section>
  );
}
