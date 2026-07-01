import { observer } from 'mobx-react-lite';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

import {
  PRODUCT_CATEGORIES,
  type ProductCategoryFilterId,
} from '@/features/catalog/model/product';

import { borderRadius, colors, spacing, typography } from '@/shared/theme';

import { useStores } from '@/stores/useStores';

export const CategoryTabs = observer(() => {
  const { t } = useTranslation();
  const { catalogStore } = useStores();
  const tabs: { id: ProductCategoryFilterId; title: string }[] = [
    { id: 'all', title: t('catalog.all') },
    ...PRODUCT_CATEGORIES.map(category => ({
      id: category.id,
      title: t(category.titleKey),
    })),
  ];

  return (
    <ScrollView
      horizontal
      contentContainerStyle={styles.content}
      showsHorizontalScrollIndicator={false}
    >
      {tabs.map(tab => {
        const isSelected = catalogStore.selectedCategoryId === tab.id;

        return (
          <Pressable
            key={tab.id}
            accessibilityRole="button"
            onPress={() => catalogStore.selectCategory(tab.id)}
            style={[styles.tab, isSelected && styles.selectedTab]}
          >
            <Text
              numberOfLines={1}
              style={[styles.tabText, isSelected && styles.selectedTabText]}
            >
              {tab.title}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
});

const styles = StyleSheet.create({
  content: {
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  tab: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    borderWidth: StyleSheet.hairlineWidth,
    minHeight: 38,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  selectedTab: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  tabText: {
    color: colors.textMuted,
    ...typography.bodySmallStrong,
  },
  selectedTabText: {
    color: colors.white,
  },
});
