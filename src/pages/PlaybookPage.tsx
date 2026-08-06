import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { usePlaybookStore } from '../context/PlaybookStoreContext';
import { useToast } from '../context/ToastContext';
import PlaybookHeader from '../components/playbook/PlaybookHeader';
import SectionNav from '../components/common/SectionNav';
import ClassificationMatrix from '../components/playbook/ClassificationMatrix';
import TriageChecklist from '../components/playbook/TriageChecklist';
import EmergencyCallout from '../components/playbook/EmergencyCallout';
import DiagnosticLinks from '../components/playbook/DiagnosticLinks';
import SopTable from '../components/playbook/SopTable';
import DependenciesSection from '../components/playbook/DependenciesSection';
import OwnershipSection from '../components/playbook/OwnershipSection';
import ResyncDiffModal from '../components/playbook/ResyncDiffModal';
import CollapsibleSection from '../components/common/CollapsibleSection';
import type { ResyncDiffEntry } from '../types/create';
import type { Playbook } from '../types/playbook';

const SECTIONS = [
  { id: 'classification', label: '1. Classification & Response' },
  { id: 'triage', label: '2. First-Response Triage' },
  { id: 'emergency', label: '3. Emergency Protocols' },
  { id: 'diagnostics', label: '4. Diagnostic Links' },
  { id: 'sop', label: '5. Remediation SOPs' },
  { id: 'dependencies', label: '6. Architecture & Dependencies' },
  { id: 'ownership', label: '7. Overview & Ownership' },
];

export default function PlaybookPage() {
  const { appId } = useParams<{ appId: string }>();
  const navigate = useNavigate();
  const { getPlaybook, addRecentlyViewed, previewResync, commitResync, triageProgress, toggleTriageStep } = usePlaybookStore();
  const { showToast } = useToast();

  const playbook = appId ? getPlaybook(appId) : undefined;
  const [resyncPreview, setResyncPreview] = useState<{ updated: Playbook; diff: ResyncDiffEntry[] } | null>(null);

  useEffect(() => {
    if (playbook) addRecentlyViewed(playbook.id);
  }, [playbook, addRecentlyViewed]);

  const hasEmergency = Boolean(playbook?.emergencyProtocols);
  const visibleSections = useMemo(
    () => (hasEmergency ? SECTIONS : SECTIONS.filter((s) => s.id !== 'emergency')),
    [hasEmergency]
  );

  if (!playbook) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-bg-0 px-6 text-center">
        <div className="text-sm text-text-1">No playbook found for "{appId}"</div>
        <button
          type="button"
          onClick={() => navigate(`/create?name=${encodeURIComponent(appId ?? '')}`)}
          className="border border-accent bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-fast hover:bg-accent/90"
        >
          Create playbook for "{appId}"
        </button>
        <Link to="/" className="text-xs text-text-2 underline transition-fast hover:text-accent-text">
          Back to search
        </Link>
      </div>
    );
  }

  const checked = triageProgress[playbook.id] ?? [];

  function handleResyncClick() {
    if (!playbook) return;
    const preview = previewResync(playbook.id);
    setResyncPreview(preview);
  }

  function handleConfirmResync() {
    if (!resyncPreview) return;
    commitResync(resyncPreview.updated);
    showToast(`Playbook re-synced — now v${resyncPreview.updated.version}`);
    setResyncPreview(null);
  }

  return (
    <div className="min-h-screen bg-bg-0">
      <PlaybookHeader playbook={playbook} onResync={handleResyncClick} />

      <div className="mx-auto flex max-w-[1400px] gap-8 px-6 py-6">
        <aside className="hidden w-56 shrink-0 lg:block">
          <div className="sticky top-[136px]">
            <SectionNav sections={visibleSections} />
          </div>
        </aside>

        <main className="min-w-0 flex-1 pb-24">
          <section id="classification" className="scroll-mt-[136px]">
            <SectionTitle
              index={1}
              title="Incident Classification & Response Matrix"
              subtitle="Confirm the priority tier and your response clock."
            />
            <ClassificationMatrix rows={playbook.classificationMatrix} />
          </section>

          <section id="triage" className="mt-10 scroll-mt-[136px]">
            <SectionTitle index={2} title="Incident Manager First-Response Triage — First 15 Mins" prominent />
            <TriageChecklist
              steps={playbook.triageSteps.value}
              checked={checked}
              onToggle={(i) => toggleTriageStep(playbook.id, i)}
            />
          </section>

          {playbook.emergencyProtocols && (
            <section id="emergency" className="mt-10 scroll-mt-[136px]">
              <SectionTitle index={3} title="Emergency / Failover Protocols" prominent />
              <div className="flex flex-col gap-4">
                {playbook.emergencyProtocols.value.map((protocol) => (
                  <EmergencyCallout key={protocol.id} protocol={protocol} />
                ))}
              </div>
            </section>
          )}

          <section id="diagnostics" className="mt-10 scroll-mt-[136px]">
            <SectionTitle index={playbook.emergencyProtocols ? 4 : 3} title="Quick Diagnostic Links & Dashboards" />
            <DiagnosticLinks links={playbook.diagnosticLinks} />
          </section>

          <section id="sop" className="mt-10 scroll-mt-[136px]">
            <SectionTitle index={playbook.emergencyProtocols ? 5 : 4} title="Standard Remediation Playbooks (SOPs)" />
            <SopTable rows={playbook.sopRows} />
          </section>

          <section id="dependencies" className="mt-10 scroll-mt-[136px]">
            <SectionTitle index={playbook.emergencyProtocols ? 6 : 5} title="Architecture & Critical Dependencies" quiet />
            <CollapsibleSection title="View upstream, downstream, database, and external gateway dependencies">
              <DependenciesSection dependencies={playbook.dependencies} />
            </CollapsibleSection>
          </section>

          <section id="ownership" className="mt-10 scroll-mt-[136px]">
            <SectionTitle index={playbook.emergencyProtocols ? 7 : 6} title="Application Overview & Ownership" quiet />
            <CollapsibleSection title="View description, owners, on-call, and support group">
              <OwnershipSection ownership={playbook.ownership} />
            </CollapsibleSection>
          </section>
        </main>
      </div>

      {resyncPreview && (
        <ResyncDiffModal
          diff={resyncPreview.diff}
          onConfirm={handleConfirmResync}
          onCancel={() => setResyncPreview(null)}
        />
      )}
    </div>
  );
}

function SectionTitle({
  index,
  title,
  subtitle,
  prominent,
  quiet,
}: {
  index: number;
  title: string;
  subtitle?: string;
  prominent?: boolean;
  quiet?: boolean;
}) {
  return (
    <div className="mb-3 flex items-start gap-3">
      <span
        className={`flex h-6 w-6 shrink-0 items-center justify-center border font-mono text-xs font-bold ${
          prominent ? 'border-accent text-accent-text' : 'border-border-3 text-text-2'
        }`}
      >
        {index}
      </span>
      <div>
        <h2 className={`font-bold leading-tight ${prominent ? 'text-xl text-text-0' : quiet ? 'text-sm text-text-1' : 'text-base text-text-0'}`}>
          {title}
        </h2>
        {subtitle && <p className="mt-0.5 text-xs text-text-2">{subtitle}</p>}
      </div>
    </div>
  );
}
