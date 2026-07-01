import { observer } from 'mobx-react-lite';
import React from 'react';

import { SwipeableCartItemRow } from '@/features/cart/components/SwipeableCartItemRow';

import { useStores } from '@/stores/useStores';

type CartItemRowProps = {
  productId: string;
};

export const CartItemRow = observer(({ productId }: CartItemRowProps) => {
  const { cartStore, catalogStore, localeStore } = useStores();
  const product = catalogStore.getProductById(productId);
  const quantity = cartStore.getQuantity(productId);

  if (!product || quantity === 0) {
    return null;
  }

  return (
    <SwipeableCartItemRow
      product={product}
      locale={localeStore.currentLocale}
      quantity={quantity}
      onAdd={cartStore.addProduct}
      onDecrease={cartStore.decreaseProduct}
      onRemove={cartStore.removeProduct}
    />
  );
});
