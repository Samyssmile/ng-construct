import { InjectionToken } from '@angular/core';

/** Translatable strings of the app-shell component. */
export interface AfAppShellI18n {
  /** Accessible name of the sidebar. */
  sidebar: string;
  /** Skip link text. */
  skipLink: string;
  /** Accessible name of the detail panel. */
  panel: string;
}

/**
 * Injection token to translate app-shell texts; English defaults.
 * Use `provideConstructI18n()` to set all components at once.
 */
export const AF_APP_SHELL_I18N = new InjectionToken<AfAppShellI18n>('AfAppShellI18n', {
  factory: () => ({
    sidebar: 'Site navigation',
    skipLink: 'Skip to content',
    panel: 'Details',
  }),
});
