import { InjectionToken } from '@angular/core';

/** Translatable strings of the skip-link component. */
export interface AfSkipLinkI18n {
  /** Link text. */
  label: string;
}

/**
 * Injection token to translate skip-link texts; English defaults.
 * Use `provideConstructI18n()` to set all components at once.
 */
export const AF_SKIP_LINK_I18N = new InjectionToken<AfSkipLinkI18n>('AfSkipLinkI18n', {
  factory: () => ({
    label: 'Skip to main content',
  }),
});
