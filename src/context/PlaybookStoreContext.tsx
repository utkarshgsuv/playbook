import { createContext, useContext, useMemo, useReducer, useRef, type ReactNode } from 'react';
import type { Playbook } from '../types/playbook';
import type { PlaybookDraft, ResyncDiffEntry } from '../types/create';
import { mockPlaybooks } from '../data/playbooks';
import { readSession, writeSession } from '../lib/storage';
import { slugify, generateAppId } from '../lib/id';
import { simulateResync } from '../lib/resync';

const PLAYBOOKS_KEY = 'ira.playbooks.v1';
const RECENTLY_VIEWED_KEY = 'ira.recentlyViewed.v1';
const TRIAGE_PROGRESS_KEY = 'ira.triageProgress.v1';
const MAX_RECENTLY_VIEWED = 5;

interface StoreState {
  playbooksById: Record<string, Playbook>;
  recentlyViewed: string[];
  triageProgress: Record<string, boolean[]>;
}

type StoreAction =
  | { type: 'ADD_RECENTLY_VIEWED'; id: string }
  | { type: 'SET_PLAYBOOK'; playbook: Playbook }
  | { type: 'TOGGLE_TRIAGE_STEP'; playbookId: string; index: number };

function buildInitialState(): StoreState {
  const seeded: Record<string, Playbook> = {};
  for (const p of mockPlaybooks) seeded[p.id] = p;

  const storedOverrides = readSession<Record<string, Playbook>>(PLAYBOOKS_KEY, {});
  const playbooksById = { ...seeded, ...storedOverrides };

  const recentlyViewed = readSession<string[]>(RECENTLY_VIEWED_KEY, []);
  const triageProgress = readSession<Record<string, boolean[]>>(TRIAGE_PROGRESS_KEY, {});

  return { playbooksById, recentlyViewed, triageProgress };
}

function reducer(state: StoreState, action: StoreAction): StoreState {
  switch (action.type) {
    case 'ADD_RECENTLY_VIEWED': {
      if (state.recentlyViewed[0] === action.id) return state;
      const withoutDup = state.recentlyViewed.filter((id) => id !== action.id);
      const recentlyViewed = [action.id, ...withoutDup].slice(0, MAX_RECENTLY_VIEWED);
      writeSession(RECENTLY_VIEWED_KEY, recentlyViewed);
      return { ...state, recentlyViewed };
    }
    case 'SET_PLAYBOOK': {
      const playbooksById = { ...state.playbooksById, [action.playbook.id]: action.playbook };
      writeSession(PLAYBOOKS_KEY, diffFromSeed(playbooksById));
      return { ...state, playbooksById };
    }
    case 'TOGGLE_TRIAGE_STEP': {
      const existing = state.triageProgress[action.playbookId] ?? [];
      const next = [...existing];
      next[action.index] = !next[action.index];
      const triageProgress = { ...state.triageProgress, [action.playbookId]: next };
      writeSession(TRIAGE_PROGRESS_KEY, triageProgress);
      return { ...state, triageProgress };
    }
    default:
      return state;
  }
}

function diffFromSeed(playbooksById: Record<string, Playbook>): Record<string, Playbook> {
  const seededIds = new Set(mockPlaybooks.map((p) => p.id));
  const out: Record<string, Playbook> = {};
  for (const [id, playbook] of Object.entries(playbooksById)) {
    const seed = mockPlaybooks.find((p) => p.id === id);
    if (!seed || seed.version !== playbook.version || !seededIds.has(id)) {
      out[id] = playbook;
    }
  }
  return out;
}

interface PlaybookStoreValue {
  playbooksById: Record<string, Playbook>;
  recentlyViewed: string[];
  triageProgress: Record<string, boolean[]>;
  getPlaybook: (id: string) => Playbook | undefined;
  addRecentlyViewed: (id: string) => void;
  createPlaybook: (draft: PlaybookDraft) => string;
  previewResync: (id: string) => { updated: Playbook; diff: ResyncDiffEntry[] } | null;
  commitResync: (playbook: Playbook) => void;
  toggleTriageStep: (playbookId: string, index: number) => void;
}

const PlaybookStoreContext = createContext<PlaybookStoreValue | null>(null);

export function PlaybookStoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, buildInitialState);
  const stateRef = useRef(state);
  stateRef.current = state;

  const value = useMemo<PlaybookStoreValue>(
    () => ({
      playbooksById: state.playbooksById,
      recentlyViewed: state.recentlyViewed,
      triageProgress: state.triageProgress,

      getPlaybook: (id) => stateRef.current.playbooksById[id],

      addRecentlyViewed: (id) => dispatch({ type: 'ADD_RECENTLY_VIEWED', id }),

      createPlaybook: (draft) => {
        const existingIds = new Set(Object.keys(stateRef.current.playbooksById));
        let id = slugify(draft.header.appName.value);
        if (existingIds.has(id)) {
          id = `${id}-${generateAppId().toLowerCase()}`;
        }
        const playbook: Playbook = {
          ...draft,
          id,
          version: 1,
          lastSyncedAt: new Date().toISOString(),
        };
        dispatch({ type: 'SET_PLAYBOOK', playbook });
        return id;
      },

      previewResync: (id) => {
        const current = stateRef.current.playbooksById[id];
        if (!current) return null;
        return simulateResync(current);
      },

      commitResync: (playbook) => dispatch({ type: 'SET_PLAYBOOK', playbook }),

      toggleTriageStep: (playbookId, index) => dispatch({ type: 'TOGGLE_TRIAGE_STEP', playbookId, index }),
    }),
    [state]
  );

  return <PlaybookStoreContext.Provider value={value}>{children}</PlaybookStoreContext.Provider>;
}

export function usePlaybookStore(): PlaybookStoreValue {
  const ctx = useContext(PlaybookStoreContext);
  if (!ctx) throw new Error('usePlaybookStore must be used within PlaybookStoreProvider');
  return ctx;
}
