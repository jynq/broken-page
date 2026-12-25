import { defineFault } from '../fault';
import styles from './heavyImages.module.scss';

export const heavyImages = defineFault({ id: 'heavy-images', shopClassName: styles.slowImages });
