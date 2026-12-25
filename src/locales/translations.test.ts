import { describe, expect, it } from 'vitest';
import { languages, preferredLanguage, resources } from './translations';

const collectKeys = (value: object, prefix = ''): string[] =>
  Object.entries(value).flatMap(([key, child]) =>
    typeof child === 'string' ? [`${prefix}${key}`] : collectKeys(child, `${prefix}${key}.`),
  );

describe('translations', () => {
  it.each(languages)('has every key in %s', (language) => {
    expect(collectKeys(resources[language].translation).sort()).toEqual(collectKeys(resources.en.translation).sort());
  });

  it('picks the first supported browser language', () => {
    expect(preferredLanguage(['de-DE', 'pl-PL', 'en'])).toBe('pl');
    expect(preferredLanguage(['de-DE'])).toBe('en');
  });
});
