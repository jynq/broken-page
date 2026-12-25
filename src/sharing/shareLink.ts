import { faultIds, type FaultId } from '../faults/registry';
import { isLanguage, type Language } from '../locales/translations';

interface SharedState {
  faults: FaultId[];
  language: Language | null;
}

export const readShareLink = (address: string): SharedState => {
  const parameters = new URL(address).searchParams;
  const requestedFaults = parameters.get('faults')?.split(',') ?? [];
  const language = parameters.get('lang');
  return {
    faults: faultIds.filter((fault) => requestedFaults.includes(fault)),
    language: isLanguage(language) ? language : null,
  };
};

export const buildShareLink = (address: string, faults: FaultId[], language: Language) => {
  const link = new URL(address);
  link.searchParams.delete('faults');
  link.searchParams.delete('lang');
  const orderedFaults = faultIds.filter((fault) => faults.includes(fault));
  const sharedParameters = [orderedFaults.length > 0 && `faults=${orderedFaults.join(',')}`, `lang=${language}`];
  link.search = [link.searchParams.toString(), ...sharedParameters].filter(Boolean).join('&');
  return link.href;
};
