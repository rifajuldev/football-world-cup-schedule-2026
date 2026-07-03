import { LANGUAGES, type LanguageCode } from '@/constants/languages';
import { getTranslations } from '@/i18n';
import type { RouteId, TabId, Translations } from '@/i18n/types';
import * as Haptics from 'expo-haptics';
import * as React from 'react';

type LanguageContextValue = {
  language: LanguageCode;
  translations: Translations;
  setLanguage: (code: LanguageCode) => void;
  routeTitle: (routeId: RouteId) => string;
  tabTitle: (tabId: TabId) => string;
  screenDescription: (routeId: RouteId | 'matches') => string;
};

const LanguageContext = React.createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = React.useState<LanguageCode>('en');

  const setLanguage = React.useCallback((code: LanguageCode) => {
    setLanguageState((current) => {
      if (current === code) return current;
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      return code;
    });
  }, []);

  const translations = React.useMemo(() => getTranslations(language), [language]);

  const routeTitle = React.useCallback(
    (routeId: RouteId) => translations.routes[routeId],
    [translations]
  );

  const tabTitle = React.useCallback(
    (tabId: TabId) => translations.tabs[tabId],
    [translations]
  );

  const screenDescription = React.useCallback(
    (routeId: RouteId | 'matches') =>
      translations.screens[routeId] ?? translations.common.comingSoon,
    [translations]
  );

  const value = React.useMemo(
    () => ({
      language,
      translations,
      setLanguage,
      routeTitle,
      tabTitle,
      screenDescription,
    }),
    [language, translations, setLanguage, routeTitle, tabTitle, screenDescription]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = React.useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}

export function useTranslation() {
  const { language, translations, setLanguage, routeTitle, tabTitle, screenDescription } =
    useLanguage();

  return {
    language,
    t: translations,
    setLanguage,
    routeTitle,
    tabTitle,
    screenDescription,
  };
}

export { LANGUAGES };
