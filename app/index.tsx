import { SplashScreen as AppSplashScreen } from '@/components/splash/splash-screen';
import { router } from 'expo-router';
import * as React from 'react';

export default function Index() {
  const handleSplashFinish = React.useCallback(() => {
    router.replace('/(main)/(tabs)');
  }, []);

  return <AppSplashScreen onFinish={handleSplashFinish} />;
}
