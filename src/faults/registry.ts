import { heavyImages } from './heavy-images';
import { layoutShift } from './layout-shift';
import { naggingWindows } from './nagging-windows';
import { noKeyboard } from './no-keyboard';
import { paleText } from './pale-text';

export const faults = [heavyImages, layoutShift, paleText, noKeyboard, naggingWindows] as const;

export type FaultId = (typeof faults)[number]['id'];

export const faultIds: FaultId[] = faults.map((fault) => fault.id);
