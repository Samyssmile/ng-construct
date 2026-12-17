import { InjectionToken } from '@angular/core';

/** Translatable strings of the toolbar component. */
export interface AfToolbarI18n {
  /** Accessible name of the toolbar navigation landmark. */
  navigation: string;
}

/**
 * Injection token to translate toolbar texts; English defaults.
 * Use `provideConstructI18n()` to set all components at once.
 */
export const AF_TOOLBAR_I18N = new InjectionToken<AfToolbarI18n>('AfToolbarI18n', {
  factory: () => ({
    navigation: 'Main navigation',
  }),
});
