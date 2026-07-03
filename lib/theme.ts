import { DarkTheme, type Theme } from '@react-navigation/native';

/**
 * Central design tokens — single dark theme for the entire app.
 * Primary: deep wine maroon | Secondary: warm amber gold
 */
export const THEME = {
  background: 'hsl(340 30% 7%)',
  foreground: 'hsl(0 0% 96%)',
  card: 'hsl(342 40% 13%)',
  cardForeground: 'hsl(0 0% 96%)',
  popover: 'hsl(342 38% 11%)',
  popoverForeground: 'hsl(0 0% 96%)',
  primary: 'hsl(343 72% 22%)',
  primaryForeground: 'hsl(0 0% 98%)',
  secondary: 'hsl(40 85% 55%)',
  secondaryForeground: 'hsl(340 30% 8%)',
  muted: 'hsl(342 25% 18%)',
  mutedForeground: 'hsl(340 10% 65%)',
  accent: 'hsl(185 65% 55%)',
  accentForeground: 'hsl(340 30% 8%)',
  destructive: 'hsl(330 70% 50%)',
  border: 'hsl(342 30% 22%)',
  input: 'hsl(342 30% 20%)',
  ring: 'hsl(40 85% 55%)',
  radius: '0.875rem',
  surfaceElevated: 'hsl(342 35% 17%)',
  surfaceOverlay: 'hsl(340 30% 5%)',
  goldMuted: 'hsl(40 60% 45%)',
} as const;

export const NAV_THEME: Theme = {
  ...DarkTheme,
  dark: true,
  colors: {
    ...DarkTheme.colors,
    background: THEME.background,
    border: THEME.border,
    card: THEME.card,
    notification: THEME.destructive,
    primary: THEME.primary,
    text: THEME.foreground,
  },
};
