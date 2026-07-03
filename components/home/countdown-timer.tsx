import { TranslatedText } from '@/components/i18n/translated-text';
import { useTranslation } from '@/context/language-context';
import { WORLD_CUP_KICKOFF } from '@/constants/world-cup';
import * as React from 'react';
import { View } from 'react-native';

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getTimeLeft(target: Date): TimeLeft {
  const diff = Math.max(0, target.getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function pad(value: number) {
  return value.toString().padStart(2, '0');
}

function CountdownUnit({ value, label }: { value: string; label: string }) {
  return (
    <View className="items-center">
      <View className="min-w-[68px] items-center rounded-xl border border-border/30 bg-primary px-3 py-3">
        <TranslatedText variant="titleBold" className="text-2xl text-secondary">
          {value}
        </TranslatedText>
      </View>
      <TranslatedText variant="body" className="mt-1.5 text-xs text-muted-foreground">
        {label}
      </TranslatedText>
    </View>
  );
}

function CountdownTimer() {
  const { t } = useTranslation();
  const [timeLeft, setTimeLeft] = React.useState<TimeLeft>(() => getTimeLeft(WORLD_CUP_KICKOFF));

  React.useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft(WORLD_CUP_KICKOFF));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <View className="mx-4 mt-6 rounded-2xl border border-border/40 bg-surface-elevated px-4 py-5">
      <TranslatedText variant="title" className="mb-4 text-center text-base text-foreground">
        {t.home.worldCupStartsIn}
      </TranslatedText>

      <View className="flex-row items-center justify-center gap-3">
        <CountdownUnit value={pad(timeLeft.days)} label={t.home.countdown.days} />
        <CountdownUnit value={pad(timeLeft.hours)} label={t.home.countdown.hrs} />
        <CountdownUnit value={pad(timeLeft.minutes)} label={t.home.countdown.min} />
        <CountdownUnit value={pad(timeLeft.seconds)} label={t.home.countdown.sec} />
      </View>
    </View>
  );
}

export { CountdownTimer };
