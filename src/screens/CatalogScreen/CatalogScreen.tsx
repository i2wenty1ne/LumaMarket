import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import React from 'react';
import {
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import { useSharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { MainTabsParamList } from '@/app/navigation/navigation.types';

import {
  CollapsibleCatalogHeader,
  getExpandedCatalogHeaderHeight,
} from '@/features/catalog/components/CollapsibleCatalogHeader';
import { ProductsList } from '@/features/catalog/components/ProductsList';

import { AppScreen } from '@/shared/ui/AppScreen';

type Props = BottomTabScreenProps<MainTabsParamList, 'Catalog'>;

export function CatalogScreen(_props: Props) {
  const scrollY = useSharedValue(0);
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();
  const handleScroll = React.useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      scrollY.value = event.nativeEvent.contentOffset.y;
    },
    [scrollY],
  );

  return (
    <AppScreen edges={{ top: false, bottom: false }}>
      <ProductsList
        contentBottomInset={tabBarHeight}
        contentTopInset={getExpandedCatalogHeaderHeight(insets.top) + 12}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      />
      <CollapsibleCatalogHeader scrollY={scrollY} />
    </AppScreen>
  );
}
