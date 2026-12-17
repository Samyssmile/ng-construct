import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { AfCurrencyInputComponent, AfNumberInputComponent } from './number-input.component';
import { afNormalizeNumber, afToMinorUnits } from './number-format';
import { checkA11y } from '../../testing/axe-helper';

describe('number-format', () => {
  it.each([
    ['1234,5', 'de-DE', '1234.5'],
    ['1.234,50', 'de-DE', '1234.50'],
    ['1.234', 'de-DE', '1234'],
    ['62.5', 'de-DE', '62.5'],
    ['-0,5', 'de-DE', '-0.5'],
    [',25', 'de-DE', '0.25'],
    ['1,234.5', 'en-US', '1234.5'],
    ['1234,5', 'en-US', '1234.5'],
    ['', 'de-DE', null],
    ['abc', 'de-DE', undefined],
    ['1,2,3', 'de-DE', undefined],
  ])('normalizes %s (%s) to %s', (text, locale, expected) => {
    expect(afNormalizeNumber(text, locale)).toBe(expected);
  });

  it('converts to minor units without floating point error', () => {
    expect(afToMinorUnits('0.29', 2)).toBe(29);
    expect(afToMinorUnits('1234.5', 2)).toBe(123450);
    expect(afToMinorUnits('-19.99', 2)).toBe(-1999);
    expect(afToMinorUnits('1.234', 2)).toBeUndefined();
  });
});

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [AfNumberInputComponent, AfCurrencyInputComponent, ReactiveFormsModule],
  template: `
    <af-number-input
      label="Menge"
      unit="Std."
      [maxFractionDigits]="4"
      [min]="0"
      [formControl]="quantity"
      inputId="qty"
    />
    <af-currency-input
      label="Preis"
      valueMode="minor"
      locale="de-DE"
      [formControl]="price"
      inputId="price"
    />
  `,
})
class HostComponent {
  quantity = new FormControl<number | null>(62.5);
  price = new FormControl<number | null>(9500);
}

describe('AfNumberInputComponent / AfCurrencyInputComponent', () => {
  const setup = () => {
    TestBed.configureTestingModule({ imports: [HostComponent] });
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    return {
      fixture,
      host: fixture.componentInstance,
      qty: el.querySelector<HTMLInputElement>('#qty')!,
      price: el.querySelector<HTMLInputElement>('#price')!,
    };
  };
  const type = (input: HTMLInputElement, value: string) => {
    input.dispatchEvent(new Event('focus'));
    input.value = value;
    input.dispatchEvent(new Event('input'));
  };

  it('formats the model value with currency symbol and minor units', () => {
    const { price, fixture } = setup();
    expect(price.value).toBe('95,00');
    expect(fixture.nativeElement.textContent).toContain('€');
  });

  it('parses German input into minor units on typing', () => {
    const { price, host, fixture } = setup();
    type(price, '1.234,5');
    expect(host.price.value).toBe(123450);
    price.dispatchEvent(new Event('blur'));
    fixture.detectChanges();
    expect(price.value).toBe('1.234,50');
  });

  it('reports parse and min errors as validation errors', () => {
    const { qty, host, fixture } = setup();
    type(qty, 'abc');
    qty.dispatchEvent(new Event('blur'));
    fixture.detectChanges();
    expect(host.quantity.valid).toBe(false);
    expect(qty.getAttribute('aria-invalid')).toBe('true');

    type(qty, '-1');
    expect(host.quantity.valid).toBe(false);
    type(qty, '2,25');
    expect(host.quantity.valid).toBe(true);
    expect(host.quantity.value).toBe(2.25);
  });

  it('steps with arrow keys', () => {
    const { qty, host } = setup();
    qty.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp' }));
    expect(host.quantity.value).toBe(63.5);
  });

  it('has no axe violations', async () => {
    const { fixture } = setup();
    await checkA11y(fixture.nativeElement);
  });
});
