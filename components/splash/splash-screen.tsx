import { BubbleBackground } from '@/components/splash/bubble-background';
import { LoadingBar } from '@/components/splash/loading-bar';
import { TranslatedText } from '@/components/i18n/translated-text';
import { Icon } from '@/components/ui/icon';
import { useTranslation } from '@/context/language-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Trophy } from 'lucide-react-native';
import * as React from 'react';
import { Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  Easing,
  FadeIn,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

const SPLASH_HOLD_MS = 2600;
const FADE_OUT_MS = 700;
const TROPHY_SIZE = 160;
const GLOW_SIZE = 170;
const CREATOR_LABEL = 'By Coder Dude';

type SplashScreenProps = {
  onFinish: () => void;
};

function SplashScreen({ onFinish }: SplashScreenProps) {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const opacity = useSharedValue(1);
  const trophyScale = useSharedValue(0.85);
  const glowOpacity = useSharedValue(0.4);

  const handleFinish = React.useCallback(() => {
    onFinish();
  }, [onFinish]);

  React.useEffect(() => {
    trophyScale.value = withTiming(1, {
      duration: 900,
      easing: Easing.out(Easing.cubic),
    });

    glowOpacity.value = withDelay(
      300,
      withRepeat(
        withTiming(0.75, {
          duration: 1800,
          easing: Easing.inOut(Easing.ease),
        }),
        -1,
        true
      )
    );

    const fadeTimer = setTimeout(() => {
      opacity.value = withTiming(
        0,
        {
          duration: FADE_OUT_MS,
          easing: Easing.inOut(Easing.ease),
        },
        (finished) => {
          if (finished) {
            runOnJS(handleFinish)();
          }
        }
      );
    }, SPLASH_HOLD_MS);

    return () => clearTimeout(fadeTimer);
  }, [glowOpacity, handleFinish, opacity, trophyScale]);

  const containerStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  const trophyStyle = useAnimatedStyle(() => ({
    transform: [{ scale: trophyScale.value }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
  }));

  return (
    <Animated.View style={[{ flex: 1 }, containerStyle]}>
      <LinearGradient
        colors={['#1A0810', '#2D0A18', '#4A1530', '#2D0A18', '#1A0810']}
        locations={[0, 0.25, 0.5, 0.75, 1]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={{ flex: 1 }}>
        <BubbleBackground />

        <View className="flex-1 items-center justify-center px-8">
          <Animated.View entering={FadeIn.duration(600)} className="items-center">
            <View
              className="items-center justify-center"
              style={{ width: TROPHY_SIZE, height: TROPHY_SIZE }}>
              <Animated.View
                style={[
                  {
                    position: 'absolute',
                    top: (TROPHY_SIZE - GLOW_SIZE) / 2,
                    left: (TROPHY_SIZE - GLOW_SIZE) / 2,
                    width: GLOW_SIZE,
                    height: GLOW_SIZE,
                    borderRadius: GLOW_SIZE / 2,
                    backgroundColor: 'hsla(40, 85%, 55%, 0.18)',
                  },
                  glowStyle,
                ]}
              />

              <Animated.View style={trophyStyle}>
                <Icon as={Trophy} size={72} className="text-secondary" strokeWidth={1.5} />
              </Animated.View>
            </View>

            <TranslatedText
              variant="titleBold"
              className="mt-16 text-center text-4xl tracking-wide text-foreground">
              {t.splash.title}
            </TranslatedText>

            <TranslatedText
              variant="bodyMedium"
              className="mt-2 text-center text-base text-muted-foreground">
              {t.splash.subtitle}
            </TranslatedText>
          </Animated.View>
        </View>

        <View
          className="items-center"
          style={{ paddingBottom: Math.max(insets.bottom, 16) + 56 }}>
          <Text
            style={{
              fontFamily: 'Inter_400Regular',
              fontSize: 13,
              color: 'hsla(340, 10%, 65%, 0.8)',
              marginBottom: 14,
              letterSpacing: 0.3,
            }}>
            {CREATOR_LABEL}
          </Text>
          <LoadingBar />
        </View>
      </LinearGradient>
    </Animated.View>
  );
}

export { SplashScreen };
