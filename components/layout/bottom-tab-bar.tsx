import { Icon } from '@/components/ui/icon';
import { TranslatedText } from '@/components/i18n/translated-text';
import { TAB_ROUTE_IDS } from '@/constants/routes';
import { useTranslation } from '@/context/language-context';
import type { TabId } from '@/i18n/types';
import { cn } from '@/lib/utils';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import {
  Ellipsis,
  Home,
  LayoutGrid,
  Trophy,
  Users,
} from 'lucide-react-native';
import * as React from 'react';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const TAB_ICONS: Record<TabId, typeof Home> = {
  home: Home,
  matches: Trophy,
  groups: LayoutGrid,
  teams: Users,
  more: Ellipsis,
};

function BottomTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const { tabTitle } = useTranslation();

  return (
    <View
      style={{ paddingBottom: Math.max(insets.bottom, 8) }}
      className="absolute bottom-0 left-0 right-0 border-t border-border/50 bg-primary px-2 pt-2">
      <View className="flex-row items-center justify-around">
        {state.routes.map((route, index) => {
          const tabId = TAB_ROUTE_IDS[index];
          if (!tabId) return null;

          const isFocused = state.index === index;
          const IconComponent = TAB_ICONS[tabId];

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              accessibilityRole="button"
              accessibilityState={{ selected: isFocused }}
              className="min-w-[60px] items-center gap-1 py-1">
              <Icon
                as={IconComponent}
                size={22}
                className={isFocused ? 'text-secondary' : 'text-muted-foreground'}
              />
              <TranslatedText
                variant="body"
                className={cn(
                  'text-[11px]',
                  isFocused ? 'text-secondary' : 'text-muted-foreground'
                )}>
                {tabTitle(tabId)}
              </TranslatedText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export { BottomTabBar };
