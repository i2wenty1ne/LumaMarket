import { colors } from '@/shared/theme';

export type Locale = 'ru' | 'en';

export type LocalizedText = {
  ru: string;
  en: string;
};

export type ProductCategoryId =
  | 'breakfasts'
  | 'readyMeals'
  | 'mealKits'
  | 'coffeeDrinks'
  | 'fruitsVegetables'
  | 'dairy'
  | 'grocery'
  | 'desserts';

export type ProductCategoryFilterId = ProductCategoryId | 'all';

export type ProductBadge = 'new' | 'popular' | 'limited';

export type Product = {
  id: string;
  categoryId: ProductCategoryId;
  title: LocalizedText;
  description: LocalizedText;
  weight: LocalizedText;
  price: number;
  stockCount: number;
  imageSeed: string;
  tags: {
    ru: string[];
    en: string[];
  };
  nutrition: {
    calories: number;
    protein: number;
    fat: number;
    carbs: number;
  };
  badges: ProductBadge[];
};

export type ProductCategory = {
  id: ProductCategoryId;
  titleKey: string;
  icon: string;
  color: string;
  sortOrder: number;
};

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'breakfasts',
    titleKey: 'categories.breakfasts',
    icon: 'sunny',
    color: colors.categoryBreakfasts,
    sortOrder: 10,
  },
  {
    id: 'readyMeals',
    titleKey: 'categories.readyMeals',
    icon: 'bowl',
    color: colors.categoryReadyMeals,
    sortOrder: 20,
  },
  {
    id: 'mealKits',
    titleKey: 'categories.mealKits',
    icon: 'kit',
    color: colors.categoryMealKits,
    sortOrder: 30,
  },
  {
    id: 'coffeeDrinks',
    titleKey: 'categories.coffeeDrinks',
    icon: 'coffee',
    color: colors.categoryCoffeeDrinks,
    sortOrder: 40,
  },
  {
    id: 'fruitsVegetables',
    titleKey: 'categories.fruitsVegetables',
    icon: 'leaf',
    color: colors.categoryFruitsVegetables,
    sortOrder: 50,
  },
  {
    id: 'dairy',
    titleKey: 'categories.dairy',
    icon: 'milk',
    color: colors.categoryDairy,
    sortOrder: 60,
  },
  {
    id: 'grocery',
    titleKey: 'categories.grocery',
    icon: 'grain',
    color: colors.categoryGrocery,
    sortOrder: 70,
  },
  {
    id: 'desserts',
    titleKey: 'categories.desserts',
    icon: 'cake',
    color: colors.categoryDesserts,
    sortOrder: 80,
  },
];
