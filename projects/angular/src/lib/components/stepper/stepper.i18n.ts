import { InjectionToken } from '@angular/core';

/** Translatable strings of `af-stepper`. */
export interface AfStepperI18n {
  /** Visually hidden suffix for completed steps. */
  completed: string;
  /** Suffix for optional steps. */
  optional: string;
  /** Visually hidden suffix for steps with an error. */
  error: string;
  /** Visually hidden position text, `{n}` and `{total}` are replaced. */
  position: string;
}

/**
 * Injection token to translate stepper texts.
 *
 * @example
 * providers: [{ provide: AF_STEPPER_I18N, useValue: { completed: 'erledigt', optional: 'optional', error: 'fehlerhaft', position: 'Schritt {n} von {total}' } }]
 */
export const AF_STEPPER_I18N = new InjectionToken<AfStepperI18n>('AfStepperI18n', {
  factory: () => ({
    completed: 'completed',
    optional: 'optional',
    error: 'has errors',
    position: 'Step {n} of {total}',
  }),
});
