import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import { ProductVisual } from '@/features/catalog/components/ProductVisual';
import type { Product } from '@/features/catalog/model/product';

import { formatMoney } from '@/shared/lib/money';
import { borderRadius, colors, spacing, typography } from '@/shared/theme';

const SWIPE_LIMIT = 96;
const ADD_THRESHOLD = 56;
const REMOVE_THRESHOLD = -56;

type SwipeableProductCardProps = {
  product: Product;
  locale: 'ru' | 'en';
  quantity: number;
  onAdd: (productId: string) => void;
  onDecrease: (productId: string) => void;
};

export const SwipeableProductCard = React.memo(
  ({
    product,
    locale,
    quantity,
    onAdd,
    onDecrease,
  }: SwipeableProductCardProps) => {
    const translateX = useSharedValue(0);

    React.useEffect(() => {
      translateX.value = 0;
    }, [product.id, translateX]);

    const panGesture = React.useMemo(
      () =>
        Gesture.Pan()
          .activeOffsetX([-12, 12])
          .onUpdate(event => {
            const nextValue = Math.max(
              -SWIPE_LIMIT,
              Math.min(SWIPE_LIMIT, event.translationX),
            );

            translateX.value = nextValue;
          })
          .onEnd(() => {
            if (translateX.value > ADD_THRESHOLD) {
              runOnJS(onAdd)(product.id);
            }

            if (translateX.value < REMOVE_THRESHOLD) {
              runOnJS(onDecrease)(product.id);
            }

            translateX.value = withSpring(0);
          }),
      [onAdd, onDecrease, product.id, translateX],
    );

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ translateX: translateX.value }],
    }));

    return (
      <GestureDetector gesture={panGesture}>
        <Animated.View style={[styles.card, animatedStyle]}>
          <ProductVisual product={product} />

          <View style={styles.content}>
            <View style={styles.titleRow}>
              <Text numberOfLines={1} style={styles.title}>
                {product.title[locale]}
              </Text>
              <Text style={styles.price}>{formatMoney(product.price)}</Text>
            </View>

            <Text numberOfLines={2} style={styles.description}>
              {product.description[locale]}
            </Text>

            <View style={styles.footer}>
              <Text style={styles.weight}>{product.weight[locale]}</Text>
              <View style={styles.controls}>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => onDecrease(product.id)}
                  style={[
                    styles.quantityButton,
                    quantity === 0 && styles.disabled,
                  ]}
                >
                  <Text style={styles.quantityButtonText}>-</Text>
                </Pressable>
                <Text style={styles.quantity}>{quantity}</Text>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => onAdd(product.id)}
                  style={styles.quantityButton}
                >
                  <Text style={styles.quantityButtonText}>+</Text>
                </Pressable>
              </View>
            </View>
          </View>
        </Animated.View>
      </GestureDetector>
    );
  },
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    borderWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    gap: spacing.md,
    marginHorizontal: spacing.lg,
    marginVertical: spacing.xs,
    padding: spacing.md,
  },
  content: {
    flex: 1,
    gap: spacing.xs,
    minWidth: 0,
  },
  titleRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
    justifyContent: 'space-between',
  },
  title: {
    color: colors.text,
    flex: 1,
    ...typography.cardTitleStrong,
  },
  price: {
    color: colors.primary,
    ...typography.price,
  },
  description: {
    color: colors.textMuted,
    ...typography.bodySmall,
  },
  footer: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  weight: {
    color: colors.textMuted,
    ...typography.captionStrong,
  },
  controls: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
  },
  quantityButton: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: borderRadius.sm,
    height: 30,
    justifyContent: 'center',
    width: 30,
  },
  disabled: {
    opacity: 0.35,
  },
  quantityButtonText: {
    color: colors.white,
    ...typography.quantityControl,
  },
  quantity: {
    color: colors.text,
    ...typography.smallButton,
    minWidth: 20,
    textAlign: 'center',
  },
});
