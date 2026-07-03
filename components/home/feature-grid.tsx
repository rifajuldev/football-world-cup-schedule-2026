import { FeatureCard } from '@/components/home/feature-card';
import { HOME_FEATURE_CARDS } from '@/constants/routes';
import * as React from 'react';
import { View } from 'react-native';

function FeatureGrid() {
  const rows: (typeof HOME_FEATURE_CARDS)[] = [];
  for (let i = 0; i < HOME_FEATURE_CARDS.length; i += 2) {
    rows.push(HOME_FEATURE_CARDS.slice(i, i + 2));
  }

  return (
    <View className="mx-4 mt-6 gap-3">
      {rows.map((row, rowIndex) => (
        <View key={rowIndex} className="flex-row gap-3">
          {row.map((route) => (
            <FeatureCard key={route.id} route={route} />
          ))}
        </View>
      ))}
    </View>
  );
}

export { FeatureGrid };
