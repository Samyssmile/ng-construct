import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  forwardRef,
  inject,
  input,
  model,
  signal,
} from '@angular/core';
import {
  AbstractControl,
  ControlValueAccessor,
  NG_VALIDATORS,
  NG_VALUE_ACCESSOR,
  ValidationErrors,
  Validator,
} from '@angular/forms';
import { afFormatDuration, afParseDuration } from './duration-format';
import { AF_DURATION_INPUT_I18N } from './duration-input.i18n';

/** Duration input. CVA value is integer minutes; interpretation is described, never a live region. */
@Component({
  selector: 'af-duration-input',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: block' },
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => AfDurationInputComponent),
      multi: true,
    },
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => AfDurationInputComponent),
      multi: true,
    },
  ],
  template: `
    <div class="ct-field" [class.ct-field--error]="shownError()">
      @if (label()) {
        <label class="ct-field__label" [for]="inputId()">{{ label() }}</label>
      }
      <input
        class="ct-input"
        type="text"
        autocomplete="off"
        [id]="inputId()"
        [value]="text()"
        [disabled]="disabled()"
        [placeholder]="placeholder()"
        [attr.aria-label]="label() ? null : ariaLabel()"
        [attr.aria-invalid]="shownError() ? true : null"
        [attr.aria-describedby]="
          shownError() ? inputId() + '-error' : interpretation() ? inputId() + '-hint' : null
        "
        (input)="onInput($event)"
        (blur)="onBlur()"
      />
      @if (shownError()) {
        <div class="ct-field__error" role="alert" [id]="inputId() + '-error'">
          {{ shownError() }}
        </div>
      } @else if (interpretation()) {
        <div class="ct-field__hint" [id]="inputId() + '-hint'">{{ interpretation() }}</div>
      }
    </div>
  `,
})
export class AfDurationInputComponent implements ControlValueAccessor, Validator {
  private static nextId = 0;
  private readonly i18n = inject(AF_DURATION_INPUT_I18N);
  readonly label = input('');
  readonly ariaLabel = input('');
  readonly placeholder = input('1:30');
  readonly inputId = input(`af-duration-${AfDurationInputComponent.nextId++}`);
  readonly min = input(1);
  readonly max = input(1440);
  readonly error = input('');
  readonly disabled = model(false);
  readonly text = signal('');
  private readonly touched = signal(false);
  private readonly parsed = computed(() => afParseDuration(this.text()));
  private readonly validationError = computed(() => {
    const minutes = this.parsed();
    if (minutes === undefined) return this.i18n.parse;
    if (minutes !== null && (minutes < this.min() || minutes > this.max())) {
      return this.i18n.range
        .replace('{min}', String(this.min()))
        .replace('{max}', String(this.max()));
    }
    return '';
  });
  readonly shownError = computed(
    () => this.error() || (this.touched() ? this.validationError() : ''),
  );
  readonly interpretation = computed(() => {
    const minutes = this.parsed();
    if (minutes == null || this.validationError()) return '';
    return this.i18n.interpretation
      .replace('{hours}', String(Math.floor(minutes / 60)))
      .replace('{minutes}', String(minutes % 60));
  });
  private change: (value: number | null) => void = () => {};
  private touch: () => void = () => {};
  private validatorChange: () => void = () => {};

  constructor() {
    effect(() => {
      this.min();
      this.max();
      this.validatorChange();
    });
  }
  writeValue(value: number | null): void {
    this.text.set(value == null ? '' : afFormatDuration(value));
  }
  registerOnChange(fn: (value: number | null) => void): void {
    this.change = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.touch = fn;
  }
  registerOnValidatorChange(fn: () => void): void {
    this.validatorChange = fn;
  }
  setDisabledState(value: boolean): void {
    this.disabled.set(value);
  }
  validate(_control: AbstractControl): ValidationErrors | null {
    return this.validationError() ? { afDuration: this.validationError() } : null;
  }
  onInput(event: Event): void {
    this.text.set((event.target as HTMLInputElement).value);
    this.change(this.validationError() ? null : (this.parsed() ?? null));
    this.validatorChange();
  }
  onBlur(): void {
    this.touched.set(true);
    this.touch();
    const minutes = this.parsed();
    if (minutes != null && !this.validationError()) this.text.set(afFormatDuration(minutes));
  }
}
