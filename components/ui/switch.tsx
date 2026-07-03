import { cn } from '@/lib/utils';
import * as React from 'react';
import { Pressable } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

type SwitchProps = {
  value: boolean;
  onValueChange: (value: boolean) => void;
  disabled?: boolean;
  className?: string;
};

function Switch({ value, onValueChange, disabled, className }: SwitchProps) {
  const offset = useSharedValue(value ? 20 : 2);

  React.useEffect(() => {
    offset.value = withSpring(value ? 20 : 2, { damping: 18, stiffness: 220 });
  }, [value, offset]);

  const thumbStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: offset.value }],
  }));

  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked: value, disabled }}
      disabled={disabled}
      onPress={() => onValueChange(!value)}
      className={cn(
        'h-7 w-12 justify-center rounded-full px-0.5',
        value ? 'bg-destructive' : 'bg-muted',
        disabled && 'opacity-50',
        className
      )}>
      <Animated.View
        style={thumbStyle}
        className="h-6 w-6 rounded-full bg-white"
      />
    </Pressable>
  );
}

export { Switch };
