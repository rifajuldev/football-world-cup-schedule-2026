import { useTranslation } from '@/context/language-context';
import { getFontFamily, type FontVariant } from '@/lib/font-families';
import { cn } from '@/lib/utils';
import * as React from 'react';
import { Text as RNText, type TextProps, type TextStyle } from 'react-native';

type TranslatedTextProps = TextProps & {
  variant?: FontVariant;
  className?: string;
  children: React.ReactNode;
};

function TranslatedText({
  variant = 'body',
  className,
  style,
  children,
  ...props
}: TranslatedTextProps) {
  const { language } = useTranslation();

  const fontStyle = React.useMemo<TextStyle>(
    () => ({ fontFamily: getFontFamily(language, variant) }),
    [language, variant]
  );

  return (
    <RNText className={cn('text-base text-foreground', className)} style={[fontStyle, style]} {...props}>
      {children}
    </RNText>
  );
}

export { TranslatedText };
