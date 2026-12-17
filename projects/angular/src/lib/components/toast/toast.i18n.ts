import { InjectionToken } from '@angular/core';

/** Translatable strings of the toast component. */
export interface AfToastI18n {
  /** Close button label. */
  close: string;
}

/**
 * Injection token to translate toast texts; English defaults.
 * Use `provideConstructI18n()` to set all components at once.
 */
export const AF_TOAST_I18N = new InjectionToken<AfToastI18n>('AfToastI18n', {
  factory: () => ({
    close: 'Close',
  }),
});
