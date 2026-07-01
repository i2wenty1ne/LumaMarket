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

const DELETE_THRESHOLD = -72;

type SwipeableCartItemRowProps = {
  product: Product;
  locale: 'ru' | 'en';
  quantity: number;
  onAdd: (productId: string) => void;
  onDecrease: (productId: string) => void;
  onRemove: (productId: string) => void;
};

export const SwipeableCartItemRow = React.memo(
  ({
    product,
    locale,
    quantity,
    onAdd,
    onDecrease,
    onRemove,
  }: SwipeableCartItemRowProps) => {
    const translateX = useSharedValue(0);

    React.useEffect(() => {
      translateX.value = 0;
    }, [product.id, translateX]);

    const panGesture = React.useMemo(
      () =>
        Gesture.Pan()
          .activeOffsetX([-12, 12])
          .onUpdate(event => {
            translateX.value = Math.max(-104, Math.min(0, event.translationX));
          })
          .onEnd(() => {
            if (translateX.value < DELETE_THRESHOLD) {
              runOnJS(onRemove)(product.id);
            }

            translateX.value = withSpring(0);
          }),
      [onRemove, product.id, translateX],
    );

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ translateX: translateX.value }],
    }));

    return (
      <GestureDetector gesture={panGesture}>
        <Animated.View style={[styles.row, animatedStyle]}>
          <ProductVisual product={product} />
          <View style={styles.content}>
            <Text numberOfLines={1} style={styles.title}>
              {product.title[locale]}
            </Text>
            <Text style={styles.price}>
              {formatMoney(product.price * quantity)}
            </Text>
            <View style={styles.controls}>
              <Pressable
                accessibilityRole="button"
                onPress={() => onDecrease(product.id)}
                style={styles.button}
              >
                <Text style={styles.buttonText}>-</Text>
              </Pressable>
              <Text style={styles.quantity}>{quantity}</Text>
              <Pressable
                accessibilityRole="button"
                onPress={() => onAdd(product.id)}
                style={styles.button}
              >
                <Text style={styles.buttonText}>+</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                onPress={() => onRemove(product.id)}
                style={styles.removeButton}
              >
                <Text style={styles.removeText}>×</Text>
              </Pressable>
            </View>
          </View>
        </Animated.View>
      </GestureDetector>
    );
  },
);

const styles = StyleSheet.create({
  row: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    borderWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    gap: spacing.md,
    marginHorizontal: spacing.lg,
    marginTop: spacing.sm,
    padding: spacing.md,
  },
  content: {
    flex: 1,
    gap: spacing.xs,
    minWidth: 0,
  },
  title: {
    color: colors.text,
    ...typography.cardTitle,
  },
  price: {
    color: colors.primary,
    ...typography.bodySmallStrong,
  },
  controls: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
  },
  button: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: borderRadius.sm,
    height: 30,
    justifyContent: 'center',
    width: 30,
  },
  buttonText: {
    color: colors.white,
    ...typography.quantityControl,
  },
  quantity: {
    color: colors.text,
    ...typography.price,
    minWidth: 24,
    textAlign: 'center',
  },
  removeButton: {
    alignItems: 'center',
    backgroundColor: colors.danger,
    borderRadius: borderRadius.sm,
    height: 30,
    justifyContent: 'center',
    marginLeft: 'auto',
    width: 30,
  },
  removeText: {
    color: colors.white,
    ...typography.removeControl,
  },
});
