import { useState, type MouseEvent } from 'react';
import { useTranslation } from 'react-i18next';
import type { Fault } from '../faults/fault';
import { useFaultStore } from '../faults/faultStore';
import { faults } from '../faults/registry';
import { useMissionStore } from '../mission/missionStore';
import { Shop } from '../shop/Shop';
import styles from './BreakableShop.module.scss';

export function BreakableShop() {
  const { t } = useTranslation();
  const [shopElement, setShopElement] = useState<HTMLElement | null>(null);
  const activeFaultIds = useFaultStore((state) => state.activeFaults);
  const { notice, buy, countMistake } = useMissionStore();
  const activeFaults: Fault[] = faults.filter((fault) => activeFaultIds.includes(fault.id));

  const handleClick = (event: MouseEvent) => {
    if (event.target instanceof Element && !event.target.closest('[data-shop-target]')) countMistake();
  };

  return (
    <section
      ref={setShopElement}
      className={[styles.shop, ...activeFaults.map((fault) => fault.shopClassName)].filter(Boolean).join(' ')}
      aria-label={t('shop.label')}
      onClickCapture={handleClick}
    >
      {shopElement &&
        activeFaults.map(({ id, ShopEffect }) => ShopEffect && <ShopEffect key={id} shopElement={shopElement} />)}
      <Shop onBuy={buy} />
      <p className={styles.notice} role="status">
        {notice && t(`mission.${notice}`)}
      </p>
    </section>
  );
}
