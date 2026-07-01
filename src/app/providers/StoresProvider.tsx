import React from 'react';

import { RootStore } from '@/stores/RootStore';

export const StoresContext = React.createContext<RootStore | null>(null);

type StoresProviderProps = {
  children: React.ReactNode;
};

export function StoresProvider({ children }: StoresProviderProps) {
  const storeRef = React.useRef<RootStore | null>(null);

  if (!storeRef.current) {
    storeRef.current = new RootStore();
  }

  React.useEffect(() => {
    const rootStore = storeRef.current;

    return () => {
      rootStore?.dispose();
    };
  }, []);

  return (
    <StoresContext.Provider value={storeRef.current}>
      {children}
    </StoresContext.Provider>
  );
}
