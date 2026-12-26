import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useFaultStore } from '../faults/faultStore';
import { formatClock } from '../locales/formatting';
import { Brand } from './Brand';
import styles from './MissionBar.module.scss';
import { useMissionStore } from './missionStore';

function Clock({ startedAt }: { startedAt: number }) {
  const [now, setNow] = useState(startedAt);

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 200);
    return () => clearInterval(timer);
  }, []);

  return formatClock(now - startedAt);
}

export function MissionBar() {
  const { t } = useTranslation();
  const activeFaults = useFaultStore((state) => state.activeFaults);
  const { phase, attempt, startedAt, mistakes, start, cancel } = useMissionStore();
  const running = phase === 'running';

  return (
    <header className={styles.bar}>
      <div className={styles.sign}>
        <Brand />
        <h1 style={{ rotate: `${activeFaults.length * 0.35}deg` }}>{t('mission.goal')}</h1>
        <p>{t('app.disclaimer')}</p>
      </div>
      <div className={styles.controls}>
        <dl>
          <div>
            <dt>{t('mission.time')}</dt>
            <dd>{running ? <Clock key={attempt} startedAt={startedAt} /> : formatClock(0)}</dd>
          </div>
          <div>
            <dt>{t('mission.mistakes')}</dt>
            <dd>{running ? mistakes : 0}</dd>
          </div>
        </dl>
        <button type="button" onClick={running ? cancel : () => start(activeFaults)}>
          {running ? t('mission.cancel') : attempt === 0 ? t('mission.start') : t('mission.again')}
        </button>
      </div>
    </header>
  );
}
