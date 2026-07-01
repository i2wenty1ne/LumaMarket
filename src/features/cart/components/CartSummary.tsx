import { observer } from 'mobx-react-lite';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

import { formatMoney } from '@/shared/lib/money';
import { borderRadius, colors, spacing, typography } from '@/shared/theme';

import { useStores } from '@/stores/useStores';

export const CartSummary = observer(() => {
  const { t } = useTranslation();
  const { cartStore } = useStores();
  const progress = cartStore.hasReachedMinimumAmount
    ? 1
    : Math.min(cartStore.totalAmount / 1000, 1);

  return (
    <View style={styles.summary}>
      <View style={styles.row}>
        <Text style={styles.label}>{t('common.total')}</Text>
        <Text style={styles.amount}>{formatMoney(cartStore.totalAmount)}</Text>
      </View>
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { flex: progress }]} />
        <View style={{ flex: 1 - progress }} />
      </View>
      <Text
        style={[
          styles.minimum,
          cartStore.hasReachedMinimumAmount && styles.minimumReached,
        ]}
      >
        {cartStore.hasReachedMinimumAmount
          ? t('cart.minimumReached')
          : t('cart.minimumLeft', {
              amount: formatMoney(cartStore.amountToMinimum),
            })}
      </Text>
    </View>
  );
});

const styles = StyleSheet.create({
  summary: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    borderWidth: StyleSheet.hairlineWidth,
    gap: spacing.md,
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
    padding: spacing.lg,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  label: {
    color: colors.textMuted,
    ...typography.smallButton,
  },
  amount: {
    color: colors.text,
    ...typography.amount,
  },
  progressTrack: {
    backgroundColor: colors.surfaceMuted,
    borderRadius: borderRadius.sm,
    flexDirection: 'row',
    height: 8,
    overflow: 'hidden',
  },
  progressFill: {
    backgroundColor: colors.primary,
  },
  minimum: {
    color: colors.warning,
    ...typography.bodySmallStrong,
  },
  minimumReached: {
    color: colors.success,
  },
});
