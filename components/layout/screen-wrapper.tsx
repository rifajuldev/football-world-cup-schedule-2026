import { AppHeader, type AppHeaderProps } from '@/components/layout/app-header';
import { useDrawer } from '@/context/drawer-context';
import { cn } from '@/lib/utils';
import * as React from 'react';
import { ScrollView, View, type ScrollViewProps } from 'react-native';

type ScreenWrapperProps = {
  children: React.ReactNode;
  header?: AppHeaderProps | false;
  scrollable?: boolean;
  scrollProps?: ScrollViewProps;
  className?: string;
  contentClassName?: string;
};

function ScreenWrapper({
  children,
  header,
  scrollable = true,
  scrollProps,
  className,
  contentClassName,
}: ScreenWrapperProps) {
  const { open } = useDrawer();

  const headerProps: AppHeaderProps | null =
    header === false
      ? null
      : header
        ? { showMenu: true, onMenuPress: open, ...header }
        : null;

  const content = scrollable ? (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerClassName={cn('pb-28', contentClassName)}
      {...scrollProps}>
      {children}
    </ScrollView>
  ) : (
    <View className={cn('flex-1 pb-28', contentClassName)}>{children}</View>
  );

  return (
    <View className={cn('flex-1 bg-background', className)}>
      {headerProps && <AppHeader {...headerProps} />}
      {content}
    </View>
  );
}

export { ScreenWrapper };
