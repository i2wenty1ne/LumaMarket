import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { OrderSnapshot } from '@/features/checkout/model/orderSnapshot';

import { formatMoney } from '@/shared/lib/money';
import { borderRadius, colors, spacing, typography } from '@/shared/theme';
import { PrimaryButton } from '@/shared/ui/PrimaryButton';

const SHEET_HEIGHT = 520;
const CLOSE_THRESHOLD = 90;

type CheckoutConfirmationBottomSheetProps = {
  visible: boolean;
  snapshot: OrderSnapshot;
  isSubmitting: boolean;
  errorMessage?: string;
  onClose: () => void;
  onConfirm: () => void;
};

export function CheckoutConfirmationBottomSheet({
  visible,
  snapshot,
  isSubmitting,
  errorMessage,
  onClose,
  onConfirm,
}: CheckoutConfirmationBottomSheetProps) {
  const { t } = useTranslation();
  const translateY = useSharedValue(SHEET_HEIGHT);
  const { bottom } = useSafeAreaInsets();

  React.useEffect(() => {
    translateY.value = visible ? withSpring(0) : SHEET_HEIGHT;
  }, [translateY, visible]);

  const closeWithAnimation = React.useCallback(() => {
    translateY.value = withSpring(SHEET_HEIGHT, undefined, finished => {
      if (finished) {
        runOnJS(onClose)();
      }
    });
  }, [onClose, translateY]);

  const panGesture = React.useMemo(
    () =>
      Gesture.Pan()
        .activeOffsetY([-12, 12])
        .onUpdate(event => {
          translateY.value = Math.max(0, event.translationY);
        })
        .onEnd(() => {
          if (translateY.value > CLOSE_THRESHOLD) {
            translateY.value = withSpring(SHEET_HEIGHT, undefined, finished => {
              if (finished) {
                runOnJS(onClose)();
              }
            });
            return;
          }

          translateY.value = withSpring(0);
        }),
    [onClose, translateY],
  );

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    paddingBottom: bottom + spacing.lg,
  }));

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <Pressable style={styles.backdrop} onPress={closeWithAnimation} />
        <GestureDetector gesture={panGesture}>
          <Animated.View style={[styles.sheet, animatedStyle]}>
            <View style={styles.handle} />
            <Text style={styles.title}>{t('checkout.title')}</Text>
            <Text style={styles.subtitle}>{t('checkout.subtitle')}</Text>

            <ScrollView
              style={styles.scroll}
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}
            >
              {snapshot.items.map(item => (
                <View key={item.productId} style={styles.itemRow}>
                  <View style={styles.itemText}>
                    <Text numberOfLines={1} style={styles.itemTitle}>
                      {item.title}
                    </Text>
                    <Text style={styles.itemMeta}>
                      {item.quantity} × {formatMoney(item.price)}
                    </Text>
                  </View>
                  <Text style={styles.itemTotal}>
                    {formatMoney(item.total)}
                  </Text>
                </View>
              ))}

              <View style={styles.optionsBlock}>
                <Text style={styles.sectionTitle}>
                  {t('checkout.selectedOptions')}
                </Text>
                {snapshot.options.length > 0 ? (
                  snapshot.options.map(option => (
                    <Text key={option.id} style={styles.optionText}>
                      {option.title}
                    </Text>
                  ))
                ) : (
                  <Text style={styles.optionText}>
                    {t('checkout.noOptions')}
                  </Text>
                )}
              </View>
            </ScrollView>

            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>{t('common.total')}</Text>
              <Text style={styles.totalAmount}>
                {formatMoney(snapshot.totalAmount)}
              </Text>
            </View>

            {errorMessage && <Text style={styles.error}>{errorMessage}</Text>}

            <View style={styles.actions}>
              <PrimaryButton
                title={t('common.cancel')}
                variant="secondary"
                onPress={closeWithAnimation}
                style={styles.actionButton}
              />
              <PrimaryButton
                title={
                  isSubmitting ? t('checkout.submitting') : t('common.confirm')
                }
                loading={isSubmitting}
                onPress={onConfirm}
                style={styles.actionButton}
              />
            </View>
          </Animated.View>
        </GestureDetector>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.overlay,
  },
  sheet: {
    backgroundColor: colors.background,
    borderTopLeftRadius: borderRadius.md,
    borderTopRightRadius: borderRadius.md,
    maxHeight: SHEET_HEIGHT,
    minHeight: 420,
    padding: spacing.lg,
  },
  handle: {
    alignSelf: 'center',
    backgroundColor: colors.border,
    borderRadius: 2,
    height: 4,
    marginBottom: spacing.md,
    width: 44,
  },
  title: {
    color: colors.text,
    ...typography.modalTitle,
  },
  subtitle: {
    color: colors.textMuted,
    ...typography.body,
    marginTop: spacing.xs,
  },
  scroll: {
    marginTop: spacing.lg,
  },
  scrollContent: {
    gap: spacing.sm,
  },
  itemRow: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: spacing.md,
  },
  itemText: {
    flex: 1,
    marginRight: spacing.md,
  },
  itemTitle: {
    color: colors.text,
    ...typography.smallButton,
  },
  itemMeta: {
    color: colors.textMuted,
    ...typography.caption,
    marginTop: 2,
  },
  itemTotal: {
    color: colors.primary,
    ...typography.bodySmallStrong,
  },
  optionsBlock: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    gap: spacing.xs,
    padding: spacing.md,
  },
  sectionTitle: {
    color: colors.text,
    ...typography.bodySmallStrong,
  },
  optionText: {
    color: colors.textMuted,
    ...typography.bodySmallStrong,
  },
  totalRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.lg,
  },
  totalLabel: {
    color: colors.textMuted,
    ...typography.smallButton,
  },
  totalAmount: {
    color: colors.text,
    ...typography.amount,
  },
  error: {
    color: colors.danger,
    ...typography.bodySmallStrong,
    marginTop: spacing.sm,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.lg,
  },
  actionButton: {
    flex: 1,
  },
});
