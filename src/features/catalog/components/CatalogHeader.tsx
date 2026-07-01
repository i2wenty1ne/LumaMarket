import { observer } from 'mobx-react-lite';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { borderRadius, colors, spacing, typography } from '@/shared/theme';

import { useStores } from '@/stores/useStores';

type CatalogHeaderProps = {
  onOpenCart: () => void;
};

export const CatalogHeader = observer(({ onOpenCart }: CatalogHeaderProps) => {
  const { t } = useTranslation();
  const { cartStore } = useStores();

  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.title}>{t('catalog.title')}</Text>
        <Text style={styles.subtitle}>{t('catalog.subtitle')}</Text>
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={onOpenCart}
        style={styles.cartButton}
      >
        <Text style={styles.cartButtonText}>
          {t('catalog.cart')} · {cartStore.totalQuantity}
        </Text>
      </Pressable>
    </View>
  );
});

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  title: {
    color: colors.text,
    ...typography.catalogTitle,
  },
  subtitle: {
    color: colors.textMuted,
    ...typography.body,
    marginTop: 2,
  },
  cartButton: {
    backgroundColor: colors.ink,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  cartButtonText: {
    color: colors.white,
    ...typography.smallButton,
  },
});
