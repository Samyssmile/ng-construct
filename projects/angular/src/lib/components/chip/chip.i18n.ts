import { InjectionToken } from '@angular/core';

/** Translatable strings of the chip component. */
export interface AfChipI18n {
  /** Remove button label. */
  remove: string;
}

/**
 * Injection token to translate chip texts; English defaults.
 * Use `provideConstructI18n()` to set all components at once.
 */
export const AF_CHIP_I18N = new InjectionToken<AfChipI18n>('AfChipI18n', {
  factory: () => ({
    remove: 'Remove',
  }),
});
