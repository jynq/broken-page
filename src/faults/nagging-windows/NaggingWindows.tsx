import { useEffect, useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import styles from './NaggingWindows.module.scss';

const windowNames = ['newsletter', 'cookies', 'chat'] as const;
const firstDelay = 700;
const nextDelay = 1600;

export function NaggingWindows() {
  const { t } = useTranslation();
  const titleId = useId();
  const [windowIndex, setWindowIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const name = windowNames[windowIndex];

  useEffect(() => {
    if (windowIndex >= windowNames.length) return;
    const timer = setTimeout(() => setVisible(true), windowIndex === 0 ? firstDelay : nextDelay);
    return () => clearTimeout(timer);
  }, [windowIndex]);

  if (!visible || !name) return null;

  const close = () => {
    setVisible(false);
    setWindowIndex(windowIndex + 1);
  };

  return (
    <div className={`${styles.window} ${styles[name]}`} role="dialog" aria-labelledby={titleId}>
      <strong id={titleId}>{t(`naggingWindows.${name}.title`)}</strong>
      <p>{t(`naggingWindows.${name}.text`)}</p>
      <button type="button" className={styles.action}>
        {t(`naggingWindows.${name}.action`)}
      </button>
      <button
        type="button"
        className={styles.close}
        data-shop-target
        aria-label={t('naggingWindows.close')}
        onClick={close}
      >
        <svg viewBox="0 0 12 12" aria-hidden="true">
          <path d="M2 2 10 10 M10 2 2 10" />
        </svg>
      </button>
    </div>
  );
}
