import { Icon } from '@/components/ui/icon';
import { TranslatedText } from '@/components/i18n/translated-text';
import { useTranslation } from '@/context/language-context';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import * as React from 'react';
import { Pressable, View } from 'react-native';

function HeroCard() {
  const { t } = useTranslation();

  return (
    <Pressable
      onPress={() => router.push('/(main)/(tabs)/matches')}
      className="mx-4 overflow-hidden rounded-2xl active:opacity-95">
      <LinearGradient
        colors={['#4A1530', '#2A0A18', '#610B2E']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ borderRadius: 16, overflow: 'hidden' }}>
        <View className="h-36 items-center justify-center">
          <View className="absolute inset-0 opacity-20">
            <View className="absolute -left-6 top-4 h-24 w-24 rounded-full bg-secondary/30" />
            <View className="absolute right-8 top-8 h-16 w-16 rounded-full bg-accent/20" />
            <View className="absolute bottom-2 left-1/3 h-20 w-20 rounded-full bg-secondary/15" />
          </View>
          <TranslatedText variant="titleBold" className="text-5xl text-secondary/20">
            ⚽
          </TranslatedText>
        </View>

        <View className="flex-row items-center justify-between bg-primary/80 px-5 py-4">
          <TranslatedText variant="titleBold" className="text-xl text-foreground">
            {t.home.matchSchedule}
          </TranslatedText>
          <Icon as={ChevronRight} className="text-secondary" size={22} />
        </View>
      </LinearGradient>
    </Pressable>
  );
}

export { HeroCard };
