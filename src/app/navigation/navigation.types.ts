import type { NavigatorScreenParams } from '@react-navigation/native';

export type MainTabsParamList = {
  Catalog: undefined;
  Cart: undefined;
};

export type RootStackParamList = {
  Welcome: undefined;
  MainTabs: NavigatorScreenParams<MainTabsParamList> | undefined;
  OrderSuccess: {
    orderId: string;
  };
};
