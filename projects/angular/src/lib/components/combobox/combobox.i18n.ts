import { InjectionToken } from '@angular/core';

/** Translatable strings of the combobox component. */
export interface AfComboboxI18n {
  /** Shown when no option matches. */
  noResults: string;
}

/**
 * Injection token to translate combobox texts; English defaults.
 * Use `provideConstructI18n()` to set all components at once.
 */
export const AF_COMBOBOX_I18N = new InjectionToken<AfComboboxI18n>('AfComboboxI18n', {
  factory: () => ({
    noResults: 'No results found',
  }),
});
