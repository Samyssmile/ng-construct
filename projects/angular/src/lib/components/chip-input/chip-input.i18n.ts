import { InjectionToken } from '@angular/core';

/** Translatable strings of the chip-input component. */
export interface AfChipInputI18n {
  /** Remove button label; {label} is replaced. */
  remove: string;
}

/**
 * Injection token to translate chip-input texts; English defaults.
 * Use `provideConstructI18n()` to set all components at once.
 */
export const AF_CHIP_INPUT_I18N = new InjectionToken<AfChipInputI18n>('AfChipInputI18n', {
  factory: () => ({
    remove: 'Remove {label}',
  }),
});
