import { THEME } from '@/lib/theme';
import { LinearGradient } from 'expo-linear-gradient';
import * as React from 'react';
import { View } from 'react-native';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

const BAR_WIDTH = 68;
const BAR_HEIGHT = 3;
const SHIMMER_WIDTH = 40;

function LoadingBar() {
  const progress = useSharedValue(0);

  React.useEffect(() => {
    progress.value = withRepeat(
      withTiming(1, {
        duration: 1300,
        easing: Easing.bezier(0.45, 0.05, 0.55, 0.95),
      }),
      -1,
      false
    );
  }, [progress]);

  const shimmerStyle = useAnimatedStyle(() => {
    const travel = BAR_WIDTH + SHIMMER_WIDTH;
    const opacity = interpolate(progress.value, [0, 0.12, 0.88, 1], [0, 1, 1, 0]);

    return {
      opacity,
      transform: [
        {
          translateX: -SHIMMER_WIDTH + progress.value * travel,
        },
      ],
    };
  });

  return (
    <View
      style={{
        width: BAR_WIDTH,
        height: BAR_HEIGHT,
        borderRadius: BAR_HEIGHT / 2,
        backgroundColor: 'hsla(342, 30%, 22%, 0.8)',
        overflow: 'hidden',
      }}>
      <Animated.View
        style={[
          {
            position: 'absolute',
            width: SHIMMER_WIDTH,
            height: BAR_HEIGHT,
          },
          shimmerStyle,
        ]}>
        <LinearGradient
          colors={[
            'transparent',
            'hsla(40, 85%, 55%, 0.15)',
            THEME.secondary,
            'hsla(40, 90%, 68%, 1)',
            THEME.secondary,
            'hsla(40, 85%, 55%, 0.15)',
            'transparent',
          ]}
          locations={[0, 0.15, 0.35, 0.5, 0.65, 0.85, 1]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={{ flex: 1 }}
        />
      </Animated.View>
    </View>
  );
}

export { LoadingBar };
