import { makeAutoObservable, runInAction } from 'mobx';

import type { Product } from '@/features/catalog/model/product';
import type { OrderSnapshot } from '@/features/checkout/model/orderSnapshot';

import { getLocalizedApiErrorMessage } from '@/shared/api/apiErrors';
import { fakeBackendApi } from '@/shared/api/fakeBackendApi';

import type { LocaleStore } from '@/stores/LocaleStore';

export class CheckoutStore {
  isSubmitting = false;
  errorMessage?: string;

  constructor(
    private readonly localeStore: LocaleStore,
    private readonly productByIdProvider: () => ReadonlyMap<string, Product>,
    private readonly submitOrderApi = fakeBackendApi.submitOrder,
  ) {
    makeAutoObservable(this, {}, { autoBind: true });
  }

  clearError() {
    this.errorMessage = undefined;
  }

  async submitOrder(snapshot: OrderSnapshot): Promise<string | undefined> {
    this.isSubmitting = true;
    this.errorMessage = undefined;

    try {
      const response = await this.submitOrderApi(
        snapshot,
        this.productByIdProvider(),
      );

      runInAction(() => {
        this.isSubmitting = false;
      });

      return response.orderId;
    } catch (error) {
      runInAction(() => {
        this.errorMessage = getLocalizedApiErrorMessage(
          error,
          this.localeStore.currentLocale,
        );
        this.isSubmitting = false;
      });

      return undefined;
    }
  }
}
