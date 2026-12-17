import { InjectionToken } from '@angular/core';

/** Translatable strings of the nav-tabs component. */
export interface AfNavTabsI18n {
  /** Accessible name of the navigation. */
  navigation: string;
}

/**
 * Injection token to translate nav-tabs texts; English defaults.
 * Use `provideConstructI18n()` to set all components at once.
 */
export const AF_NAV_TABS_I18N = new InjectionToken<AfNavTabsI18n>('AfNavTabsI18n', {
  factory: () => ({
    navigation: 'Sub navigation',
  }),
});
