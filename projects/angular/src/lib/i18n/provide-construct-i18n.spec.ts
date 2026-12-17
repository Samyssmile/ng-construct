import { TestBed } from '@angular/core/testing';
import { AF_I18N_DE } from '../../../i18n/de/af-i18n-de';
import { AfDrawerComponent } from '../components/drawer/drawer.component';
import { AF_DRAWER_I18N } from '../components/drawer/drawer.i18n';
import { AfPaginationComponent } from '../components/pagination/pagination.component';
import { AF_PAGINATION_I18N } from '../components/pagination/pagination.i18n';
import { AF_TOAST_I18N } from '../components/toast/toast.i18n';
import { provideConstructI18n } from './provide-construct-i18n';

describe('provideConstructI18n', () => {
  it('provides the German preset to the components', () => {
    TestBed.configureTestingModule({ providers: [provideConstructI18n(AF_I18N_DE)] });

    const pagination = TestBed.createComponent(AfPaginationComponent);
    pagination.componentRef.setInput('totalPages', 3);
    pagination.detectChanges();
    const nav: HTMLElement = pagination.nativeElement.querySelector('nav');
    expect(nav.getAttribute('aria-label')).toBe('Seitennavigation');
    expect(nav.textContent).toContain('Zurück');
    expect(nav.textContent).toContain('Weiter');

    const drawer = TestBed.createComponent(AfDrawerComponent);
    expect(drawer.componentInstance.closeButtonAriaLabel()).toBe('Seitenleiste schließen');
  });

  it('keeps the English defaults for components missing in a partial preset', () => {
    TestBed.configureTestingModule({
      providers: [provideConstructI18n({ drawer: { close: 'Schließen' } })],
    });

    expect(TestBed.inject(AF_DRAWER_I18N).close).toBe('Schließen');
    expect(TestBed.inject(AF_PAGINATION_I18N).navigation).toBe('Pagination');
    expect(TestBed.inject(AF_TOAST_I18N).close).toBe('Close');
  });

  it('translates every text of the German preset', () => {
    for (const [component, texts] of Object.entries(AF_I18N_DE)) {
      for (const [key, text] of Object.entries(texts as Record<string, string>)) {
        expect(text.trim(), `${component}.${key}`).not.toBe('');
      }
    }
  });
});
