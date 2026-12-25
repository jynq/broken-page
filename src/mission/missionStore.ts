import { create } from 'zustand';
import type { FaultId } from '../faults/registry';
import type { Order } from '../shop/products';

export type RunKind = 'clean' | 'broken';
export type ShopNotice = 'wrongProduct' | 'notStarted';

export interface RunResult {
  duration: number;
  mistakes: number;
  faults: FaultId[];
}

interface MissionState {
  phase: 'ready' | 'running' | 'finished';
  attempt: number;
  startedAt: number;
  mistakes: number;
  runFaults: FaultId[];
  results: Partial<Record<RunKind, RunResult>>;
  notice: ShopNotice | null;
  start: (activeFaults: FaultId[]) => void;
  cancel: () => void;
  recordFaults: (activeFaults: FaultId[]) => void;
  countMistake: () => void;
  buy: (order: Order) => void;
  returnToShop: () => void;
}

const isMissionGoal = ({ product, mugColour }: Order) => product === 'mug' && mugColour === 'blue';

export const useMissionStore = create<MissionState>()((set) => ({
  phase: 'ready',
  attempt: 0,
  startedAt: 0,
  mistakes: 0,
  runFaults: [],
  results: {},
  notice: null,
  start: (activeFaults) =>
    set(({ attempt }) => ({
      phase: 'running',
      attempt: attempt + 1,
      startedAt: Date.now(),
      mistakes: 0,
      runFaults: activeFaults,
      notice: null,
    })),
  cancel: () => set({ phase: 'ready', mistakes: 0, notice: null }),
  recordFaults: (activeFaults) =>
    set(({ phase, runFaults }) =>
      phase === 'running' ? { runFaults: [...new Set([...runFaults, ...activeFaults])] } : {},
    ),
  countMistake: () => set(({ phase, mistakes }) => (phase === 'running' ? { mistakes: mistakes + 1 } : {})),
  buy: (order) =>
    set(({ phase, mistakes, startedAt, runFaults, results }) => {
      if (phase !== 'running') return { notice: 'notStarted' };
      if (!isMissionGoal(order)) return { notice: 'wrongProduct', mistakes: mistakes + 1 };
      const runKind: RunKind = runFaults.length > 0 ? 'broken' : 'clean';
      const result: RunResult = { duration: Date.now() - startedAt, mistakes, faults: runFaults };
      return { phase: 'finished', notice: null, results: { ...results, [runKind]: result } };
    }),
  returnToShop: () => set({ phase: 'ready', mistakes: 0 }),
}));
