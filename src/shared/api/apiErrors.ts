import type { Locale } from '@/features/catalog/model/product';

export type ApiErrorCode =
  | 'SERVICE_UNAVAILABLE'
  | 'PRODUCT_OUT_OF_STOCK'
  | 'MINIMUM_AMOUNT_NOT_REACHED'
  | 'PRODUCT_NOT_FOUND';

export class ApiError extends Error {
  code: ApiErrorCode;

  constructor(code: ApiErrorCode, message: string) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}

export function getLocalizedApiErrorMessage(
  error: unknown,
  locale: Locale,
): string {
  const fallback =
    locale === 'ru'
      ? 'Что-то пошло не так. Попробуйте еще раз.'
      : 'Something went wrong. Please try again.';

  if (!isApiError(error)) {
    return fallback;
  }

  const messages: Record<ApiErrorCode, Record<Locale, string>> = {
    SERVICE_UNAVAILABLE: {
      ru: 'Сервис временно недоступен.',
      en: 'The service is temporarily unavailable.',
    },
    PRODUCT_OUT_OF_STOCK: {
      ru: 'Недостаточно товара на складе.',
      en: 'Not enough items in stock.',
    },
    MINIMUM_AMOUNT_NOT_REACHED: {
      ru: 'Минимальная сумма заказа - 1000 ₽.',
      en: 'Minimum order amount is ₽1,000.',
    },
    PRODUCT_NOT_FOUND: {
      ru: 'Товар не найден.',
      en: 'Product was not found.',
    },
  };

  return messages[error.code][locale];
}
