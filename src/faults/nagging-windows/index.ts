import { defineFault } from '../fault';
import { NaggingWindows } from './NaggingWindows';

export const naggingWindows = defineFault({ id: 'nagging-windows', ShopEffect: NaggingWindows });
