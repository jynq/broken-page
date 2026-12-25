import '@fontsource-variable/gabarito/index.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './app/App';
import { useFaultStore } from './faults/faultStore';
import { initializeTranslations, preferredLanguage } from './locales/translations';
import { readShareLink } from './sharing/shareLink';
import './styles/global.scss';

const { faults, language } = readShareLink(location.href);

useFaultStore.getState().setFaults(faults);
await initializeTranslations(language ?? preferredLanguage(navigator.languages));

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
