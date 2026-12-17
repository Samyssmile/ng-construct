# @neuravision/ng-construct

Standalone Angular components for the [Construct design system](https://github.com/Samyssmile/construct).
Requires Angular 21.1 or 22 and Construct 2.4 or later in the 2.x series.
Use matching versions of `@angular/core`, `@angular/forms` and `@angular/router`.
On Angular 21, install any missing peers at the exact version of your application first.
For example, an app on Angular 21.1.2 can run `npm install @angular/forms@21.1.2 @angular/router@21.1.2`
to prevent npm selecting Angular 22 for a missing peer.

```sh
npm install @neuravision/ng-construct @neuravision/construct @lucide/angular
```

Add both imports to your global stylesheet.

```css
@import '@neuravision/construct/foundations.css';
@import '@neuravision/construct/components/components.css';
```

Import the components you use directly.

```ts
import { Component } from '@angular/core';
import { AfDurationInputComponent } from '@neuravision/ng-construct';

@Component({
  selector: 'app-duration',
  imports: [AfDurationInputComponent],
  template: '<af-duration-input label="Duration" />',
})
export class DurationComponent {}
```

To use German labels and validation messages, add the preset to your application providers.

```ts
import { provideConstructI18n } from '@neuravision/ng-construct';
import { AF_I18N_DE } from '@neuravision/ng-construct/i18n/de';

export const appConfig = {
  providers: [provideConstructI18n(AF_I18N_DE)],
};
```

[Component guide](https://github.com/Samyssmile/ng-construct#readme) · [Changelog](https://github.com/Samyssmile/ng-construct/blob/main/CHANGELOG.md) · [MIT license](https://github.com/Samyssmile/ng-construct/blob/main/LICENSE)
