import { Icon } from '@/components/ui/icon';
import { TranslatedText } from '@/components/i18n/translated-text';
import { useTranslation } from '@/context/language-context';
import type { AppRoute } from '@/constants/routes';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import * as React from 'react';
import { Pressable, View } from 'react-native';

type FeatureCardProps = {
  route: AppRoute;
};

function FeatureCard({ route }: FeatureCardProps) {
  const { routeTitle } = useTranslation();
  const gradient = route.gradient ?? ['#3D1528', '#610B2E'];

  return (
    <Pressable
      onPress={() => router.push(route.href as never)}
      className="flex-1 overflow-hidden rounded-2xl active:opacity-95"
      style={{ minWidth: '46%' }}>
      <LinearGradient
        colors={gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ borderRadius: 16, overflow: 'hidden' }}>
        <View className="h-24 items-center justify-center">
          <View className="absolute inset-0 opacity-15">
            <View className="absolute -right-4 -top-4 h-16 w-16 rounded-full bg-secondary/40" />
            <View className="absolute bottom-2 left-4 h-10 w-10 rounded-full bg-accent/30" />
          </View>
          <Icon as={route.icon} className="text-secondary/60" size={36} />
        </View>

        <View className="bg-primary/70 px-3 py-2.5">
          <TranslatedText
            variant="title"
            className="text-center text-sm text-foreground"
            numberOfLines={1}>
            {routeTitle(route.id)}
          </TranslatedText>
        </View>
      </LinearGradient>
    </Pressable>
  );
}

export { FeatureCard };
