import type { OrderOptionId } from '@/features/order-options/model/orderOptions';

export type AnalyticsEventStatus = 'pending' | 'success' | 'failed';

export type AnalyticsPayload = {
  eventName: 'order_draft_changed';
  items: {
    productId: string;
    quantity: number;
  }[];
  options: OrderOptionId[];
  totalAmount: number;
};

export type AnalyticsEvent = {
  id: string;
  createdAt: number;
  payload: AnalyticsPayload;
  status: AnalyticsEventStatus;
  errorMessage?: string;
};
