import { InjectionToken } from '@angular/core';

/** Translatable validation messages of `af-number-input` and `af-currency-input`. */
export interface AfNumberInputI18n {
  /** Shown when the text cannot be parsed as a number. */
  parse: string;
  /** Shown when the value is below `min`; `{min}` is replaced. */
  min: string;
  /** Shown when the value is above `max`; `{max}` is replaced. */
  max: string;
  /** Shown when the value has too many fraction digits; `{digits}` is replaced. */
  fractionDigits: string;
}

/**
 * Injection token to translate numeric input validation messages.
 *
 * @example
 * providers: [{ provide: AF_NUMBER_INPUT_I18N, useValue: { parse: 'Bitte gib eine Zahl ein.', ... } }]
 */
export const AF_NUMBER_INPUT_I18N = new InjectionToken<AfNumberInputI18n>('AfNumberInputI18n', {
  factory: () => ({
    parse: 'Please enter a valid number.',
    min: 'The value must be at least {min}.',
    max: 'The value must be at most {max}.',
    fractionDigits: 'Use at most {digits} decimal places.',
  }),
});
