import type { Product } from '@/features/catalog/model/product';

import productsData from '@/shared/data/products.generated.json';

const NETWORK_DELAY_MS = 280;

function delay(ms: number) {
  return new Promise<void>(resolve => setTimeout(() => resolve(), ms));
}

export const fakeCatalogApi = {
  async getProducts(): Promise<readonly Product[]> {
    await delay(NETWORK_DELAY_MS);

    return Object.freeze([...(productsData as Product[])]);
  },
};
