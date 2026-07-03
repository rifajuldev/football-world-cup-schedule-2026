import type { LanguageCode } from '@/constants/languages';
import { bn } from '@/i18n/translations/bn';
import { en } from '@/i18n/translations/en';
import { es } from '@/i18n/translations/es';
import { hi } from '@/i18n/translations/hi';
import { pt } from '@/i18n/translations/pt';
import type { RouteId, TabId, Translations } from '@/i18n/types';

export const TRANSLATIONS: Record<LanguageCode, Translations> = {
  en,
  bn,
  es,
  pt,
  hi,
};

export function getTranslations(language: LanguageCode): Translations {
  return TRANSLATIONS[language];
}

export function getRouteTitle(language: LanguageCode, routeId: RouteId): string {
  return TRANSLATIONS[language].routes[routeId];
}

export function getTabTitle(language: LanguageCode, tabId: TabId): string {
  return TRANSLATIONS[language].tabs[tabId];
}

export function getScreenDescription(
  language: LanguageCode,
  routeId: RouteId | 'matches'
): string {
  return TRANSLATIONS[language].screens[routeId] ?? TRANSLATIONS[language].common.comingSoon;
}

export type { RouteId, TabId, Translations };
