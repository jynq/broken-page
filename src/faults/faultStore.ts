import { create } from 'zustand';
import { faultIds, type FaultId } from './registry';

interface FaultState {
  activeFaults: FaultId[];
  setFaults: (faults: FaultId[]) => void;
  toggleFault: (fault: FaultId) => void;
  breakAll: () => void;
  repairAll: () => void;
}

export const useFaultStore = create<FaultState>()((set) => ({
  activeFaults: [],
  setFaults: (activeFaults) => set({ activeFaults }),
  toggleFault: (fault) =>
    set(({ activeFaults }) => ({
      activeFaults: activeFaults.includes(fault)
        ? activeFaults.filter((activeFault) => activeFault !== fault)
        : [...activeFaults, fault],
    })),
  breakAll: () => set({ activeFaults: [...faultIds] }),
  repairAll: () => set({ activeFaults: [] }),
}));
