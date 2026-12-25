import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { ShopEffectProps } from '../fault';
import styles from './JumpingBanner.module.scss';

export const minimumShiftGap = 1500;
export const maximumShifts = 4;

export function JumpingBanner({ shopElement }: ShopEffectProps) {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let shiftCount = 0;
    let lastShiftAt = -Infinity;
    const handlePointerOver = (event: PointerEvent) => {
      const approachesButton = event.target instanceof Element && event.target.closest('[data-buy-button]');
      const now = Date.now();
      if (!approachesButton || shiftCount >= maximumShifts || now - lastShiftAt < minimumShiftGap) return;
      shiftCount += 1;
      lastShiftAt = now;
      setVisible(shiftCount % 2 === 1);
    };
    shopElement.addEventListener('pointerover', handlePointerOver);
    return () => shopElement.removeEventListener('pointerover', handlePointerOver);
  }, [shopElement]);

  return visible ? <p className={styles.banner}>{t('layoutShift.banner')}</p> : null;
}
