import { InjectionToken } from '@angular/core';

/** Translatable strings of the bottom navigation component. */
export interface AfBottomNavI18n {
  /** Accessible name of the navigation landmark. */
  navigation: string;
}

/**
 * Injection token to translate bottom navigation texts; English defaults.
 * Use `provideConstructI18n()` to set all components at once.
 */
export const AF_BOTTOM_NAV_I18N = new InjectionToken<AfBottomNavI18n>('AfBottomNavI18n', {
  factory: () => ({
    navigation: 'Main navigation',
  }),
});
