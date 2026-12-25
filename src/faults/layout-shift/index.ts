import { defineFault } from '../fault';
import { JumpingBanner } from './JumpingBanner';
import styles from './JumpingBanner.module.scss';

export const layoutShift = defineFault({
  id: 'layout-shift',
  shopClassName: styles.unanchored,
  ShopEffect: JumpingBanner,
});
