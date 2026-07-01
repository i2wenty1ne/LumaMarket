import { makeAutoObservable, observable } from 'mobx';

import {
  ORDER_OPTIONS,
  type OrderOption,
  type OrderOptionId,
} from '@/features/order-options/model/orderOptions';

export class OrderOptionsStore {
  selectedOptionIds = new Set<OrderOptionId>();

  constructor() {
    makeAutoObservable(
      this,
      {
        selectedOptionIds: observable.shallow,
      },
      { autoBind: true },
    );
  }

  get options(): OrderOption[] {
    return ORDER_OPTIONS;
  }

  get selectedOptions(): OrderOption[] {
    return ORDER_OPTIONS.filter(option =>
      this.selectedOptionIds.has(option.id),
    );
  }

  toggleOption(optionId: OrderOptionId) {
    if (this.selectedOptionIds.has(optionId)) {
      this.selectedOptionIds.delete(optionId);
      return;
    }

    this.selectedOptionIds.add(optionId);
  }

  clear() {
    this.selectedOptionIds.clear();
  }
}
