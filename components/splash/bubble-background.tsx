import { THEME } from '@/lib/theme';
import * as React from 'react';
import { useWindowDimensions } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

type BubbleConfig = {
  id: number;
  size: number;
  left: number;
  opacity: number;
  duration: number;
  delay: number;
  startOffset: number;
};

const BUBBLES: BubbleConfig[] = [
  { id: 0, size: 6, left: 0.08, opacity: 0.35, duration: 5200, delay: 0, startOffset: 0.12 },
  { id: 1, size: 4, left: 0.18, opacity: 0.25, duration: 4800, delay: 400, startOffset: 0.45 },
  { id: 2, size: 8, left: 0.28, opacity: 0.4, duration: 5600, delay: 800, startOffset: 0.72 },
  { id: 3, size: 5, left: 0.38, opacity: 0.3, duration: 5000, delay: 200, startOffset: 0.28 },
  { id: 4, size: 10, left: 0.48, opacity: 0.45, duration: 6000, delay: 600, startOffset: 0.58 },
  { id: 5, size: 4, left: 0.58, opacity: 0.2, duration: 4600, delay: 1000, startOffset: 0.85 },
  { id: 6, size: 7, left: 0.68, opacity: 0.35, duration: 5400, delay: 300, startOffset: 0.35 },
  { id: 7, size: 5, left: 0.78, opacity: 0.28, duration: 4900, delay: 700, startOffset: 0.62 },
  { id: 8, size: 9, left: 0.88, opacity: 0.38, duration: 5800, delay: 500, startOffset: 0.18 },
  { id: 9, size: 6, left: 0.14, opacity: 0.32, duration: 5100, delay: 1200, startOffset: 0.48 },
  { id: 10, size: 4, left: 0.34, opacity: 0.22, duration: 4700, delay: 900, startOffset: 0.78 },
  { id: 11, size: 8, left: 0.54, opacity: 0.42, duration: 5500, delay: 1500, startOffset: 0.08 },
  { id: 12, size: 5, left: 0.74, opacity: 0.3, duration: 5000, delay: 1100, startOffset: 0.52 },
  { id: 13, size: 7, left: 0.94, opacity: 0.35, duration: 5300, delay: 1400, startOffset: 0.38 },
  { id: 14, size: 6, left: 0.44, opacity: 0.28, duration: 4900, delay: 1800, startOffset: 0.68 },
  { id: 15, size: 4, left: 0.64, opacity: 0.24, duration: 4800, delay: 1600, startOffset: 0.22 },
  { id: 16, size: 9, left: 0.24, opacity: 0.4, duration: 5700, delay: 2000, startOffset: 0.55 },
  { id: 17, size: 5, left: 0.84, opacity: 0.26, duration: 5100, delay: 2200, startOffset: 0.42 },
  { id: 18, size: 7, left: 0.04, opacity: 0.33, duration: 5400, delay: 2400, startOffset: 0.75 },
  { id: 19, size: 6, left: 0.96, opacity: 0.3, duration: 5000, delay: 2600, startOffset: 0.32 },
];

const BUBBLE_SPAWN_OFFSET = 100;

function RisingBubble({ config, screenHeight }: { config: BubbleConfig; screenHeight: number }) {
  const progress = useSharedValue(0);

  React.useEffect(() => {
    progress.value = withDelay(
      config.delay,
      withRepeat(
        withTiming(1, {
          duration: config.duration,
          easing: Easing.linear,
        }),
        -1,
        false
      )
    );
  }, [config.delay, config.duration, progress]);

  const travelDistance = screenHeight + config.size;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: -(config.startOffset * travelDistance + progress.value * travelDistance),
      },
    ],
  }));

  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          left: `${config.left * 100}%`,
          bottom: BUBBLE_SPAWN_OFFSET,
          width: config.size,
          height: config.size,
          borderRadius: config.size / 2,
          backgroundColor: THEME.secondary,
          opacity: config.opacity,
        },
        animatedStyle,
      ]}
    />
  );
}

function BubbleBackground() {
  const { height } = useWindowDimensions();

  return (
    <Animated.View
      pointerEvents="none"
      style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      {BUBBLES.map((bubble) => (
        <RisingBubble key={bubble.id} config={bubble} screenHeight={height} />
      ))}
    </Animated.View>
  );
}

export { BubbleBackground };
