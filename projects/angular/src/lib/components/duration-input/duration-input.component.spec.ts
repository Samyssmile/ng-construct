import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { AfDurationInputComponent } from './duration-input.component';
import { afParseDuration } from './duration-format';
import { checkA11y } from '../../testing/axe-helper';
import { AfDurationInputHarness } from './duration-input.harness';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AfDurationInputComponent],
  template: '<af-duration-input label="Duration" inputId="duration" [formControl]="value" />',
})
class Host {
  value = new FormControl<number | null>(null);
}

describe('duration input', () => {
  it.each(['1:30', '1,5', '1.5', '1h30', '1h30m', '90m', '1 h 30'])(
    'parses %s as 90 minutes',
    (text) => expect(afParseDuration(text)).toBe(90),
  );
  it.each(['1:99', '-1', '1foo', 'NaN', '1,2.3', '1h90'])('rejects %s', (text) =>
    expect(afParseDuration(text)).toBeUndefined(),
  );
  it('parses hours, boundaries and fractional minutes', () => {
    expect(afParseDuration('2')).toBe(120);
    expect(afParseDuration('1m')).toBe(1);
    expect(afParseDuration('24:00')).toBe(1440);
    expect(afParseDuration('1.3333')).toBe(80);
    expect(afParseDuration('')).toBeNull();
  });
  it('supports CVA, bounds, invalid value clearing, and a described interpretation without live announcements', async () => {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    input.value = '90m';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(fixture.componentInstance.value.value).toBe(90);
    expect(input.getAttribute('aria-describedby')).toBe('duration-hint');
    expect(fixture.nativeElement.querySelector('[aria-live]')).toBeNull();
    input.dispatchEvent(new Event('blur'));
    fixture.detectChanges();
    expect(input.value).toBe('1:30');
    input.value = '25';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(fixture.componentInstance.value.valid).toBe(false);
    expect(fixture.componentInstance.value.value).toBeNull();
    fixture.componentInstance.value.setValue(1);
    fixture.detectChanges();
    expect(input.value).toBe('0:01');
    await checkA11y(fixture.nativeElement);
    fixture.componentInstance.value.disable();
    fixture.detectChanges();
    expect(input.disabled).toBe(true);
  });
  it('supports editing and correcting duration through the harness', () => {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const harness = new AfDurationInputHarness(fixture.nativeElement);
    harness.enterDuration('1,5');
    fixture.detectChanges();
    expect(fixture.componentInstance.value.value).toBe(90);
    expect(harness.getInterpretation()).toContain('1');
    harness.enterDuration('later');
    harness.blur();
    fixture.detectChanges();
    expect(harness.getError()).toBeTruthy();
    expect(fixture.componentInstance.value.valid).toBe(false);
    harness.enterDuration('1m');
    harness.blur();
    fixture.detectChanges();
    expect(harness.getInput().value).toBe('0:01');
    expect(harness.getError()).toBeNull();
    expect(fixture.componentInstance.value.valid).toBe(true);
  });
});
