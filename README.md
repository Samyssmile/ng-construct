<div align="center">

[![ng-construct — Angular components for the Construct design system](.github/assets/banner.png)](https://www.npmjs.com/package/@neuravision/ng-construct)

# ng-construct

**The official Angular component library for the [Construct](https://github.com/Samyssmile/construct) design system.**

[![npm version](https://img.shields.io/npm/v/@neuravision/ng-construct?color=F4581C&label=npm&logo=npm)](https://www.npmjs.com/package/@neuravision/ng-construct)
[![npm downloads](https://img.shields.io/npm/dm/@neuravision/ng-construct?color=F4581C)](https://www.npmjs.com/package/@neuravision/ng-construct)
[![CI](https://github.com/Samyssmile/ng-construct/actions/workflows/ci.yml/badge.svg)](https://github.com/Samyssmile/ng-construct/actions/workflows/ci.yml)
[![Angular](https://img.shields.io/badge/Angular-21_%7C_22-DD0031?logo=angular&logoColor=white)](https://angular.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![WCAG 2.1 AA](https://img.shields.io/badge/WCAG_2.1-AA-2ea44f)](https://samyssmile.github.io/construct/)
[![License: MIT](https://img.shields.io/npm/l/@neuravision/ng-construct?color=2ea44f)](LICENSE)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-2ea44f)](CONTRIBUTING.md)

[Live Demo](https://samyssmile.github.io/ng-construct/) · [Install](#-install) · [Usage](#-usage) · [Components](#-components) · [Theming](#-theming) · [Design System](https://samyssmile.github.io/construct/) · [Contributing](CONTRIBUTING.md)

</div>

---

## Why ng-construct?

`ng-construct` wraps the framework-agnostic [Construct](https://github.com/Samyssmile/construct) CSS design
system into idiomatic, **modern Angular** components — so you get accessible, themeable UI with a typed,
signal-based API and zero boilerplate.

- ⚡ **Modern Angular** — standalone components, `input()` / `output()` functions, **signals** & `computed()`
- 🚀 **Fast by default** — `ChangeDetectionStrategy.OnPush` everywhere
- ♿ **Accessible** — built on Construct's WCAG 2.1 AA foundation (keyboard, ARIA, focus management)
- 🧩 **47+ components** — forms, overlays, data display, navigation, full app shells
- 🎨 **Themeable** — light / dark / high-contrast via a single `data-theme` attribute
- 📝 **Forms-ready** — inputs implement `ControlValueAccessor` for reactive & template-driven forms
- 🔤 **Fully typed** — first-class TypeScript, autocomplete for every input

## 📦 Install

```bash
npm install @neuravision/ng-construct @neuravision/construct @lucide/angular
```

Add the Construct global styles to your `styles.css`:

```css
@import '@neuravision/construct/foundations.css';
@import '@neuravision/construct/components/components.css';
```

**Requirements:** Angular `21.1+` or `22.x` · `@neuravision/construct` `^2.4.0`

Use matching versions of `@angular/core`, `@angular/forms` and `@angular/router`.
On Angular 21, install any missing peers at the exact version of your application first.
For example, an app on Angular 21.1.2 can run `npm install @angular/forms@21.1.2 @angular/router@21.1.2`
to prevent npm selecting Angular 22 for a missing peer.

## 🚀 Usage

Import the standalone components you need and use their `af-` selectors:

```typescript
import { Component } from '@angular/core';
import { AfButtonComponent, AfInputComponent } from '@neuravision/ng-construct';

@Component({
  selector: 'app-login',
  imports: [AfInputComponent, AfButtonComponent],
  template: `
    <af-input label="Email" type="email" placeholder="name@company.com" [(value)]="email" />
    <af-button variant="primary" (click)="onSubmit()">Sign in</af-button>
  `,
})
export class LoginComponent {
  email = '';
  onSubmit() { /* ... */ }
}
```

## German component labels

The German preset includes navigation, validation and screen reader messages. Import the preset
only in applications that use it.

```typescript
import { provideConstructI18n } from '@neuravision/ng-construct';
import { AF_I18N_DE } from '@neuravision/ng-construct/i18n/de';

export const appConfig = {
  providers: [provideConstructI18n(AF_I18N_DE)],
};
```

## 🎨 Theming

Theming is inherited from Construct — set `data-theme` on `<html>` (or any container):

```html
<html data-theme="dark"> … </html>
```

Supported values: `light` (default), `dark`, `high-contrast`. With none set, the system preference
(`prefers-color-scheme`, `prefers-contrast`) is respected automatically.

## 🧩 Components

| Component | Selector | Category |
|-----------|----------|----------|
| Accordion | `af-accordion` | Layout |
| Alert | `af-alert` | Feedback |
| App Shell | `af-app-shell` | Layout |
| App Shell V2 | `af-app-shell-v2` | Layout |
| Avatar | `af-avatar` | Data Display |
| Badge | `af-badge` | Data Display |
| Banner | `af-banner` | Feedback |
| Breadcrumbs | `af-breadcrumbs` | Navigation |
| Button | `af-button` | Actions |
| Card | `af-card` | Layout |
| Checkbox | `af-checkbox` | Data Entry |
| Chip | `af-chip` | Data Display |
| Chip Input | `af-chip-input` | Data Entry |
| Combobox | `af-combobox` | Data Entry |
| Data Table | `af-data-table` | Data Display |
| Datepicker | `af-datepicker` | Data Entry |
| Divider | `af-divider` | Layout |
| Drawer | `af-drawer` | Overlays |
| Dropdown | `af-dropdown` | Overlays |
| Empty State | `af-empty-state` | Feedback |
| Field | `af-field` | Form |
| File Upload | `af-file-upload` | Data Entry |
| Icon | `af-icon` | Data Display |
| Input | `af-input` | Data Entry |
| List | `af-list` | Data Display |
| Modal | `af-modal` | Overlays |
| Navbar | `af-navbar` | Navigation |
| Nav Tabs | `af-nav-tabs` | Navigation |
| Pagination | `af-pagination` | Navigation |
| Popover | `af-popover` | Overlays |
| Progress Bar | `af-progress-bar` | Feedback |
| Radio | `af-radio` | Data Entry |
| Select | `af-select` | Data Entry |
| Select Menu | `af-select-menu` | Data Entry |
| Sidebar | `af-sidebar` | Layout |
| Skeleton | `af-skeleton` | Feedback |
| Skip Link | `af-skip-link` | Navigation |
| Slider | `af-slider` | Data Entry |
| Spinner | `af-spinner` | Feedback |
| Switch | `af-switch` | Data Entry |
| Table | `af-table` | Data Display |
| Tabs | `af-tabs` | Layout |
| Textarea | `af-textarea` | Data Entry |
| Toast | `AfToastService` | Feedback |
| Toggle Group | `af-toggle-group` | Actions |
| Toolbar | `af-toolbar` | Actions |
| Tooltip | `af-tooltip` | Overlays |

### Services & Pipes

| Export | Description |
|--------|-------------|
| `AfToastService` | Programmatic toast notifications |
| `AfFormatLabelPipe` | Transforms `snake_case` → Title Case |

## 🛠️ Development

This repository is an Angular workspace with two projects:

- **`projects/angular`** — the `@neuravision/ng-construct` library (built with `@angular/build:library`)
- **`projects/demo`** — a showcase app that consumes the library

```bash
npm ci                   # install locked dependencies
npm run build            # build library, then demo
npm start                # demo app → http://localhost:4200
npx ng test angular --watch=false
```

> The demo app must be built **after** the library, since it imports from `@neuravision/ng-construct`
> (resolved to `dist/angular`).

## 🤝 Contributing

Contributions are welcome! See the [Contributing Guide](CONTRIBUTING.md) and
[Code of Conduct](CODE_OF_CONDUCT.md). For security reports, see [SECURITY.md](SECURITY.md).

## 🔗 Related

- [**Construct**](https://github.com/Samyssmile/construct) — the underlying framework-agnostic design system
- [**Live Storybook**](https://samyssmile.github.io/construct/) — interactive component & token reference

## 📄 License

[MIT](LICENSE) © Construct contributors

### Duration input

`AfDurationInputComponent` accepts `1:30`, `1,5`, `1.5`, `1h30` and `90m`. Bare numbers are hours. Its form value is integer minutes (or `null`), with a default range of 1–1440. The interpretation is linked with `aria-describedby`, not announced on every keystroke. Invalid input clears the form value and makes the control invalid. `AF_DURATION_INPUT_I18N` customizes messages; the German preset includes them.

```html
<af-duration-input label="Duration" [formControl]="minutes" />
```

Use it in a normal form: Enter submits through the browser's form semantics. `min`, `max`, `error`, `inputId`, `ariaLabel`, `placeholder`, and disabled form state are supported.
