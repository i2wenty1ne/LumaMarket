import { observer } from 'mobx-react-lite';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown, FadeOutDown } from 'react-native-reanimated';

import { formatMoney } from '@/shared/lib/money';
import { borderRadius, colors, spacing, typography } from '@/shared/theme';

import { useStores } from '@/stores/useStores';

type FloatingCartBarProps = {
  onPress: () => void;
};

export const FloatingCartBar = observer(({ onPress }: FloatingCartBarProps) => {
  const { t } = useTranslation();
  const { cartStore } = useStores();

  if (cartStore.totalQuantity === 0) {
    return null;
  }

  return (
    <Animated.View
      entering={FadeInDown.springify()}
      exiting={FadeOutDown}
      style={styles.wrap}
    >
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        style={styles.bar}
      >
        <View>
          <Text style={styles.title}>{t('catalog.cart')}</Text>
          <Text style={styles.subtitle}>
            {t('cart.itemsCount', { count: cartStore.totalQuantity })}
          </Text>
        </View>
        <View style={styles.amountBlock}>
          <Text style={styles.amount}>
            {formatMoney(cartStore.totalAmount)}
          </Text>
          {!cartStore.hasReachedMinimumAmount && (
            <Text style={styles.minimum}>
              {t('cart.minimumLeft', {
                amount: formatMoney(cartStore.amountToMinimum),
              })}
            </Text>
          )}
        </View>
      </Pressable>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  wrap: {
    bottom: spacing.lg,
    left: spacing.lg,
    position: 'absolute',
    right: spacing.lg,
  },
  bar: {
    alignItems: 'center',
    backgroundColor: colors.ink,
    borderRadius: borderRadius.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 68,
    paddingHorizontal: spacing.lg,
  },
  title: {
    color: colors.white,
    ...typography.cardTitle,
  },
  subtitle: {
    color: colors.inkMuted,
    ...typography.caption,
    marginTop: 2,
  },
  amountBlock: {
    alignItems: 'flex-end',
    flexShrink: 1,
    marginLeft: spacing.md,
  },
  amount: {
    color: colors.white,
    ...typography.price,
  },
  minimum: {
    color: colors.brandGold,
    ...typography.tiny,
    marginTop: 2,
    textAlign: 'right',
  },
});
