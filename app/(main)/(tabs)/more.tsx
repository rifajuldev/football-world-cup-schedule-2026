import { Icon } from '@/components/ui/icon';
import { TranslatedText } from '@/components/i18n/translated-text';
import { MORE_PAGE_ROUTES } from '@/constants/routes';
import { ScreenWrapper } from '@/components/layout/screen-wrapper';
import { useTranslation } from '@/context/language-context';
import { router } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import * as React from 'react';
import { Pressable, View } from 'react-native';

export default function MoreScreen() {
  const { tabTitle, routeTitle } = useTranslation();

  return (
    <ScreenWrapper header={{ title: tabTitle('more'), showMenu: true, showBack: false }}>
      <View className="px-4 pt-2">
        {MORE_PAGE_ROUTES.map((route) => (
          <Pressable
            key={route.id}
            onPress={() => router.push(route.href as never)}
            className="mb-2 flex-row items-center gap-3 rounded-xl border border-border/30 bg-card px-4 py-3.5 active:bg-surface-elevated">
            <View className="h-10 w-10 items-center justify-center rounded-full bg-primary">
              <Icon as={route.icon} className="text-secondary" size={18} />
            </View>
            <TranslatedText variant="bodyMedium" className="flex-1 text-base text-foreground">
              {routeTitle(route.id)}
            </TranslatedText>
            <Icon as={ChevronRight} className="text-muted-foreground" size={18} />
          </Pressable>
        ))}
      </View>
    </ScreenWrapper>
  );
}
