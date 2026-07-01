import { FlashList } from '@shopify/flash-list';
import { observer } from 'mobx-react-lite';
import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  ActivityIndicator,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { ProductCard } from '@/features/catalog/components/ProductCard';
import type { Product } from '@/features/catalog/model/product';

import { colors, spacing, typography } from '@/shared/theme';

import { useStores } from '@/stores/useStores';

type ProductsListProps = {
  contentBottomInset?: number;
  contentTopInset?: number;
  onScroll?: (event: NativeSyntheticEvent<NativeScrollEvent>) => void;
  scrollEventThrottle?: number;
};

export const ProductsList = observer(
  ({
    contentBottomInset = 0,
    contentTopInset = 0,
    onScroll,
    scrollEventThrottle = 16,
  }: ProductsListProps) => {
    const { t } = useTranslation();
    const { catalogStore, localeStore } = useStores();
    const listContentStyle = React.useMemo(
      () => [
        styles.listContent,
        {
          paddingBottom: contentBottomInset + spacing.lg,
          paddingTop: contentTopInset,
        },
      ],
      [contentBottomInset, contentTopInset],
    );
    const centerStyle = React.useMemo(
      () => [styles.center, { paddingTop: contentTopInset + spacing.xl }],
      [contentTopInset],
    );

    React.useEffect(() => {
      catalogStore.loadProducts();
    }, [catalogStore]);

    const renderItem = React.useCallback(
      ({ item }: { item: Product }) => <ProductCard product={item} />,
      [],
    );

    const keyExtractor = React.useCallback((item: Product) => item.id, []);

    if (catalogStore.isLoading) {
      return (
        <View style={centerStyle}>
          <ActivityIndicator color={colors.primary} />
          <Text style={styles.centerText}>{t('common.loading')}</Text>
        </View>
      );
    }

    if (catalogStore.filteredProducts.length === 0) {
      return (
        <View style={centerStyle}>
          <Text style={styles.centerText}>{t('catalog.empty')}</Text>
        </View>
      );
    }

    return (
      <FlashList
        data={catalogStore.filteredProducts}
        drawDistance={420}
        keyExtractor={keyExtractor}
        keyboardShouldPersistTaps="handled"
        onScroll={onScroll}
        renderItem={renderItem}
        scrollEventThrottle={scrollEventThrottle}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={listContentStyle}
        extraData={localeStore.currentLocale}
        style={styles.list}
      />
    );
  },
);

const styles = StyleSheet.create({
  list: {
    flex: 1,
  },
  center: {
    alignItems: 'center',
    flex: 1,
    gap: spacing.sm,
    justifyContent: 'center',
    padding: spacing.xl,
  },
  centerText: {
    color: colors.textMuted,
    ...typography.smallButton,
  },
  listContent: {
    paddingBottom: spacing.lg,
  },
});
