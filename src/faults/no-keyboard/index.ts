import { defineFault } from '../fault';
import { KeyboardBlocker } from './KeyboardBlocker';
import styles from './noKeyboard.module.scss';

export const noKeyboard = defineFault({
  id: 'no-keyboard',
  shopClassName: styles.hiddenFocus,
  ShopEffect: KeyboardBlocker,
});
