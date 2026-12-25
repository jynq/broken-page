import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import english from './en.json';
import polish from './pl.json';

export const resources = {
  pl: { translation: polish },
  en: { translation: english },
} as const;

export type Language = keyof typeof resources;

export const languages = Object.keys(resources) as Language[];

export const isLanguage = (value: string | null | undefined): value is Language =>
  languages.some((language) => language === value);

export const preferredLanguage = (browserLanguages: readonly string[]): Language =>
  browserLanguages.map((language) => language.slice(0, 2).toLowerCase()).find(isLanguage) ?? 'en';

export const currentLanguage = (): Language => (isLanguage(i18next.language) ? i18next.language : 'en');

export const initializeTranslations = (language: Language) =>
  i18next.use(initReactI18next).init({
    resources,
    lng: language,
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
  });
