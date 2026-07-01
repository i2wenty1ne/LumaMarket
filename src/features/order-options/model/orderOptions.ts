export type OrderOptionId =
  | 'leaveAtDoor'
  | 'callBeforeDelivery'
  | 'doNotRingDoorbell'
  | 'needBag';

export type OrderOption = {
  id: OrderOptionId;
  titleKey: string;
};

export const ORDER_OPTIONS: OrderOption[] = [
  {
    id: 'leaveAtDoor',
    titleKey: 'orderOptions.leaveAtDoor',
  },
  {
    id: 'callBeforeDelivery',
    titleKey: 'orderOptions.callBeforeDelivery',
  },
  {
    id: 'doNotRingDoorbell',
    titleKey: 'orderOptions.doNotRingDoorbell',
  },
  {
    id: 'needBag',
    titleKey: 'orderOptions.needBag',
  },
];
