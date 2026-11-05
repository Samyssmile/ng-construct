import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  contentChildren,
  inject,
  input,
  model,
} from '@angular/core';
import { AF_STEPPER_I18N } from './stepper.i18n';

/**
 * A single step of `af-stepper`. Renders nothing itself; the stepper reads its inputs.
 */
@Component({
  selector: 'af-step',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
})
export class AfStepComponent {
  /** Step label. */
  label = input.required<string>();
  /** Optional short description below the label. */
  description = input('');
  /** Whether the step is completed. */
  completed = input(false, { transform: booleanAttribute });
  /** Whether the step is optional. */
  optional = input(false, { transform: booleanAttribute });
  /** Whether the step has an error. */
  error = input(false, { transform: booleanAttribute });
}

/**
 * Progress indicator for multi-step flows (e.g. onboarding), styled by Construct's `ct-stepper`.
 * Semantics: `<nav aria-label>` with an ordered list; the current step has `aria-current="step"`.
 * Reachable steps are native buttons; in linear mode future steps are disabled.
 *
 * @example
 * <af-stepper label="Setup" [(activeIndex)]="step" [linear]="true">
 *   <af-step label="Company" [completed]="s1Valid()" />
 *   <af-step label="Taxes" />
 * </af-stepper>
 */
@Component({
  selector: 'af-stepper',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: block' },
  template: `
    <nav
      class="ct-stepper"
      [class.ct-stepper--vertical]="orientation() === 'vertical'"
      [attr.aria-label]="label()"
    >
      <ol class="ct-stepper__list">
        @for (step of steps(); track $index; let i = $index) {
          <li
            class="ct-stepper__item"
            [attr.aria-current]="i === activeIndex() ? 'step' : null"
            [attr.data-state]="step.error() ? 'error' : step.completed() ? 'completed' : null"
          >
            <button
              type="button"
              class="ct-stepper__button"
              [disabled]="!isReachable(i)"
              (click)="select(i)"
            >
              <span class="ct-stepper__marker" aria-hidden="true">
                @if (step.error()) {
                  !
                } @else if (step.completed() && i !== activeIndex()) {
                  ✓
                } @else {
                  {{ i + 1 }}
                }
              </span>
              <span class="ct-stepper__text">
                <span class="ct-stepper__label">{{ step.label() }}</span>
                @if (step.optional()) {
                  <span class="ct-stepper__meta">{{ i18n.optional }}</span>
                }
                @if (step.description()) {
                  <span class="ct-stepper__meta">{{ step.description() }}</span>
                }
              </span>
              <span class="ct-stepper__sr">
                {{ positionText(i) }}
                @if (step.completed()) {
                  , {{ i18n.completed }}
                }
                @if (step.error()) {
                  , {{ i18n.error }}
                }
              </span>
            </button>
          </li>
        }
      </ol>
    </nav>
  `,
})
export class AfStepperComponent {
  readonly i18n = inject(AF_STEPPER_I18N);

  /** Accessible name of the navigation landmark. */
  label = input.required<string>();
  /** Index of the current step (two-way bindable). */
  activeIndex = model(0);
  /** In linear mode only completed steps and the next step are reachable. */
  linear = input(false, { transform: booleanAttribute });
  /** Layout direction. */
  orientation = input<'horizontal' | 'vertical'>('horizontal');

  /** @docs-private */
  readonly steps = contentChildren(AfStepComponent);
  private readonly total = computed(() => this.steps().length);

  /** Whether a step can be activated by the user. */
  isReachable(index: number): boolean {
    if (!this.linear() || index <= this.activeIndex()) return true;
    return this.steps()
      .slice(0, index)
      .every((step) => step.completed() || step.optional());
  }

  /** Activates a reachable step. */
  select(index: number): void {
    if (this.isReachable(index)) this.activeIndex.set(index);
  }

  /** @docs-private */
  positionText(index: number): string {
    return this.i18n.position
      .replace('{n}', String(index + 1))
      .replace('{total}', String(this.total()));
  }
}
