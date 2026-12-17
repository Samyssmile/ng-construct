import {
  ChangeDetectionStrategy,
  Component,
  Directive,
  TemplateRef,
  booleanAttribute,
  contentChild,
  inject,
  input,
  output,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AF_BOTTOM_NAV_I18N } from './bottom-nav.i18n';

/** A destination of `af-bottom-nav`. Items without `routerLink` render as buttons. */
export interface AfBottomNavItem {
  /** Unique identifier, also passed to the icon template. */
  id: string;
  /** Visible label. */
  label: string;
  /** Router link; omit it for an action item (e.g. "More"), which emits `action`. */
  routerLink?: string | readonly unknown[];
  /** Match the route exactly (e.g. for the start page `/`). */
  exact?: boolean;
}

/** Context of the `afBottomNavIcon` template. */
export interface AfBottomNavIconContext {
  $implicit: AfBottomNavItem;
}

/**
 * Template for the icon of each item; receives the item as implicit context.
 *
 * @example
 * <ng-template afBottomNavIcon let-item>…</ng-template>
 */
@Directive({ selector: 'ng-template[afBottomNavIcon]' })
export class AfBottomNavIconDirective {
  /** @docs-private */
  readonly template = inject<TemplateRef<AfBottomNavIconContext>>(TemplateRef);

  /** @docs-private Typed template context. */
  static ngTemplateContextGuard(
    _directive: AfBottomNavIconDirective,
    context: unknown,
  ): context is AfBottomNavIconContext {
    return true;
  }
}

/**
 * Bottom navigation for small screens, styled by Construct's `ct-bottom-nav`.
 * Router items get `aria-current="page"` when active; action items are native buttons.
 * The product decides at which breakpoint the bar replaces the sidebar.
 *
 * @example
 * <af-bottom-nav [items]="items" fixed (action)="openMore()">
 *   <ng-template afBottomNavIcon let-item>
 *     @switch (item.id) { @case ('invoices') { <svg lucideFileText></svg> } }
 *   </ng-template>
 * </af-bottom-nav>
 */
@Component({
  selector: 'af-bottom-nav',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet, RouterLink, RouterLinkActive],
  // :host instead of an inline style, so products can hide the bar with a class at their breakpoint.
  styles: ':host { display: block; }',
  template: `
    <nav
      class="ct-bottom-nav"
      [class.ct-bottom-nav--fixed]="fixed()"
      [attr.aria-label]="ariaLabel()"
    >
      <ul class="ct-bottom-nav__list">
        @for (item of items(); track item.id) {
          <li>
            @if (item.routerLink) {
              <a
                class="ct-bottom-nav__link"
                [routerLink]="item.routerLink"
                routerLinkActive
                [routerLinkActiveOptions]="{ exact: item.exact ?? false }"
                ariaCurrentWhenActive="page"
              >
                <ng-container *ngTemplateOutlet="itemContent; context: { $implicit: item }" />
              </a>
            } @else {
              <button class="ct-bottom-nav__link" type="button" (click)="action.emit(item)">
                <ng-container *ngTemplateOutlet="itemContent; context: { $implicit: item }" />
              </button>
            }
          </li>
        }
      </ul>
    </nav>

    <ng-template #itemContent let-item>
      @if (iconTemplate(); as icon) {
        <span class="ct-bottom-nav__icon" aria-hidden="true">
          <ng-container *ngTemplateOutlet="icon.template; context: { $implicit: item }" />
        </span>
      }
      <span class="ct-bottom-nav__label">{{ item.label }}</span>
    </ng-template>
  `,
})
export class AfBottomNavComponent {
  /** @docs-private Localized texts. */
  readonly i18n = inject(AF_BOTTOM_NAV_I18N);

  /** Destinations (3–5 work best). */
  items = input.required<readonly AfBottomNavItem[]>();
  /** Accessible name of the navigation landmark. */
  ariaLabel = input(this.i18n.navigation);
  /** Pins the bar to the bottom of the viewport (safe-area aware). */
  fixed = input(false, { transform: booleanAttribute });

  /** Emits when an item without `routerLink` is activated. */
  readonly action = output<AfBottomNavItem>();

  /** @docs-private */
  readonly iconTemplate = contentChild(AfBottomNavIconDirective);
}
