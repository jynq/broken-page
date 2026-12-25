import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useMissionStore } from './missionStore';

const mission = () => useMissionStore.getState();
const blueMug = { product: 'mug', mugColour: 'blue' } as const;
const whiteMug = { product: 'mug', mugColour: 'white' } as const;

describe('mission', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('measures a clean run', () => {
    mission().start([]);
    vi.advanceTimersByTime(4200);
    mission().buy(blueMug);
    expect(mission().phase).toBe('finished');
    expect(mission().results).toEqual({ clean: { duration: 4200, mistakes: 0, faults: [] } });
  });

  it('counts a wrong product as a mistake and keeps running', () => {
    mission().start([]);
    mission().buy(whiteMug);
    expect(mission()).toMatchObject({ phase: 'running', mistakes: 1, notice: 'wrongProduct' });
  });

  it('treats a run as broken when a fault was on at any moment', () => {
    mission().start([]);
    mission().recordFaults(['pale-text']);
    mission().recordFaults([]);
    mission().buy(blueMug);
    expect(mission().results.broken?.faults).toEqual(['pale-text']);
    expect(mission().results.clean).toBeUndefined();
  });

  it('keeps both results for comparison', () => {
    mission().start([]);
    mission().buy(blueMug);
    mission().start(['pale-text']);
    mission().buy(blueMug);
    expect(Object.keys(mission().results)).toEqual(['clean', 'broken']);
  });

  it('counts nothing outside a run', () => {
    mission().countMistake();
    mission().buy(blueMug);
    expect(mission()).toMatchObject({ phase: 'ready', mistakes: 0, notice: 'notStarted', results: {} });
  });
});
