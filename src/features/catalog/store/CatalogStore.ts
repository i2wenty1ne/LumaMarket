import { makeAutoObservable, observable, runInAction } from 'mobx';

import type {
  Locale,
  Product,
  ProductCategoryFilterId,
} from '@/features/catalog/model/product';

import { fakeCatalogApi } from '@/shared/api/fakeCatalogApi';

import type { LocaleStore } from '@/stores/LocaleStore';

type ProductSearchIndex = ReadonlyMap<
  string,
  {
    ru: string;
    en: string;
  }
>;

export class CatalogStore {
  products: readonly Product[] = [];
  productById: ReadonlyMap<string, Product> = new Map();
  productSearchIndex: ProductSearchIndex = new Map();
  selectedCategoryId: ProductCategoryFilterId = 'all';
  searchQuery = '';
  isLoading = false;
  errorMessage?: string;

  constructor(private readonly localeStore: LocaleStore) {
    makeAutoObservable(
      this,
      {
        products: observable.ref,
        productById: observable.ref,
        productSearchIndex: observable.ref,
      },
      { autoBind: true },
    );
  }

  get currentLocale(): Locale {
    return this.localeStore.currentLocale;
  }

  get filteredProducts(): readonly Product[] {
    const categoryId = this.selectedCategoryId;
    const query = this.searchQuery.trim().toLocaleLowerCase();
    const locale = this.currentLocale;

    return this.products.filter(product => {
      const categoryMatches =
        categoryId === 'all' || product.categoryId === categoryId;

      if (!categoryMatches) {
        return false;
      }

      if (!query) {
        return true;
      }

      return (
        this.productSearchIndex.get(product.id)?.[locale].includes(query) ??
        false
      );
    });
  }

  getProductById(productId: string): Product | undefined {
    return this.productById.get(productId);
  }

  setSearchQuery(query: string) {
    this.searchQuery = query;
  }

  selectCategory(categoryId: ProductCategoryFilterId) {
    this.selectedCategoryId = categoryId;
  }

  async loadProducts() {
    if (this.products.length > 0 || this.isLoading) {
      return;
    }

    this.isLoading = true;
    this.errorMessage = undefined;

    try {
      const products = await fakeCatalogApi.getProducts();
      const productById = new Map(
        products.map(product => [product.id, product]),
      );
      const productSearchIndex = new Map(
        products.map(product => [
          product.id,
          {
            ru: buildSearchText(product, 'ru'),
            en: buildSearchText(product, 'en'),
          },
        ]),
      );

      runInAction(() => {
        this.products = products;
        this.productById = productById;
        this.productSearchIndex = productSearchIndex;
        this.isLoading = false;
      });
    } catch (error) {
      runInAction(() => {
        this.errorMessage =
          error instanceof Error ? error.message : 'Failed to load catalog';
        this.isLoading = false;
      });
    }
  }
}

function buildSearchText(product: Product, locale: Locale) {
  return [
    product.title[locale],
    product.description[locale],
    product.weight[locale],
    ...product.tags[locale],
  ]
    .join(' ')
    .toLocaleLowerCase();
}
