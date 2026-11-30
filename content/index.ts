// Locales of the site. English is the default and lives at /; Portuguese lives at /pt/.
import { en } from './en';
import { pt } from './pt';
import type { Dictionary, Status } from './types';

export type { Dictionary, Status } from './types';

export const locales = ['en', 'pt'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const localeInfo: Record<Locale, { lang: string; ogLocale: string; path: string }> = {
  en: { lang: 'en', ogLocale: 'en_US', path: '/' },
  pt: { lang: 'pt-BR', ogLocale: 'pt_BR', path: '/pt/' },
};

const dictionaries: Record<Locale, Dictionary> = { en, pt };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'en' ? 'pt' : 'en';
}

// Documents what is still undecided (spec "Em aberto"). Never rendered, in any language.
export const open: { status: Status; topic: string }[] = [
  { status: 'aberto', topic: 'Regras de votação e desempate entre os fundadores' },
  { status: 'aberto', topic: 'Logo e paleta oficiais da empresa' },
  { status: 'aberto', topic: 'Hospedagem e domínio do site' },
];
