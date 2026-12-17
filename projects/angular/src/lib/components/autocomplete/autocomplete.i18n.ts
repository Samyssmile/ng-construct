import { InjectionToken } from '@angular/core';

/** Translatable strings of the autocomplete component. */
export interface AfAutocompleteI18n {
  /** Shown when no option matches. */
  noResults: string;
  /** Clear button label. */
  clear: string;
  /** Shown while options load. */
  loading: string;
}

/**
 * Injection token to translate autocomplete texts; English defaults.
 * Use `provideConstructI18n()` to set all components at once.
 */
export const AF_AUTOCOMPLETE_I18N = new InjectionToken<AfAutocompleteI18n>('AfAutocompleteI18n', {
  factory: () => ({
    noResults: 'No results found',
    clear: 'Clear search',
    loading: 'Searching…',
  }),
});
