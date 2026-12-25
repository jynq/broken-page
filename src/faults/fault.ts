import type { ComponentType } from 'react';

export interface ShopEffectProps {
  shopElement: HTMLElement;
}

export interface Fault<Id extends string = string> {
  id: Id;
  shopClassName?: string;
  ShopEffect?: ComponentType<ShopEffectProps>;
}

export const defineFault = <const Id extends string>(fault: Fault<Id>): Fault<Id> => fault;
