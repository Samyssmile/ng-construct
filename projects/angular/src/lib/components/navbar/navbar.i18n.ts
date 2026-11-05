import { InjectionToken } from '@angular/core';

/** Translatable strings of the navbar component. */
export interface AfNavbarI18n {
  /** Accessible name of the navigation. */
  navigation: string;
  /** Mobile menu toggle (closed). */
  openMenu: string;
  /** Mobile menu toggle (open). */
  closeMenu: string;
}

/**
 * Injection token to translate navbar texts; English defaults.
 * Use `provideConstructI18n()` to set all components at once.
 */
export const AF_NAVBAR_I18N = new InjectionToken<AfNavbarI18n>('AfNavbarI18n', {
  factory: () => ({
    navigation: 'Main navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  }),
});
