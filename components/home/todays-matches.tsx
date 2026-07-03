import { Icon } from '@/components/ui/icon';
import { TranslatedText } from '@/components/i18n/translated-text';
import { useTranslation } from '@/context/language-context';
import { CalendarDays } from 'lucide-react-native';
import * as React from 'react';
import { View } from 'react-native';

function TodaysMatches() {
  const { t } = useTranslation();

  return (
    <View className="mx-4 mt-6">
      <View className="mb-3 flex-row items-center gap-2">
        <Icon as={CalendarDays} className="text-secondary" size={18} />
        <TranslatedText variant="title" className="text-lg text-foreground">
          {t.home.todaysMatches}
        </TranslatedText>
      </View>

      <View className="items-center justify-center rounded-2xl border border-border/40 bg-card px-6 py-10">
        <TranslatedText variant="body" className="text-base text-gold-muted">
          {t.home.noMatchToday}
        </TranslatedText>
      </View>
    </View>
  );
}

export { TodaysMatches };
