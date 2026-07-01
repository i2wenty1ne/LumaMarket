import {
  comparer,
  type IReactionDisposer,
  makeAutoObservable,
  reaction,
} from 'mobx';

import type { AnalyticsPayload } from '@/features/analytics/model/analytics';
import { AnalyticsStore } from '@/features/analytics/store/AnalyticsStore';
import { CartStore } from '@/features/cart/store/CartStore';
import { CatalogStore } from '@/features/catalog/store/CatalogStore';
import type { OrderSnapshot } from '@/features/checkout/model/orderSnapshot';
import { CheckoutStore } from '@/features/checkout/store/CheckoutStore';
import { ORDER_OPTIONS } from '@/features/order-options/model/orderOptions';
import { OrderOptionsStore } from '@/features/order-options/store/OrderOptionsStore';

import { i18next } from '@/shared/i18n/i18n';

import { LocaleStore } from '@/stores/LocaleStore';

export class RootStore {
  localeStore: LocaleStore;
  catalogStore: CatalogStore;
  cartStore: CartStore;
  orderOptionsStore: OrderOptionsStore;
  analyticsStore: AnalyticsStore;
  checkoutStore: CheckoutStore;

  private analyticsDisposer: IReactionDisposer;

  constructor() {
    this.localeStore = new LocaleStore();
    this.catalogStore = new CatalogStore(this.localeStore);
    this.cartStore = new CartStore(this.catalogStore);
    this.orderOptionsStore = new OrderOptionsStore();
    this.analyticsStore = new AnalyticsStore();
    this.checkoutStore = new CheckoutStore(
      this.localeStore,
      () => this.catalogStore.productById,
    );

    makeAutoObservable(this, {}, { autoBind: true });

    this.analyticsDisposer = reaction(
      () => this.orderSnapshotForAnalytics,
      snapshot => {
        if (snapshot.items.length === 0 && snapshot.options.length === 0) {
          return;
        }

        this.analyticsStore.trackOrderDraftChanged(snapshot);
      },
      {
        equals: comparer.structural,
      },
    );
  }

  get orderSnapshotForAnalytics(): AnalyticsPayload {
    return {
      eventName: 'order_draft_changed',
      items: this.cartStore.items.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
      })),
      options: [...this.orderOptionsStore.selectedOptionIds],
      totalAmount: this.cartStore.totalAmount,
    };
  }

  get orderSnapshot(): OrderSnapshot {
    const locale = this.localeStore.currentLocale;

    return {
      items: this.cartStore.items
        .map(item => {
          const product = this.catalogStore.getProductById(item.productId);

          if (!product) {
            return undefined;
          }

          return {
            productId: item.productId,
            title: product.title[locale],
            price: product.price,
            quantity: item.quantity,
            total: product.price * item.quantity,
          };
        })
        .filter(Boolean) as OrderSnapshot['items'],
      options: this.orderOptionsStore.selectedOptions.map(option => ({
        id: option.id,
        title: i18next.t(option.titleKey),
      })),
      totalAmount: this.cartStore.totalAmount,
    };
  }

  dispose() {
    this.analyticsDisposer();
  }
}

export function getOrderOptionTitleKey(optionId: string): string | undefined {
  return ORDER_OPTIONS.find(option => option.id === optionId)?.titleKey;
}
