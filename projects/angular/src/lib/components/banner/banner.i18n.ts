import { InjectionToken } from '@angular/core';

/** Translatable strings of the banner component. */
export interface AfBannerI18n {
  /** Close button label. */
  close: string;
}

/**
 * Injection token to translate banner texts; English defaults.
 * Use `provideConstructI18n()` to set all components at once.
 */
export const AF_BANNER_I18N = new InjectionToken<AfBannerI18n>('AfBannerI18n', {
  factory: () => ({
    close: 'Close banner',
  }),
});
