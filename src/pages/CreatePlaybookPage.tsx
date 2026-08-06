import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { usePlaybookStore } from '../context/PlaybookStoreContext';
import type { PlaybookDraft } from '../types/create';
import { fetchFromServiceNow } from '../lib/mockServiceNow';
import { getMissingCriticalFields } from '../lib/validation';
import { getCreateSections } from '../lib/createProgress';
import AppNameStep from '../components/create/AppNameStep';
import SkeletonFetching from '../components/create/SkeletonFetching';
import PlaybookDraftForm from '../components/create/PlaybookDraftForm';
import MissingFieldsNudge from '../components/create/MissingFieldsNudge';
import SaveConfirmation from '../components/create/SaveConfirmation';
import CreateSubHeader from '../components/create/CreateSubHeader';
import SectionNav from '../components/common/SectionNav';

type Phase = 'input' | 'fetching' | 'form' | 'saved';

const FETCH_DELAY_MS = 1200;
const REDIRECT_DELAY_MS = 1400;

export default function CreatePlaybookPage() {
  const [searchParams] = useSearchParams();
  const prefillName = searchParams.get('name') ?? '';
  const navigate = useNavigate();
  const { createPlaybook } = usePlaybookStore();

  const [phase, setPhase] = useState<Phase>('input');
  const [appName, setAppName] = useState(prefillName);
  const [draft, setDraft] = useState<PlaybookDraft | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);
  const [savedVersion, setSavedVersion] = useState(1);
  const [savedAt, setSavedAt] = useState('');
  const [showValidation, setShowValidation] = useState(false);

  function handleFetch(name: string) {
    setAppName(name);
    setPhase('fetching');
  }

  useEffect(() => {
    if (phase !== 'fetching') return;
    const timer = window.setTimeout(() => {
      setDraft(fetchFromServiceNow(appName));
      setPhase('form');
    }, FETCH_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [phase, appName]);

  useEffect(() => {
    if (phase !== 'saved' || !savedId) return;
    const timer = window.setTimeout(() => navigate(`/playbook/${savedId}`), REDIRECT_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [phase, savedId, navigate]);

  const missing = draft ? getMissingCriticalFields(draft) : [];
  const sections = useMemo(() => (draft ? getCreateSections(draft) : []), [draft]);
  const requiredSections = sections.filter((s) => s.required);
  const requiredDone = requiredSections.filter((s) => s.complete).length;

  function handleSave() {
    if (!draft) return;
    if (missing.length > 0) {
      setShowValidation(true);
      return;
    }
    const id = createPlaybook({ ...draft, oneLiner: draft.ownership.description.value.slice(0, 140) || draft.header.appName.value });
    setSavedId(id);
    setSavedVersion(1);
    setSavedAt(new Date().toISOString());
    setPhase('saved');
  }

  if (phase === 'saved' && savedId) {
    return <SaveConfirmation appName={appName} version={savedVersion} timestamp={savedAt} />;
  }

  if (phase === 'input' || phase === 'fetching') {
    return (
      <div className="min-h-screen bg-bg-0">
        <div className="mx-auto max-w-3xl px-6 py-16">
          {phase === 'input' && <AppNameStep initialValue={prefillName} onSubmit={handleFetch} />}
          {phase === 'fetching' && <SkeletonFetching appName={appName} />}
        </div>
      </div>
    );
  }

  if (!draft) return null;

  return (
    <div className="min-h-screen bg-bg-0">
      <CreateSubHeader appName={draft.header.appName.value} requiredTotal={requiredSections.length} requiredDone={requiredDone} />

      <div className="mx-auto flex max-w-[1400px] gap-8 px-6 py-6">
        <aside className="hidden w-56 shrink-0 lg:block">
          <div className="sticky top-[136px] flex flex-col gap-4">
            <SectionNav
              sections={sections.map((s) => ({
                id: s.id,
                label: s.label,
                status: s.complete ? 'complete' : s.required ? 'incomplete' : 'optional',
              }))}
            />
          </div>
        </aside>

        <main className="min-w-0 flex-1 pb-32">
          <PlaybookDraftForm draft={draft} onChange={setDraft} />
        </main>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border-2 bg-bg-1">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-3 px-6 py-4">
          {showValidation && <MissingFieldsNudge missing={missing} />}
          <div className="flex items-center justify-between gap-4">
            <div className="text-xs text-text-2">
              {missing.length > 0 ? `${missing.length} required field(s) remaining` : 'All required fields complete'}
            </div>
            <button
              type="button"
              onClick={handleSave}
              className="border border-accent bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-fast hover:bg-accent/90"
            >
              Save Playbook
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
