import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach } from 'vitest';
import { useFaultStore } from '../faults/faultStore';
import { initializeTranslations } from '../locales/translations';
import { useMissionStore } from '../mission/missionStore';

beforeEach(async () => {
  history.replaceState(null, '', '/');
  useFaultStore.setState(useFaultStore.getInitialState(), true);
  useMissionStore.setState(useMissionStore.getInitialState(), true);
  await initializeTranslations('en');
});

afterEach(cleanup);
