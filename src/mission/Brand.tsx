import { useTranslation } from 'react-i18next';
import styles from './Brand.module.scss';

const logo = { opening: '<', name: 'JYN', closing: '/>' };

export function Brand() {
  const { t } = useTranslation();

  return (
    <a className={styles.brand} href="https://jyn.com.pl" aria-label={t('app.brand')}>
      <span>{logo.opening}</span>
      {logo.name}
      <span>{logo.closing}</span>
    </a>
  );
}
