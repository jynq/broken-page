import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useFaultStore } from '../faults/faultStore';
import { faultIds } from '../faults/registry';
import { currentLanguage } from '../locales/translations';
import { buildShareLink } from '../sharing/shareLink';
import styles from './FaultPanel.module.scss';

export function FaultPanel() {
  const { t } = useTranslation();
  const { activeFaults, toggleFault, breakAll, repairAll } = useFaultStore();
  const [copyOutcome, setCopyOutcome] = useState<{ link: string; copied: boolean } | null>(null);
  const latestFault = activeFaults.at(-1);
  const shareLink = buildShareLink(location.href, activeFaults, currentLanguage());
  const visibleOutcome = copyOutcome?.link === shareLink ? copyOutcome : null;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareLink);
      setCopyOutcome({ link: shareLink, copied: true });
    } catch {
      setCopyOutcome({ link: shareLink, copied: false });
    }
  };

  return (
    <aside className={styles.panel} aria-labelledby="fault-panel-title">
      <h2 id="fault-panel-title">{t('panel.title')}</h2>
      <div className={styles.switches}>
        {faultIds.map((fault) => (
          <label key={fault}>
            <span>{t(`faults.${fault}.title`)}</span>
            <input
              type="checkbox"
              role="switch"
              checked={activeFaults.includes(fault)}
              onChange={() => toggleFault(fault)}
            />
          </label>
        ))}
      </div>
      <div className={styles.actions}>
        <button type="button" className={styles.breakAll} onClick={breakAll}>
          {t('panel.breakAll')}
        </button>
        <button type="button" onClick={repairAll}>
          {t('panel.repairAll')}
        </button>
        <button type="button" onClick={() => void copyLink()}>
          {t('panel.copyLink')}
        </button>
      </div>
      <p className={styles.link} role="status">
        {visibleOutcome && t(visibleOutcome.copied ? 'panel.linkCopied' : 'panel.linkManual')}
        {visibleOutcome && !visibleOutcome.copied && <code>{visibleOutcome.link}</code>}
      </p>
      <p className={styles.explanation} role="status">
        {latestFault ? (
          <>
            <strong>{t(`faults.${latestFault}.explanation`)}</strong>
            <span>{t(`faults.${latestFault}.repair`)}</span>
          </>
        ) : (
          t('panel.hint')
        )}
      </p>
    </aside>
  );
}
