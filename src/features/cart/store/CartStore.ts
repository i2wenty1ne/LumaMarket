import { makeAutoObservable, observable } from 'mobx';

import {
  type CartItem,
  MINIMUM_ORDER_AMOUNT,
} from '@/features/cart/model/cart';
import type { Product } from '@/features/catalog/model/product';

export type CatalogLookup = {
  getProductById(productId: string): Product | undefined;
};

export class CartStore {
  itemsByProductId = new Map<string, CartItem>();

  constructor(private readonly catalogStore: CatalogLookup) {
    makeAutoObservable(
      this,
      {
        itemsByProductId: observable.shallow,
      },
      { autoBind: true },
    );
  }

  get items(): CartItem[] {
    return Array.from(this.itemsByProductId.values());
  }

  get totalQuantity(): number {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  }

  get totalAmount(): number {
    return this.items.reduce((total, item) => {
      const product = this.catalogStore.getProductById(item.productId);

      return total + (product?.price ?? 0) * item.quantity;
    }, 0);
  }

  get amountToMinimum(): number {
    return Math.max(MINIMUM_ORDER_AMOUNT - this.totalAmount, 0);
  }

  get hasReachedMinimumAmount(): boolean {
    return this.amountToMinimum === 0 && this.totalQuantity > 0;
  }

  getQuantity(productId: string): number {
    return this.itemsByProductId.get(productId)?.quantity ?? 0;
  }

  addProduct(productId: string) {
    const currentQuantity = this.getQuantity(productId);
    const product = this.catalogStore.getProductById(productId);

    if (product && currentQuantity >= product.stockCount) {
      return;
    }

    this.itemsByProductId.set(productId, {
      productId,
      quantity: currentQuantity + 1,
    });
  }

  decreaseProduct(productId: string) {
    const currentQuantity = this.getQuantity(productId);

    if (currentQuantity <= 1) {
      this.itemsByProductId.delete(productId);
      return;
    }

    this.itemsByProductId.set(productId, {
      productId,
      quantity: currentQuantity - 1,
    });
  }

  removeProduct(productId: string) {
    this.itemsByProductId.delete(productId);
  }

  clear() {
    this.itemsByProductId.clear();
  }
}
