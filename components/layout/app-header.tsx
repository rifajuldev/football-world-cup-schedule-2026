import { Icon } from '@/components/ui/icon';
import { TranslatedText } from '@/components/i18n/translated-text';
import { cn } from '@/lib/utils';
import { router } from 'expo-router';
import type { LucideIcon } from 'lucide-react-native';
import { ArrowLeft, Menu } from 'lucide-react-native';
import * as React from 'react';
import { Pressable, View, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type HeaderAction = {
  icon?: LucideIcon;
  label?: string;
  onPress?: () => void;
  element?: React.ReactNode;
  accessibilityLabel?: string;
};

type AppHeaderProps = {
  /** Page title shown in the center */
  title: string;
  /** Show back button on the left — navigates back on press */
  showBack?: boolean;
  /** Show menu button on the left — calls onMenuPress */
  showMenu?: boolean;
  onMenuPress?: () => void;
  onBackPress?: () => void;
  /** Custom left slot — overrides showBack/showMenu when provided */
  left?: React.ReactNode;
  /** Custom right slot — overrides rightAction when provided */
  right?: React.ReactNode;
  /** Single right-side action button */
  rightAction?: HeaderAction;
  /** Multiple right-side action buttons */
  rightActions?: HeaderAction[];
  /** Transparent header (for hero overlays) */
  transparent?: boolean;
  /** Extra classes for the header container */
  className?: string;
  /** Extra classes for the title */
  titleClassName?: string;
  style?: ViewStyle;
};

function HeaderIconButton({
  action,
  position,
}: {
  action: HeaderAction;
  position: 'left' | 'right';
}) {
  const IconComponent = action.icon;

  if (action.element) {
    return <View className="min-w-10 items-center justify-center">{action.element}</View>;
  }

  return (
    <Pressable
      accessibilityLabel={action.accessibilityLabel ?? action.label}
      accessibilityRole="button"
      onPress={action.onPress}
      hitSlop={8}
      className={cn(
        'h-10 w-10 items-center justify-center rounded-full active:bg-white/10',
        position === 'left' ? '-ml-1' : '-mr-1'
      )}>
      {IconComponent ? (
        <Icon as={IconComponent} className="text-foreground" size={22} />
      ) : (
        <TranslatedText variant="bodyMedium" className="text-sm text-secondary">
          {action.label}
        </TranslatedText>
      )}
    </Pressable>
  );
}

function AppHeader({
  title,
  showBack = false,
  showMenu = false,
  onMenuPress,
  onBackPress,
  left,
  right,
  rightAction,
  rightActions,
  transparent = false,
  className,
  titleClassName,
  style,
}: AppHeaderProps) {
  const insets = useSafeAreaInsets();

  const handleBack = React.useCallback(() => {
    if (onBackPress) {
      onBackPress();
      return;
    }
    if (router.canGoBack()) {
      router.back();
    }
  }, [onBackPress]);

  const leftContent =
    left ??
    (showMenu ? (
      <HeaderIconButton
        action={{ icon: Menu, onPress: onMenuPress, accessibilityLabel: 'Open menu' }}
        position="left"
      />
    ) : showBack ? (
      <HeaderIconButton
        action={{ icon: ArrowLeft, onPress: handleBack, accessibilityLabel: 'Go back' }}
        position="left"
      />
    ) : (
      <View className="w-10" />
    ));

  const rightContent =
    right ??
    (rightActions && rightActions.length > 0 ? (
      <View className="flex-row items-center gap-1">
        {rightActions.map((action, index) => (
          <HeaderIconButton key={index} action={action} position="right" />
        ))}
      </View>
    ) : rightAction ? (
      <HeaderIconButton action={rightAction} position="right" />
    ) : (
      <View className="w-10" />
    ));

  return (
    <View
      style={[{ paddingTop: insets.top }, style]}
      className={cn(
        'border-b border-border/40 px-4 pb-3',
        transparent ? 'bg-transparent' : 'bg-primary',
        className
      )}>
      <View className="min-h-11 flex-row items-center justify-between">
        <View className="w-10 items-start">{leftContent}</View>

        <TranslatedText
          variant="titleBold"
          numberOfLines={1}
          className={cn('flex-1 text-center text-base text-foreground', titleClassName)}>
          {title}
        </TranslatedText>

        <View className="w-10 items-end">{rightContent}</View>
      </View>
    </View>
  );
}

export { AppHeader };
export type { AppHeaderProps, HeaderAction };
