import { InjectionToken } from '@angular/core';

/** Translatable strings of the data-table component. */
export interface AfDataTableI18n {
  /** Select-all checkbox label. */
  selectAll: string;
  /** Row checkbox label. */
  selectRow: string;
}

/**
 * Injection token to translate data-table texts; English defaults.
 * Use `provideConstructI18n()` to set all components at once.
 */
export const AF_DATA_TABLE_I18N = new InjectionToken<AfDataTableI18n>('AfDataTableI18n', {
  factory: () => ({
    selectAll: 'Select all rows',
    selectRow: 'Select row',
  }),
});
