import { ScreenWrapper } from '@/components/layout/screen-wrapper';
import { TranslatedText } from '@/components/i18n/translated-text';
import { useTranslation } from '@/context/language-context';
import type { RouteId } from '@/i18n/types';
import * as React from 'react';
import { View } from 'react-native';

type PlaceholderScreenProps = {
  routeId: RouteId | 'matches';
  /** Tab screens show menu; stack screens show back */
  variant?: 'tab' | 'stack';
};

function PlaceholderScreen({ routeId, variant = 'stack' }: PlaceholderScreenProps) {
  const { routeTitle, tabTitle, screenDescription } = useTranslation();

  const title =
    routeId === 'matches' ? tabTitle('matches') : routeTitle(routeId as RouteId);
  const description = screenDescription(routeId);
  const isTab = variant === 'tab';

  return (
    <ScreenWrapper
      header={{
        title,
        showMenu: isTab,
        showBack: !isTab,
      }}>
      <View className="flex-1 items-center justify-center px-8">
        <TranslatedText variant="titleBold" className="mb-2 text-center text-xl text-foreground">
          {title}
        </TranslatedText>
        <TranslatedText variant="body" className="text-center text-muted-foreground">
          {description}
        </TranslatedText>
      </View>
    </ScreenWrapper>
  );
}

export { PlaceholderScreen };
