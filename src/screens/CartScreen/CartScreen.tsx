import { type BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import {
  type CompositeScreenProps,
  StackActions,
} from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { observer } from 'mobx-react-lite';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type {
  MainTabsParamList,
  RootStackParamList,
} from '@/app/navigation/navigation.types';

import { AnalyticsStatusPanel } from '@/features/analytics/components/AnalyticsStatusPanel';
import { CartItemRow } from '@/features/cart/components/CartItemRow';
import { CartSummary } from '@/features/cart/components/CartSummary';
import { CheckoutConfirmationBottomSheet } from '@/features/checkout/components/CheckoutConfirmationBottomSheet';
import { OrderOptionsList } from '@/features/order-options/components/OrderOptionsList';

import { colors, spacing, typography } from '@/shared/theme';
import { AppScreen } from '@/shared/ui/AppScreen';
import { PrimaryButton } from '@/shared/ui/PrimaryButton';

import { useStores } from '@/stores/useStores';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabsParamList, 'Cart'>,
  NativeStackScreenProps<RootStackParamList>
>;

export const CartScreen = observer(({ navigation }: Props) => {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { cartStore, checkoutStore, orderOptionsStore, rootStore } =
    useRootStores();
  const [isConfirmationVisible, setConfirmationVisible] = React.useState(false);
  const checkoutBarStyle = React.useMemo(
    () => [
      styles.checkoutBar,
      {
        paddingBottom: spacing.lg + Math.min(insets.bottom, spacing.sm),
      },
    ],
    [insets.bottom],
  );

  const openConfirmation = () => {
    checkoutStore.clearError();
    setConfirmationVisible(true);
  };

  const submitOrder = async () => {
    const orderId = await checkoutStore.submitOrder(rootStore.orderSnapshot);

    if (!orderId) {
      return;
    }

    setConfirmationVisible(false);
    cartStore.clear();
    orderOptionsStore.clear();
    navigation
      .getParent()
      ?.dispatch(StackActions.replace('OrderSuccess', { orderId }));
  };

  return (
    <AppScreen edges={{ bottom: true, top: true }} style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>{t('cart.title')}</Text>
        <Text style={styles.subtitle}>{t('cart.subtitle')}</Text>
      </View>

      {cartStore.totalQuantity === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>{t('cart.emptyTitle')}</Text>
          <Text style={styles.emptySubtitle}>{t('cart.emptySubtitle')}</Text>
          <PrimaryButton
            title={t('success.backToCatalog')}
            onPress={() => navigation.navigate('Catalog')}
            style={styles.emptyButton}
          />
        </View>
      ) : (
        <>
          <ScrollView showsVerticalScrollIndicator={false}>
            {cartStore.items.map(item => (
              <CartItemRow key={item.productId} productId={item.productId} />
            ))}
            <CartSummary />
            <OrderOptionsList />
            <AnalyticsStatusPanel />
            <View style={styles.bottomSpacer} />
          </ScrollView>

          <View style={checkoutBarStyle}>
            <PrimaryButton
              title={t('cart.checkout')}
              disabled={!cartStore.hasReachedMinimumAmount}
              onPress={openConfirmation}
            />
          </View>
        </>
      )}

      <CheckoutConfirmationBottomSheet
        visible={isConfirmationVisible}
        snapshot={rootStore.orderSnapshot}
        isSubmitting={checkoutStore.isSubmitting}
        errorMessage={checkoutStore.errorMessage}
        onClose={() => setConfirmationVisible(false)}
        onConfirm={submitOrder}
      />
    </AppScreen>
  );
});

function useRootStores() {
  const rootStore = useStores();

  return {
    rootStore,
    cartStore: rootStore.cartStore,
    checkoutStore: rootStore.checkoutStore,
    orderOptionsStore: rootStore.orderOptionsStore,
  };
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  header: {
    paddingBottom: spacing.lg,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  title: {
    color: colors.text,
    ...typography.screenTitle,
  },
  subtitle: {
    color: colors.textMuted,
    ...typography.body,
    marginTop: 2,
  },
  content: {
    paddingBottom: spacing.xl,
  },
  bottomSpacer: {
    height: spacing.xl,
  },
  checkoutBar: {
    backgroundColor: colors.background,
    borderTopColor: colors.border,
    borderTopWidth: StyleSheet.hairlineWidth,
    left: 0,
    padding: spacing.lg,
    position: 'absolute',
    right: 0,
    bottom: 0,
  },
  empty: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    padding: spacing.xl,
  },
  emptyTitle: {
    color: colors.text,
    ...typography.amount,
    textAlign: 'center',
  },
  emptySubtitle: {
    color: colors.textMuted,
    ...typography.bodyLarge,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  emptyButton: {
    alignSelf: 'stretch',
    marginTop: spacing.xl,
  },
});
