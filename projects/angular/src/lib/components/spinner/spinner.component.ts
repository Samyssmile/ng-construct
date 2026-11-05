import { Component, ChangeDetectionStrategy, input, computed, inject } from '@angular/core';
import { AF_SPINNER_I18N } from './spinner.i18n';

export type AfSpinnerSize = 'sm' | 'md' | 'lg';

/**
 * Spinner component for loading states
 *
 * @example
 * <af-spinner label="Loading data"></af-spinner>
 * <af-spinner size="lg" label="Processing"></af-spinner>
 */
@Component({
  selector: 'af-spinner',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: ` <span [class]="spinnerClasses()" role="status" [attr.aria-label]="label()"> </span> `,
  styles: [
    `
      :host {
        display: inline-block;
      }
    `,
  ],
})
export class AfSpinnerComponent {
  /** @docs-private Localized texts. */
  readonly i18n = inject(AF_SPINNER_I18N);

  /** Spinner size */
  size = input<AfSpinnerSize>('md');

  /** Accessible label for screen readers */
  label = input(this.i18n.loading);

  spinnerClasses = computed(() => {
    const classes = ['ct-spinner'];
    if (this.size() !== 'md') {
      classes.push(`ct-spinner--${this.size()}`);
    }
    return classes.join(' ');
  });
}
