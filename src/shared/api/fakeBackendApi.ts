import type { AnalyticsPayload } from '@/features/analytics/model/analytics';
import { MINIMUM_ORDER_AMOUNT } from '@/features/cart/model/cart';
import type { Product } from '@/features/catalog/model/product';
import type { OrderSnapshot } from '@/features/checkout/model/orderSnapshot';

import { ApiError } from '@/shared/api/apiErrors';

const NETWORK_DELAY_MS = 450;

function delay(ms: number) {
  return new Promise<void>(resolve => setTimeout(() => resolve(), ms));
}

function shouldFail(probability: number) {
  return Math.random() < probability;
}

export const fakeBackendApi = {
  async sendAnalyticsEvent(payload: AnalyticsPayload): Promise<void> {
    await delay(180);

    if (payload.items.length > 0 && shouldFail(0.08)) {
      throw new ApiError(
        'SERVICE_UNAVAILABLE',
        'Analytics service is temporarily unavailable.',
      );
    }
  },

  async submitOrder(
    snapshot: OrderSnapshot,
    productById: ReadonlyMap<string, Product>,
  ): Promise<{ orderId: string }> {
    await delay(NETWORK_DELAY_MS);

    if (snapshot.totalAmount < MINIMUM_ORDER_AMOUNT) {
      throw new ApiError(
        'MINIMUM_AMOUNT_NOT_REACHED',
        'Minimum order amount was not reached.',
      );
    }

    for (const item of snapshot.items) {
      const product = productById.get(item.productId);

      if (!product) {
        throw new ApiError('PRODUCT_NOT_FOUND', 'Product was not found.');
      }

      if (item.quantity > product.stockCount) {
        throw new ApiError(
          'PRODUCT_OUT_OF_STOCK',
          'Product does not have enough stock.',
        );
      }
    }

    if (shouldFail(0.12)) {
      throw new ApiError(
        'SERVICE_UNAVAILABLE',
        'Checkout service is temporarily unavailable.',
      );
    }

    const orderId = `${Date.now().toString(36).toUpperCase()}`;

    return { orderId };
  },
};
