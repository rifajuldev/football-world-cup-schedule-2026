import type { LanguageCode } from '@/constants/languages';

export type FontVariant = 'body' | 'bodyMedium' | 'title' | 'titleBold';

export const FONT_FAMILIES: Record<LanguageCode, Record<FontVariant, string>> = {
  en: {
    body: 'Inter_400Regular',
    bodyMedium: 'Inter_500Medium',
    title: 'Montserrat_600SemiBold',
    titleBold: 'Montserrat_700Bold',
  },
  bn: {
    body: 'HindSiliguri_400Regular',
    bodyMedium: 'HindSiliguri_500Medium',
    title: 'HindSiliguri_600SemiBold',
    titleBold: 'HindSiliguri_700Bold',
  },
  es: {
    body: 'Inter_400Regular',
    bodyMedium: 'Inter_500Medium',
    title: 'Montserrat_600SemiBold',
    titleBold: 'Montserrat_700Bold',
  },
  pt: {
    body: 'Inter_400Regular',
    bodyMedium: 'Inter_500Medium',
    title: 'Montserrat_600SemiBold',
    titleBold: 'Montserrat_700Bold',
  },
  hi: {
    body: 'NotoSansDevanagari_400Regular',
    bodyMedium: 'NotoSansDevanagari_500Medium',
    title: 'NotoSansDevanagari_500Medium',
    titleBold: 'NotoSansDevanagari_700Bold',
  },
};

export const NATIVE_LABEL_FONTS: Record<LanguageCode, string> = {
  en: 'Inter_500Medium',
  bn: 'HindSiliguri_600SemiBold',
  es: 'Inter_500Medium',
  pt: 'Inter_500Medium',
  hi: 'NotoSansDevanagari_500Medium',
};

export function getFontFamily(language: LanguageCode, variant: FontVariant): string {
  return FONT_FAMILIES[language][variant];
}
