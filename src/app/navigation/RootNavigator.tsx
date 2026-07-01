import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { observer } from 'mobx-react-lite';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type {
  MainTabsParamList,
  RootStackParamList,
} from '@/app/navigation/navigation.types';

import { CartScreen } from '@/screens/CartScreen/CartScreen';
import { CatalogScreen } from '@/screens/CatalogScreen/CatalogScreen';
import { OrderSuccessScreen } from '@/screens/OrderSuccessScreen/OrderSuccessScreen';
import { WelcomeScreen } from '@/screens/WelcomeScreen/WelcomeScreen';

import { colors, typography } from '@/shared/theme';

import { useStores } from '@/stores/useStores';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabsParamList>();

export function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Welcome"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="MainTabs" component={MainTabs} />
        <Stack.Screen name="OrderSuccess" component={OrderSuccessScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const MainTabs = observer(() => {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { cartStore } = useStores();
  const tabBarHeight = 58 + insets.bottom;

  return (
    <Tab.Navigator
      initialRouteName="Catalog"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarItemStyle: styles.tabBarItem,
        tabBarLabelPosition: 'below-icon',
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          height: tabBarHeight,
          paddingBottom: Math.max(insets.bottom, 8),
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          ...typography.tabLabel,
        },
      }}
    >
      <Tab.Screen
        name="Catalog"
        component={CatalogScreen}
        options={{
          tabBarLabel: t('catalog.title'),
        }}
      />
      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{
          tabBarBadge:
            cartStore.totalQuantity > 0 ? cartStore.totalQuantity : undefined,
          tabBarLabel: t('cart.title'),
        }}
      />
    </Tab.Navigator>
  );
});

const styles = StyleSheet.create({
  tabBarItem: {
    paddingVertical: 0,
  },
  tabIcon: {
    ...typography.tabIcon,
  },
});
