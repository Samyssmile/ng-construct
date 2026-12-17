import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { AfStepComponent, AfStepperComponent } from './stepper.component';
import { checkA11y } from '../../testing/axe-helper';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [AfStepperComponent, AfStepComponent],
  template: `
    <af-stepper label="Einrichtung" [(activeIndex)]="index" [linear]="true">
      <af-step label="Unternehmen" [completed]="firstDone()" />
      <af-step label="Steuern" />
      <af-step label="Auftritt" optional />
    </af-stepper>
  `,
})
class HostComponent {
  index = signal(0);
  firstDone = signal(false);
}

describe('AfStepperComponent', () => {
  const setup = () => {
    TestBed.configureTestingModule({ imports: [HostComponent] });
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    return { fixture, host: fixture.componentInstance, el: fixture.nativeElement as HTMLElement };
  };

  it('renders a labelled nav with an ordered list and marks the current step', () => {
    const { el } = setup();
    expect(el.querySelector('nav')?.getAttribute('aria-label')).toBe('Einrichtung');
    const items = el.querySelectorAll('li');
    expect(items.length).toBe(3);
    expect(items[0].getAttribute('aria-current')).toBe('step');
  });

  it('blocks future steps in linear mode until previous steps are completed', () => {
    const { el, fixture, host } = setup();
    const buttons = () => el.querySelectorAll<HTMLButtonElement>('button');
    expect(buttons()[1].disabled).toBe(true);

    host.firstDone.set(true);
    fixture.detectChanges();
    expect(buttons()[1].disabled).toBe(false);
    buttons()[1].click();
    fixture.detectChanges();
    expect(host.index()).toBe(1);
    expect(el.querySelectorAll('li')[1].getAttribute('aria-current')).toBe('step');
  });

  it('has no axe violations', async () => {
    const { fixture } = setup();
    await checkA11y(fixture.nativeElement);
  });
});
