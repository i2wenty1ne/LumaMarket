import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import type { Product } from '@/features/catalog/model/product';
import { PRODUCT_CATEGORIES } from '@/features/catalog/model/product';

import { borderRadius, colors, typography } from '@/shared/theme';

type ProductVisualProps = {
  product: Product;
};

export const ProductVisual = React.memo(({ product }: ProductVisualProps) => {
  const category = PRODUCT_CATEGORIES.find(
    item => item.id === product.categoryId,
  );
  const initials = product.title.en
    .split(' ')
    .slice(0, 2)
    .map(part => part[0])
    .join('');

  return (
    <View
      style={[
        styles.visual,
        {
          backgroundColor: category?.color ?? colors.primary,
        },
      ]}
    >
      <Text style={styles.visualText}>{initials}</Text>
    </View>
  );
});

const styles = StyleSheet.create({
  visual: {
    alignItems: 'center',
    borderRadius: borderRadius.md,
    height: 72,
    justifyContent: 'center',
    width: 72,
  },
  visualText: {
    color: colors.white,
    ...typography.productVisual,
  },
});
