import { CountdownTimer } from '@/components/home/countdown-timer';
import { FeatureGrid } from '@/components/home/feature-grid';
import { HeroCard } from '@/components/home/hero-card';
import { TodaysMatches } from '@/components/home/todays-matches';
import { ScreenWrapper } from '@/components/layout/screen-wrapper';
import { useTranslation } from '@/context/language-context';
import * as React from 'react';

export default function HomeScreen() {
  const { t } = useTranslation();

  return (
    <ScreenWrapper
      header={{
        title: t.app.name,
        showMenu: true,
        showBack: false,
      }}
      contentClassName="pt-4">
      <HeroCard />
      <TodaysMatches />
      <CountdownTimer />
      <FeatureGrid />
    </ScreenWrapper>
  );
}
