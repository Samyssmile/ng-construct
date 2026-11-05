import {
  ChangeDetectionStrategy,
  Component,
  Directive,
  LOCALE_ID,
  booleanAttribute,
  computed,
  forwardRef,
  inject,
  input,
  model,
  numberAttribute,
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
import {
  afCurrencyFractionDigits,
  afCurrencySymbol,
  afFormatNumber,
  afFractionDigits,
  afFromMinorUnits,
  afNormalizeNumber,
  afToMinorUnits,
} from './number-format';
import { AF_NUMBER_INPUT_I18N } from './number-input.i18n';

const TEMPLATE = `
  <div class="ct-field" [class.ct-field--error]="shownError()">
    @if (label()) {
      <label class="ct-field__label" [attr.for]="inputId()">{{ label() }}</label>
    }
    <div [class]="addon() ? 'ct-input-group' : ''">
      @if (addon() && addonPosition() === 'start') {
        <span class="ct-input-group__addon" aria-hidden="true">{{ addon() }}</span>
      }
      <input
        class="ct-input"
        type="text"
        inputmode="decimal"
        autocomplete="off"
        [id]="inputId()"
        [placeholder]="placeholder()"
        [disabled]="disabled()"
        [attr.aria-invalid]="shownError() ? true : null"
        [attr.aria-describedby]="describedBy()"
        [attr.aria-label]="label() ? null : ariaLabel() || null"
        [value]="text()"
        style="text-align: end; font-variant-numeric: tabular-nums"
        (focus)="onFocus()"
        (blur)="onBlur()"
        (input)="onInput($event)"
        (keydown)="onKeydown($event)"
      />
      @if (addon() && addonPosition() === 'end') {
        <span class="ct-input-group__addon" aria-hidden="true">{{ addon() }}</span>
      }
    </div>
    @if (hint() && !shownError()) {
      <div class="ct-field__hint" [id]="inputId() + '-hint'">{{ hint() }}</div>
    }
    @if (shownError()) {
      <div class="ct-field__error" role="alert" [id]="inputId() + '-error'">{{ shownError() }}</div>
    }
  </div>
`;

/**
 * Shared behaviour of locale-aware numeric inputs (ControlValueAccessor + Validator).
 * While focused the raw text is editable ("1234,5"); on blur it is formatted ("1.234,50").
 */
@Directive()
export abstract class AfNumericInputBase implements ControlValueAccessor, Validator {
  private static nextId = 0;

  protected readonly i18n = inject(AF_NUMBER_INPUT_I18N);
  private readonly defaultLocale = inject(LOCALE_ID);

  /** Visible label. */
  label = input('');
  /** Accessible name when no visible label is rendered (e.g. inside table cells). */
  ariaLabel = input('');
  /** Hint text below the field. */
  hint = input('');
  /** External error message (e.g. from the server); takes precedence over built-in messages. */
  error = input('');
  /** Placeholder text. */
  placeholder = input('');
  /** Locale for parsing and formatting (defaults to `LOCALE_ID`). */
  locale = input<string>('');
  /** Minimum allowed value. */
  min = input<number | undefined, unknown>(undefined, { transform: optionalNumber });
  /** Maximum allowed value. */
  max = input<number | undefined, unknown>(undefined, { transform: optionalNumber });
  /** Step for arrow-key increments. */
  step = input(1, { transform: numberAttribute });
  /** Whether the input is disabled. */
  disabled = model(false);
  /** Unique id of the native input. */
  inputId = input(`af-number-input-${AfNumericInputBase.nextId++}`);

  /** @docs-private Displayed text. */
  readonly text = signal('');
  /** @docs-private */
  readonly focused = signal(false);
  /** @docs-private Built-in validation message (parse/min/max/fraction digits). */
  readonly validationError = signal('');
  private readonly touched = signal(false);
  private current: number | null = null;
  private onChange: (value: number | null) => void = () => {};
  private onTouched: () => void = () => {};
  private onValidatorChange: () => void = () => {};

  /** Fraction digits shown when formatted. */
  abstract minFraction(): number;
  /** Fraction digits accepted. */
  abstract maxFraction(): number;
  /** Text of the addon (currency symbol or unit). */
  abstract addon(): string;
  /** Position of the addon. */
  abstract addonPosition(): 'start' | 'end';
  /** Converts the displayed major value to the emitted model value. */
  protected abstract toModel(canonical: string): number | undefined;
  /** Converts the model value to the displayed major value. */
  protected abstract fromModel(value: number): number;

  readonly resolvedLocale = computed(() => this.locale() || this.defaultLocale);
  readonly shownError = computed(
    () => this.error() || (this.touched() ? this.validationError() : ''),
  );
  readonly describedBy = computed(() => {
    if (this.shownError()) return `${this.inputId()}-error`;
    return this.hint() ? `${this.inputId()}-hint` : null;
  });

  /** @docs-private */
  onFocus(): void {
    this.focused.set(true);
    if (this.current !== null && !this.validationError()) {
      this.text.set(this.format(this.fromModel(this.current), false));
    }
  }

  /** @docs-private */
  onBlur(): void {
    this.focused.set(false);
    this.touched.set(true);
    this.onTouched();
    if (this.current !== null && !this.validationError()) {
      this.text.set(this.format(this.fromModel(this.current), true));
    }
  }

  /** @docs-private */
  onInput(event: Event): void {
    const raw = (event.target as HTMLInputElement).value;
    this.text.set(raw);
    this.commit(raw);
  }

  /** @docs-private Arrow keys change the value by `step`. */
  onKeydown(event: KeyboardEvent): void {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    event.preventDefault();
    const base = this.current === null ? 0 : this.fromModel(this.current);
    const next = base + (event.key === 'ArrowUp' ? this.step() : -this.step());
    const clamped = Math.min(this.max() ?? Infinity, Math.max(this.min() ?? -Infinity, next));
    const text = this.format(Number(clamped.toFixed(this.maxFraction())), false);
    this.text.set(text);
    this.commit(text);
  }

  /** @docs-private */
  writeValue(value: number | null): void {
    this.current = value ?? null;
    this.validationError.set('');
    this.text.set(
      this.current === null ? '' : this.format(this.fromModel(this.current), !this.focused()),
    );
  }

  /** @docs-private */
  registerOnChange(fn: (value: number | null) => void): void {
    this.onChange = fn;
  }

  /** @docs-private */
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  /** @docs-private */
  setDisabledState(isDisabled: boolean): void {
    this.disabled.set(isDisabled);
  }

  /** @docs-private */
  registerOnValidatorChange(fn: () => void): void {
    this.onValidatorChange = fn;
  }

  /** @docs-private */
  validate(_control: AbstractControl): ValidationErrors | null {
    return this.validationError() ? { afNumber: this.validationError() } : null;
  }

  private commit(raw: string): void {
    const canonical = afNormalizeNumber(raw, this.resolvedLocale());
    let error = '';
    let value: number | null = null;
    if (canonical === undefined) {
      error = this.i18n.parse;
    } else if (canonical !== null) {
      if (afFractionDigits(canonical) > this.maxFraction()) {
        error = this.i18n.fractionDigits.replace('{digits}', String(this.maxFraction()));
      } else {
        const major = Number(canonical);
        const min = this.min();
        const max = this.max();
        if (min !== undefined && major < min)
          error = this.i18n.min.replace('{min}', this.format(min, true));
        else if (max !== undefined && major > max)
          error = this.i18n.max.replace('{max}', this.format(max, true));
        value = this.toModel(canonical) ?? null;
      }
    }
    this.validationError.set(error);
    if (!error) {
      this.current = value;
      this.onChange(value);
    }
    this.onValidatorChange();
  }

  private format(value: number, grouping: boolean): string {
    return afFormatNumber(
      value,
      this.resolvedLocale(),
      grouping ? this.minFraction() : 0,
      this.maxFraction(),
      grouping,
    );
  }
}

function optionalNumber(value: unknown): number | undefined {
  return value === null || value === undefined || value === '' ? undefined : Number(value);
}

/**
 * Locale-aware number input (quantities, percentages) with optional unit suffix.
 * Value type: `number | null`.
 *
 * @example
 * <af-number-input label="Menge" unit="Std." [maxFractionDigits]="4" formControlName="quantity" />
 */
@Component({
  selector: 'af-number-input',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: block' },
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => AfNumberInputComponent),
      multi: true,
    },
    { provide: NG_VALIDATORS, useExisting: forwardRef(() => AfNumberInputComponent), multi: true },
  ],
  template: TEMPLATE,
})
export class AfNumberInputComponent extends AfNumericInputBase {
  /** Unit shown as suffix addon (e.g. "Std."). */
  unit = input('');
  /** Minimum fraction digits when formatted. */
  minFractionDigits = input(0, { transform: numberAttribute });
  /** Maximum accepted fraction digits. */
  maxFractionDigits = input(2, { transform: numberAttribute });
  /** Whether integers only are accepted (shortcut for maxFractionDigits = 0). */
  integer = input(false, { transform: booleanAttribute });

  minFraction(): number {
    return this.integer() ? 0 : this.minFractionDigits();
  }

  maxFraction(): number {
    return this.integer() ? 0 : this.maxFractionDigits();
  }

  addon(): string {
    return this.unit();
  }

  addonPosition(): 'start' | 'end' {
    return 'end';
  }

  protected toModel(canonical: string): number {
    return Number(canonical);
  }

  protected fromModel(value: number): number {
    return value;
  }
}

/**
 * Locale-aware currency input. With `valueMode="minor"` the model is an integer in minor units
 * (e.g. cents) – exact, without floating-point rounding.
 *
 * @example
 * <af-currency-input label="Preis netto" valueMode="minor" formControlName="unitPriceCents" />
 */
@Component({
  selector: 'af-currency-input',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: block' },
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => AfCurrencyInputComponent),
      multi: true,
    },
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => AfCurrencyInputComponent),
      multi: true,
    },
  ],
  template: TEMPLATE,
})
export class AfCurrencyInputComponent extends AfNumericInputBase {
  /** ISO 4217 currency code. */
  currency = input('EUR');
  /** `major` = number in currency units (12.5), `minor` = integer minor units (1250). */
  valueMode = input<'major' | 'minor'>('major');
  /** Position of the currency symbol. */
  symbolPosition = input<'start' | 'end'>('end');

  private readonly digits = computed(() =>
    afCurrencyFractionDigits(this.currency(), this.resolvedLocale()),
  );
  private readonly symbol = computed(() =>
    afCurrencySymbol(this.currency(), this.resolvedLocale()),
  );

  minFraction(): number {
    return this.digits();
  }

  maxFraction(): number {
    return this.digits();
  }

  addon(): string {
    return this.symbol();
  }

  addonPosition(): 'start' | 'end' {
    return this.symbolPosition();
  }

  protected toModel(canonical: string): number | undefined {
    return this.valueMode() === 'minor'
      ? afToMinorUnits(canonical, this.digits())
      : Number(canonical);
  }

  protected fromModel(value: number): number {
    return this.valueMode() === 'minor' ? afFromMinorUnits(value, this.digits()) : value;
  }
}
