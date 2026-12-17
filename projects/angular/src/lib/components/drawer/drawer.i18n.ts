import { InjectionToken } from '@angular/core';

/** Translatable strings of the drawer component. */
export interface AfDrawerI18n {
  /** Close button label. */
  close: string;
}

/**
 * Injection token to translate drawer texts; English defaults.
 * Use `provideConstructI18n()` to set all components at once.
 */
export const AF_DRAWER_I18N = new InjectionToken<AfDrawerI18n>('AfDrawerI18n', {
  factory: () => ({
    close: 'Close drawer',
  }),
});
