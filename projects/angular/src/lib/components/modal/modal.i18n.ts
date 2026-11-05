import { InjectionToken } from '@angular/core';

/** Translatable strings of the modal component. */
export interface AfModalI18n {
  /** Close button label. */
  close: string;
}

/**
 * Injection token to translate modal texts; English defaults.
 * Use `provideConstructI18n()` to set all components at once.
 */
export const AF_MODAL_I18N = new InjectionToken<AfModalI18n>('AfModalI18n', {
  factory: () => ({
    close: 'Close',
  }),
});
