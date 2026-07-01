import type { OrderOptionId } from '@/features/order-options/model/orderOptions';

export type OrderSnapshotItem = {
  productId: string;
  title: string;
  price: number;
  quantity: number;
  total: number;
};

export type OrderSnapshot = {
  items: OrderSnapshotItem[];
  options: {
    id: OrderOptionId;
    title: string;
  }[];
  totalAmount: number;
};
