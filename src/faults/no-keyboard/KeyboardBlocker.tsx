import { useEffect } from 'react';
import type { ShopEffectProps } from '../fault';

export function KeyboardBlocker({ shopElement }: ShopEffectProps) {
  useEffect(() => {
    const findControls = () => shopElement.querySelectorAll<HTMLElement>('button, a[href], input');
    const blockControls = () => findControls().forEach((control) => control.setAttribute('tabindex', '-1'));
    const observer = new MutationObserver(blockControls);
    blockControls();
    observer.observe(shopElement, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      findControls().forEach((control) => control.removeAttribute('tabindex'));
    };
  }, [shopElement]);

  return null;
}
