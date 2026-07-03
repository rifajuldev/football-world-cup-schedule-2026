export type LanguageCode = 'en' | 'bn' | 'es' | 'pt' | 'hi';

export type Language = {
  code: LanguageCode;
  label: string;
  nativeLabel: string;
};

export const LANGUAGES: Language[] = [
  { code: 'en', label: 'English', nativeLabel: 'English' },
  { code: 'bn', label: 'Bangla', nativeLabel: 'বাংলা' },
  { code: 'es', label: 'Spanish', nativeLabel: 'Español' },
  { code: 'pt', label: 'Portuguese', nativeLabel: 'Português' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिन्दी' },
];

export function getLanguageConfig(code: LanguageCode): Language {
  return LANGUAGES.find((lang) => lang.code === code) ?? LANGUAGES[0];
}
