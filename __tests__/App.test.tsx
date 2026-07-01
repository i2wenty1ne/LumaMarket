import { RootStore } from '@/stores/RootStore';

test('creates application stores', () => {
  const rootStore = new RootStore();

  expect(rootStore.orderSnapshot.totalAmount).toBe(0);
  expect(rootStore.orderSnapshot.items).toHaveLength(0);

  rootStore.dispose();
});
