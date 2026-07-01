import { observer } from 'mobx-react-lite';
import React from 'react';

import { SwipeableProductCard } from '@/features/catalog/components/SwipeableProductCard';
import type { Product } from '@/features/catalog/model/product';

import { useStores } from '@/stores/useStores';

type ProductCardProps = {
  product: Product;
};

export const ProductCard = observer(({ product }: ProductCardProps) => {
  const { cartStore, localeStore } = useStores();
  const quantity = cartStore.getQuantity(product.id);

  return (
    <SwipeableProductCard
      product={product}
      locale={localeStore.currentLocale}
      quantity={quantity}
      onAdd={cartStore.addProduct}
      onDecrease={cartStore.decreaseProduct}
    />
  );
});
