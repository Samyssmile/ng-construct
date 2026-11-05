import { InjectionToken } from '@angular/core';

/** Translatable strings of the spinner component. */
export interface AfSpinnerI18n {
  /** Default accessible label. */
  loading: string;
}

/**
 * Injection token to translate spinner texts; English defaults.
 * Use `provideConstructI18n()` to set all components at once.
 */
export const AF_SPINNER_I18N = new InjectionToken<AfSpinnerI18n>('AfSpinnerI18n', {
  factory: () => ({
    loading: 'Loading',
  }),
});
