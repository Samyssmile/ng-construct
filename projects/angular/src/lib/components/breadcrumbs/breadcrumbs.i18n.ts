import { InjectionToken } from '@angular/core';

/** Translatable strings of the breadcrumbs component. */
export interface AfBreadcrumbsI18n {
  /** Accessible name of the navigation landmark. */
  navigation: string;
}

/**
 * Injection token to translate breadcrumbs texts; English defaults.
 * Use `provideConstructI18n()` to set all components at once.
 */
export const AF_BREADCRUMBS_I18N = new InjectionToken<AfBreadcrumbsI18n>('AfBreadcrumbsI18n', {
  factory: () => ({
    navigation: 'Breadcrumb',
  }),
});
