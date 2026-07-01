import React from 'react';
import { StatusBar } from 'react-native';

import { RootNavigator } from '@/app/navigation/RootNavigator';
import { AppProviders } from '@/app/providers/AppProviders';

import { colors } from '@/shared/theme';

export function App() {
  return (
    <AppProviders>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <RootNavigator />
    </AppProviders>
  );
}
