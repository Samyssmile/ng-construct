import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import {
  AfBottomNavComponent,
  AfBottomNavIconDirective,
  AfBottomNavItem,
} from './bottom-nav.component';
import { checkA11y } from '../../testing/axe-helper';

@Component({ changeDetection: ChangeDetectionStrategy.Eager, template: '' })
class RoutedPageComponent {}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [AfBottomNavComponent, AfBottomNavIconDirective],
  template: `
    <af-bottom-nav [items]="items" fixed (action)="actions.set(actions() + 1)">
      <ng-template afBottomNavIcon let-item>
        <svg viewBox="0 0 24 24" [attr.data-icon]="item.id"><circle cx="12" cy="12" r="8" /></svg>
      </ng-template>
    </af-bottom-nav>
  `,
})
class HostComponent {
  readonly items: AfBottomNavItem[] = [
    { id: 'home', label: 'Start', routerLink: '/', exact: true },
    { id: 'invoices', label: 'Rechnungen', routerLink: '/rechnungen' },
    { id: 'more', label: 'Mehr' },
  ];
  readonly actions = signal(0);
}

describe('AfBottomNavComponent', () => {
  const setup = async (url: string) => {
    TestBed.configureTestingModule({
      imports: [HostComponent],
      providers: [
        provideRouter([
          { path: '', component: RoutedPageComponent },
          { path: 'rechnungen', component: RoutedPageComponent },
          { path: 'rechnungen/:id', component: RoutedPageComponent },
        ]),
      ],
    });
    const fixture = TestBed.createComponent(HostComponent);
    await TestBed.inject(Router).navigateByUrl(url);
    fixture.detectChanges();
    await fixture.whenStable();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  };

  it('renders a labelled, fixed nav with links, an action button and icons', async () => {
    const { el } = await setup('/');
    const nav = el.querySelector('nav')!;
    expect(nav.getAttribute('aria-label')).toBe('Main navigation');
    expect(nav.classList).toContain('ct-bottom-nav--fixed');
    expect(el.querySelectorAll('a.ct-bottom-nav__link').length).toBe(2);
    expect(el.querySelectorAll('button.ct-bottom-nav__link').length).toBe(1);
    expect(el.querySelector('[data-icon="invoices"]')).not.toBeNull();
    expect(el.querySelector('.ct-bottom-nav__icon')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('marks the active destination with aria-current, the start page only when exact', async () => {
    const { el } = await setup('/rechnungen/42');
    const links = el.querySelectorAll('a.ct-bottom-nav__link');
    expect(links[0].hasAttribute('aria-current')).toBe(false);
    expect(links[1].getAttribute('aria-current')).toBe('page');
  });

  it('emits action items instead of navigating', async () => {
    const { el, fixture } = await setup('/');
    el.querySelector<HTMLButtonElement>('button.ct-bottom-nav__link')!.click();
    expect(fixture.componentInstance.actions()).toBe(1);
  });

  it('leaves the host display to the product (no inline style), so a class can hide it', async () => {
    const { el } = await setup('/');
    const host = el.querySelector('af-bottom-nav') as HTMLElement;
    expect(host.getAttribute('style')).toBeNull();
    expect(getComputedStyle(host).display).toBe('block');
  });

  it('has no axe violations', async () => {
    const { el } = await setup('/');
    await checkA11y(el);
  });
});
