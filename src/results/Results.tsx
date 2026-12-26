import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { faultIds } from '../faults/registry';
import { formatSeconds } from '../locales/formatting';
import { useMissionStore, type RunKind } from '../mission/missionStore';
import styles from './Results.module.scss';

const runKinds: RunKind[] = ['clean', 'broken'];

export function Results({ onReturn }: { onReturn: () => void }) {
  const { t, i18n } = useTranslation();
  const results = useMissionStore((state) => state.results);
  const headingReference = useRef<HTMLHeadingElement>(null);
  const { clean, broken } = results;
  const longestDuration = Math.max(clean?.duration ?? 0, broken?.duration ?? 0, 1);
  const contactAddress = import.meta.env.VITE_CONTACT_URL;
  const explainedFaults = faultIds.filter((fault) => broken?.faults.includes(fault));
  const prompt = clean && broken ? 'comparison' : clean ? 'breakPrompt' : 'repairPrompt';

  useEffect(() => headingReference.current?.focus(), []);

  return (
    <section className={styles.results} aria-labelledby="results-title">
      <h2 id="results-title" ref={headingReference} tabIndex={-1}>
        {t(clean && broken ? 'results.comparisonTitle' : 'results.firstTitle')}
      </h2>
      <p>{t(`results.${prompt}`)}</p>
      <dl className={styles.runs}>
        {runKinds.map((runKind) => {
          const result = results[runKind];
          return (
            <div key={runKind} className={styles[runKind]}>
              <dt>{t(`results.${runKind}`)}</dt>
              {result ? (
                <>
                  <dd className={styles.duration}>
                    <span className={styles.bar} aria-hidden="true">
                      <span style={{ width: `${(result.duration / longestDuration) * 100}%` }} />
                    </span>
                    <strong>{t('results.seconds', { seconds: formatSeconds(result.duration, i18n.language) })}</strong>
                  </dd>
                  <dd>{t('results.mistakes', { count: result.mistakes })}</dd>
                </>
              ) : (
                <dd className={styles.empty}>{t('results.empty')}</dd>
              )}
            </div>
          );
        })}
      </dl>
      {explainedFaults.length > 0 && (
        <div className={styles.explanations}>
          {explainedFaults.map((fault) => (
            <article key={fault}>
              <h3>{t(`faults.${fault}.title`)}</h3>
              <dl>
                <dt>{t('results.whatHappened')}</dt>
                <dd>{t(`faults.${fault}.explanation`)}</dd>
                <dt>{t('results.howRepaired')}</dt>
                <dd>{t(`faults.${fault}.repair`)}</dd>
              </dl>
            </article>
          ))}
        </div>
      )}
      <div className={styles.actions}>
        {contactAddress && (
          <a className={styles.contact} href={contactAddress}>
            {t('results.contact')}
          </a>
        )}
        <button type="button" onClick={onReturn}>
          {t('results.backToShop')}
        </button>
      </div>
    </section>
  );
}
