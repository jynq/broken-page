import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { formatPrice } from '../locales/formatting';
import { Ceramic, mugGlazes } from './Ceramic';
import { mugColours, products, type MugColour, type Order } from './products';
import styles from './Shop.module.scss';

export function Shop({ onBuy }: { onBuy: (order: Order) => void }) {
  const { t, i18n } = useTranslation();
  const [mugColour, setMugColour] = useState<MugColour>('white');

  return (
    <ul className={styles.products}>
      {products.map(({ id, price }) => (
        <li key={id}>
          <span className={`${styles.picture} ${styles[id]}`} data-product-image>
            <Ceramic product={id} colour={mugColour} />
          </span>
          <div className={styles.label}>
            <h2>{t(`shop.products.${id}.name`)}</h2>
            <p className={styles.price}>{formatPrice(price, i18n.language)}</p>
            {id === 'mug' ? (
              <div className={styles.colours} role="group" aria-label={t('shop.colour')}>
                {mugColours.map((colour) => (
                  <button
                    key={colour}
                    type="button"
                    data-shop-target
                    aria-pressed={mugColour === colour}
                    aria-label={t(`shop.colours.${colour}`)}
                    title={t(`shop.colours.${colour}`)}
                    onClick={() => setMugColour(colour)}
                  >
                    <span style={{ background: mugGlazes[colour].glaze }} />
                  </button>
                ))}
              </div>
            ) : (
              <p className={styles.description}>{t(`shop.products.${id}.description`)}</p>
            )}
            <button
              type="button"
              className={styles.buy}
              data-shop-target
              data-buy-button
              aria-label={t('shop.addProductToCart', { product: t(`shop.products.${id}.name`) })}
              onClick={() => onBuy({ product: id, mugColour })}
            >
              {t('shop.addToCart')}
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
