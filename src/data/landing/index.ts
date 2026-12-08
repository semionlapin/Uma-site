import { ruContent } from './ru';
import { enContent } from './en';
import { itContent } from './it';
import { deContent } from './de';
import { kkContent } from './kk';
import { uzContent } from './uz';
import { azContent } from './az';
import { tgContent } from './tg';
import type { LandingContent } from './types';

export * from './types';
export * from './ru';
export * from './en';
export * from './it';
export * from './de';
export * from './kk';
export * from './uz';
export * from './az';
export * from './tg';

export type Locale = 'ru' | 'en' | 'it' | 'de' | 'kk' | 'uz' | 'az' | 'tg';

export const locales: Record<Locale, LandingContent> = {
  ru: ruContent,
  en: enContent,
  it: itContent,
  de: deContent,
  kk: kkContent,
  uz: uzContent,
  az: azContent,
  tg: tgContent,
};

export const defaultLocale: Locale = 'ru';
export const supportedLocales: Locale[] = Object.keys(locales) as Locale[];

export function isLocale(value: string): value is Locale {
  return value in locales;
}

export const defaultContent: LandingContent = ruContent;
