import React from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors } from '@/shared/theme';

type AppScreenProps = {
  children: React.ReactNode;
  edges?: {
    top?: boolean;
    bottom?: boolean;
  };
  style?: ViewStyle;
};

export function AppScreen({
  children,
  edges = { top: true, bottom: true },
  style,
}: AppScreenProps) {
  const insets = useSafeAreaInsets();
  const insetStyle = React.useMemo(
    () => ({
      paddingTop: edges.top ? insets.top : 0,
      paddingBottom: edges.bottom ? insets.bottom : 0,
    }),
    [edges.bottom, edges.top, insets.bottom, insets.top],
  );

  return <View style={[styles.container, insetStyle, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    flex: 1,
  },
});
