import { useContext } from 'react';

import { StoresContext } from '@/app/providers/StoresProvider';

export function useStores() {
  const stores = useContext(StoresContext);

  if (!stores) {
    throw new Error('useStores must be used inside StoresProvider');
  }

  return stores;
}
