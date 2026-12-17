import { InjectionToken } from '@angular/core';

/** Translatable strings of the pagination component. */
export interface AfPaginationI18n {
  /** Accessible name of the navigation landmark. */
  navigation: string;
  /** Previous page button. */
  previous: string;
  /** Next page button. */
  next: string;
}

/**
 * Injection token to translate pagination texts; English defaults.
 * Use `provideConstructI18n()` to set all components at once.
 */
export const AF_PAGINATION_I18N = new InjectionToken<AfPaginationI18n>('AfPaginationI18n', {
  factory: () => ({
    navigation: 'Pagination',
    previous: 'Prev',
    next: 'Next',
  }),
});
