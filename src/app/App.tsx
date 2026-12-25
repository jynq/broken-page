import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useFaultStore } from '../faults/faultStore';
import { currentLanguage, languages } from '../locales/translations';
import { MissionBar } from '../mission/MissionBar';
import { useMissionStore } from '../mission/missionStore';
import { FaultPanel } from '../panel/FaultPanel';
import { Results } from '../results/Results';
import { buildShareLink } from '../sharing/shareLink';
import styles from './App.module.scss';
import { BreakableShop } from './BreakableShop';

export function App() {
  const { t, i18n } = useTranslation();
  const activeFaults = useFaultStore((state) => state.activeFaults);
  const { phase, attempt, recordFaults } = useMissionStore();
  const language = currentLanguage();

  useEffect(() => recordFaults(activeFaults), [activeFaults, recordFaults]);

  useEffect(() => {
    history.replaceState(null, '', buildShareLink(location.href, activeFaults, language));
  }, [activeFaults, language]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t('app.title');
  }, [language, t]);

  return (
    <div className={styles.street}>
      <MissionBar />
      <div className={styles.layout}>
        <main>
          <div className={styles.awning} aria-hidden="true" />
          <div className={styles.glass}>{phase === 'finished' ? <Results /> : <BreakableShop key={attempt} />}</div>
        </main>
        <FaultPanel />
      </div>
      <footer className={styles.footer}>
        <p>{t('app.description')}</p>
        <div role="group" aria-label={t('languages.label')}>
          {languages.map((option) => (
            <button
              key={option}
              type="button"
              lang={option}
              aria-pressed={option === language}
              onClick={() => void i18n.changeLanguage(option)}
            >
              {t(`languages.${option}`)}
            </button>
          ))}
        </div>
      </footer>
    </div>
  );
}
