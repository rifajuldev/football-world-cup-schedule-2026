import { Icon } from '@/components/ui/icon';
import { Switch } from '@/components/ui/switch';
import { TranslatedText } from '@/components/i18n/translated-text';
import { LANGUAGES } from '@/constants/languages';
import { NATIVE_LABEL_FONTS } from '@/lib/font-families';
import { DRAWER_ROUTES } from '@/constants/routes';
import { useDrawer } from '@/context/drawer-context';
import { useTranslation } from '@/context/language-context';
import { cn } from '@/lib/utils';
import { router } from 'expo-router';
import type { LucideIcon } from 'lucide-react-native';
import { Bug, LogOut, MessageSquare, Settings, Share2, Star, X } from 'lucide-react-native';
import * as React from 'react';
import { Linking, Modal, Pressable, ScrollView, Share, Text, View } from 'react-native';
import Animated, { FadeIn, SlideInLeft } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { RouteId } from '@/i18n/types';

const DRAWER_WIDTH = 300;

function LanguageSlider() {
  const { setLanguage, language } = useTranslation();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerClassName="gap-2 px-4 py-3">
      {LANGUAGES.map((lang) => {
        const isActive = language === lang.code;
        return (
          <Pressable
            key={lang.code}
            onPress={() => setLanguage(lang.code)}
            className={cn(
              'rounded-full border px-4 py-2',
              isActive ? 'border-secondary bg-secondary/15' : 'border-border bg-muted/50'
            )}>
            <Text
              className={cn('text-sm', isActive ? 'text-secondary' : 'text-muted-foreground')}
              style={{ fontFamily: NATIVE_LABEL_FONTS[lang.code] }}>
              {lang.nativeLabel}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

function DrawerNavItem({
  routeId,
  icon: IconComponent,
  onPress,
}: {
  routeId: RouteId;
  icon: LucideIcon;
  onPress: () => void;
}) {
  const { routeTitle } = useTranslation();

  return (
    <Pressable
      onPress={onPress}
      className="flex-row items-center gap-3 rounded-xl px-4 py-3 active:bg-white/5">
      <View className="h-9 w-9 items-center justify-center rounded-full bg-primary">
        <Icon as={IconComponent} className="text-secondary" size={18} />
      </View>
      <TranslatedText variant="bodyMedium" className="flex-1 text-base text-foreground">
        {routeTitle(routeId)}
      </TranslatedText>
    </Pressable>
  );
}

function AppDrawer() {
  const { isOpen, close } = useDrawer();
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);

  const navigate = React.useCallback(
    (href: string) => {
      close();
      router.push(href as never);
    },
    [close]
  );

  const handleShare = React.useCallback(async () => {
    await Share.share({ message: t.share.message });
  }, [t.share.message]);

  const handleRateUs = React.useCallback(() => {
    Linking.openURL('https://play.google.com/store');
  }, []);

  return (
    <Modal visible={isOpen} transparent animationType="none" onRequestClose={close}>
      <View className="flex-1 flex-row">
        <Animated.View
          entering={SlideInLeft.duration(280)}
          style={{ width: DRAWER_WIDTH, paddingBottom: insets.bottom }}
          className="h-full bg-surface-overlay">
          <View style={{ paddingTop: insets.top }} className="border-b border-border/30">
            <View className="flex-row items-center justify-between px-4">
              <TranslatedText
                variant="titleBold"
                className="flex-1 pr-3 text-base text-secondary"
                numberOfLines={2}>
                {t.app.shortName}
              </TranslatedText>
              <Pressable
                onPress={close}
                accessibilityLabel={t.drawer.closeMenu}
                accessibilityRole="button"
                hitSlop={8}
                className="h-9 w-9 items-center justify-center rounded-full active:bg-white/10">
                <Icon as={X} className="text-foreground" size={20} />
              </Pressable>
            </View>
            <TranslatedText variant="title" className="px-4 pb-2 pt-3 text-lg text-foreground">
              {t.drawer.language}
            </TranslatedText>
            <LanguageSlider />
          </View>

          <ScrollView
            className="flex-1"
            showsVerticalScrollIndicator={false}
            contentContainerClassName="py-2">
            {DRAWER_ROUTES.map((route) => (
              <DrawerNavItem
                key={route.id}
                routeId={route.id}
                icon={route.icon}
                onPress={() => navigate(route.href)}
              />
            ))}

            <View className="mx-4 my-3 h-px bg-border/50" />

            <View className="flex-row items-center justify-between px-4 py-3">
              <View className="flex-row items-center gap-3">
                <View className="h-9 w-9 items-center justify-center rounded-full bg-primary">
                  <Icon as={Settings} className="text-secondary" size={18} />
                </View>
                <TranslatedText variant="bodyMedium" className="text-base text-foreground">
                  {t.drawer.notifications}
                </TranslatedText>
              </View>
              <Switch value={notificationsEnabled} onValueChange={setNotificationsEnabled} />
            </View>

            <Pressable
              onPress={handleRateUs}
              className="flex-row items-center gap-3 px-4 py-3 active:bg-white/5">
              <View className="h-9 w-9 items-center justify-center rounded-full bg-primary">
                <Icon as={Star} className="text-secondary" size={18} />
              </View>
              <TranslatedText variant="bodyMedium" className="text-base text-foreground">
                {t.drawer.rateUs}
              </TranslatedText>
            </Pressable>

            <Pressable
              onPress={handleShare}
              className="flex-row items-center gap-3 px-4 py-3 active:bg-white/5">
              <View className="h-9 w-9 items-center justify-center rounded-full bg-primary">
                <Icon as={Share2} className="text-secondary" size={18} />
              </View>
              <TranslatedText variant="bodyMedium" className="text-base text-foreground">
                {t.drawer.shareApp}
              </TranslatedText>
            </Pressable>
          </ScrollView>

          <View
            style={{ paddingBottom: Math.max(insets.bottom, 12) }}
            className="border-t border-border/40 bg-surface-overlay px-4 pt-3">
            <Pressable className="mb-1.5 flex-row items-center gap-2 py-2 active:opacity-70">
              <Icon as={Bug} className="text-muted-foreground" size={14} />
              <TranslatedText variant="body" className="text-xs text-muted-foreground">
                {t.drawer.reportBug}
              </TranslatedText>
            </Pressable>

            <Pressable className="mb-2 flex-row items-center gap-2 py-2 active:opacity-70">
              <Icon as={MessageSquare} className="text-muted-foreground" size={14} />
              <TranslatedText variant="body" className="text-xs text-muted-foreground">
                {t.drawer.feedbackSuggestions}
              </TranslatedText>
            </Pressable>

            <View className="flex-row items-center justify-between">
              <Pressable
                onPress={() => navigate('/(main)/settings')}
                className="flex-row items-center gap-2 py-2 active:opacity-70">
                <Icon as={Settings} className="text-foreground" size={18} />
                <TranslatedText variant="bodyMedium" className="text-sm text-foreground">
                  {t.drawer.settings}
                </TranslatedText>
              </Pressable>

              <Pressable className="flex-row items-center gap-1.5 rounded-lg border border-border/60 px-3 py-1.5 active:bg-white/5">
                <Icon as={LogOut} className="text-muted-foreground" size={14} />
                <TranslatedText variant="body" className="text-xs text-muted-foreground">
                  {t.drawer.logout}
                </TranslatedText>
              </Pressable>
            </View>
          </View>
        </Animated.View>

        <Animated.View entering={FadeIn.duration(200)} className="flex-1">
          <Pressable
            className="flex-1 bg-black/55"
            onPress={close}
            accessibilityLabel={t.drawer.closeMenu}
          />
        </Animated.View>
      </View>
    </Modal>
  );
}

export { AppDrawer };
