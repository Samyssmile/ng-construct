# Changelog

All notable changes to `@neuravision/ng-construct` will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.16.0] - 2026-12-17

### Changed

- The workspace and demo now use Angular 22.3 and TypeScript 6.0. Test hosts
  explicitly retain their previous change detection behavior. The library keeps
  its explicit OnPush strategy, partial compilation and Angular 21.1 / 22 peer ranges.
- The Angular CLI library builder now packages the public entry point in
  `projects/angular/src/public-api.ts` and writes the package to `dist/angular`.
- The Angular test runner now uses Vitest 5.1.

### Fixed

- The package now declares the `@angular/forms` peer dependency required by its validators
  and value accessors. Use the same version as `@angular/core`.

## [0.15.1] - 2026-12-03

### Fixed

- **AfDatepicker:** focus works in apps without zone.js. Focus moves used `queueMicrotask`, which
  runs before such apps render: opening the calendar left focus in the input, and PageUp/PageDown
  dropped it to the body when the month changed. Focus now moves with `afterNextRender`, so opening
  focuses the selected day (range: its start), and PageUp/PageDown, the month and year views and
  Escape keep focus in the grid. Works with and without zone.js.

## [0.15.0] - 2026-11-20

### Added

- **AfDurationInput:** `af-duration-input` with integer-minute CVA values, forgiving hour/minute
  notation (`1:30`, `1,5`, `1h30`, `90m`), an accessible interpretation and German/English
  validation via `AF_DURATION_INPUT_I18N`; the German preset includes its texts.

## [0.14.0] - 2026-11-05

### Added

- **AfNumberInput / AfCurrencyInput:** locale-aware numeric inputs (ControlValueAccessor + Validator).
  While focused the raw text stays editable ("1234,5"), on blur it is formatted ("1.234,50").
  Separators come from `Intl.NumberFormat#formatToParts`; `,` and `.` are both accepted as the
  decimal separator when unambiguous. `af-currency-input` supports `valueMode="minor"` for exact
  integer minor units (cents). Unit/currency addon via `ct-input-group__addon`, arrow-key stepping,
  `min`/`max`/fraction-digit validation with `AF_NUMBER_INPUT_I18N`. Spec covers parsing tables,
  CVA, validation, stepping and axe.
- **AfStepper / AfStep:** progress indicator for multi-step flows. `<nav aria-label>` with an
  ordered list, `aria-current="step"`, native buttons, linear mode (future steps disabled until the
  previous ones are completed or optional), visually hidden position/state texts via
  `AF_STEPPER_I18N`. Styled by Construct's `ct-stepper` (state via `aria-current="step"` and
  `data-state`), so it follows Datum and Aperture; needs the Construct release that ships
  `components/stepper.css`.
- **AfBottomNav:** bottom navigation for small screens on Construct's `ct-bottom-nav`. Router items
  get `aria-current="page"` (`exact` per item), items without `routerLink` are buttons and emit
  `action` (e.g. "More"), icons via `<ng-template afBottomNavIcon let-item>`, `fixed` input,
  `AF_BOTTOM_NAV_I18N`.
- **AfInput:** `autocomplete` and `name` inputs are forwarded to the native input (password
  managers, WCAG 1.3.5 input purpose).
- **i18n for all components:** every built-in visible or screen-reader text now comes from an
  injection token with English defaults (`AF_<NAME>_I18N` next to each component). New tokens:
  app shell (v1 + v2), autocomplete, banner, breadcrumbs, chip, chip input, combobox, data table,
  datepicker, drawer, file upload, modal, nav tabs, navbar, pagination, skip link, spinner, toast,
  toolbar, bottom nav; the app shell panel label. Inputs with a text default (e.g. `previousLabel`,
  `closeButtonAriaLabel`) take it from the token, so explicit inputs still win.
- **`provideConstructI18n(preset)`:** sets the texts of all components in one call; partial
  presets keep the English defaults for the rest. Typed by `AfConstructI18n`.
- **German preset** as a separate, tree-shakable entry point:
  `import { AF_I18N_DE } from '@neuravision/ng-construct/i18n/de'` →
  `providers: [provideConstructI18n(AF_I18N_DE)]`. Neutral wording (no "du"/"Sie").

### Changed

- Peer dependency `@neuravision/construct` raised to `^2.4.0`: `af-stepper` and `af-bottom-nav` are
  styled by `ct-stepper` and `ct-bottom-nav`, which ship with Construct 2.4.0.

## [0.13.1] - 2026-11-03

### Fixed

- **AfNavTabs:** the tab of the current route shows its active indicator again, in both the
  `default` and `pill` variant. The active link now carries `data-state="active"`, which
  Construct's tabs stylesheet already styles, instead of a component-local copy of those rules
  keyed to `ct-tabs__trigger--active`. `aria-current="page"` is set through Router's
  `ariaCurrentWhenActive`. New spec covers navigation in both variants, query parameters and
  fragments on the current route, disabled tabs and axe.

## [0.13.0] - 2026-10-12

### Added

- **AfDatepicker:** new `locale` input (BCP-47, e.g. `'en-GB'`, `'de-DE'`; pass Angular's
  `LOCALE_ID` to match `DatePipe`). Month and weekday names, the calendar title, the month-grid
  labels and each day's accessible name now come from `Intl.DateTimeFormat` instead of hard-coded
  English tables, so a picker in an en-GB app reads "Sept" like the rest of the page and a German
  one "März". Unset — or an invalid tag such as `en_GB` — means `'en-US'`, which reproduces the
  previous names exactly (covered by a regression spec). Scope: names only; the week still starts
  on Monday and the component's own strings ("Today", "Previous month", …) stay English.
- **AfDatepicker:** `dateFormat` understands `MMMM` (full month name) next to `MMM`.
- **AfLineChart:** new `tickLabels` input — short x-axis text per category, aligned 1:1 with
  `categories` (e.g. `14:00` while the category reads `29 Sept 2026, 14:00`). Only the axis uses
  it; the data table and point tooltips keep the full category.

### Changed

- **AfDatepicker:** a day's accessible name follows the locale's long date format. For the
  default en-US that is "September 15, 2026" (0.12.1 read "15 September 2026").
- **AfDatepicker:** `weekdayLabels` / `weekdayFullLabels` are now read-only signals derived from
  `locale` (they were plain arrays).
- **AfTabs:** `tabs` is now a read-only signal derived from the projected panels (it was a plain
  array written by an effect). **AfTabPanel** gains `resolvedId`, the bound `id` or a stable
  generated one; `ensureId()` still works but is no longer needed.

### Fixed

- **AfLineChart:** x-axis labels no longer overlap. Labels were thinned to at most 12 regardless
  of their length, so dates like `2026-09-01` collided from about 30 categories on, and the last
  label was always forced in, even right next to the previous one. The chart now estimates each
  label's width (SSR-safe, no DOM measurement) and labels every n-th category so neighbours keep a
  gap; the last category stays labelled and replaces the previous pick if they would collide.
  The thinning lives in `chart-geometry` (`pickTickIndices`, `estimateTextWidth`) for the other
  charts to adopt.
- **AfTabs:** a trigger now updates when its panel's `label` or `disabled` binding changes. The
  OnPush tab bar rendered a plain array, so a live label such as `Members (3)` stayed stale until
  something else re-rendered the tabs (e.g. switching tabs). Covered by a regression spec, along
  with id wiring, keyboard navigation and axe.

## [0.12.1] - 2026-09-29

### Fixed

- **AfDatepicker:** passes axe-core again in every view. The day, month and year grids now
  follow Construct's APG date-picker markup: gridcells sit inside `role="row"` elements
  (`ct-datepicker__row` / `ct-datepicker__cell`), `aria-selected` moves from the button to its
  gridcell, and the buttons keep their native button role. Previously every gridcell was a direct
  child of the grid (`aria-required-parent` / `aria-required-children`, critical). Day buttons
  carry the full date as accessible name ("15 September 2026"), month buttons month and year.
- **AfDatepicker:** the trigger input has `role="combobox"`. `aria-expanded` is not allowed on
  a plain text input (`aria-allowed-attr`, critical); on a combobox it is, together with the
  existing `aria-haspopup="dialog"` and `aria-controls`.
- **AfDatepicker (range mode):** dismissing the calendar after picking only a start day (Escape,
  outside click, re-clicking the input) restores the last committed range. Before, the input kept
  showing the half-picked "1 Sep 2026 – ..." although nothing was applied, so the control
  misstated the active filter.
- **AfDatepicker (range mode):** opening the calendar shows and focuses the committed range start
  instead of always jumping to today.
- **AfDatepicker:** a pick fires `valueChanges` once instead of twice. The component called
  `onValidatorChange()` right after `onChange()`; the second `updateValueAndValidity()` re-emitted
  the same value (consumers reacting to `valueChanges` ran twice). The value change already
  re-runs the component's validator, so the call was redundant.

## [0.12.0] - 2026-09-17

### Fixed

- **AfTable / AfDataTable:** the scroll container around the table is a keyboard tab stop.
  Both components render an element that scrolls when the table is wider than its container
  (`ct-table-wrap`, and `ct-data-table__table`, whose table carries a 720px minimum width), but
  neither was reachable by keyboard — a mouse user could scroll to the hidden columns and a
  keyboard user could not. Needed since `@neuravision/construct` 2.3.1, where card, modal and
  drawer slots stopped stretching around wide content, so these wrappers scroll for real.

### Added

- **AfTable:** new `ariaLabel` input naming the scrollable region for screen readers. A `caption`
  names the region on its own — it is rendered with an id and referenced through `aria-labelledby`
  — so `ariaLabel` is for tables without a visible caption. Without either, the wrapper stays a
  plain tab stop and takes no `region` role, because an unnamed region announces nothing.
- **AfDataTable:** new `ariaLabel` input, same contract.

## [0.11.3] - 2026-07-16

### Added

- **AfCard:** new `datum` input (usable as bare attribute, `<af-card datum>`) that renders
  Construct's `ct-card--datum` corner register mark — the orange signature corner for
  section-level cards. Closes the gap where consumers had to bypass `af-card` with plain
  `ct-card` markup to get the datum look.

### Changed

- **ci:** Deploy the demo app to GitHub Pages on every push to `main`
  (<https://samyssmile.github.io/ng-construct/>). Repository / docs only — no library change.

## [0.11.2] - 2026-06-29

### Changed

- **ci:** Add project automation — a **CI** workflow (`build:angular` → `ng test angular` →
  `build:demo` on every push/PR to `main`), a **Release** workflow that publishes to npm when a
  GitHub Release is published (idempotent: skips when `NPM_TOKEN` is unset or the version already
  exists), and **Dependabot** for weekly npm and GitHub Actions updates (Angular toolchain grouped).
  A CI status badge was added to the README. No library code changed.

## [0.11.0] - 2026-06-27

### Changed

- **deps:** Upgrade the `@neuravision/construct` peer dependency to **`^2.0.0`** (was `^1.3.0`).
  Construct 2.0.0 is a new visual identity ("engineered for everyone") whose breaking changes —
  the `slate` → `stone` neutral primitive rename, the switch to the **Manrope** typeface, and the
  retuned state ramps plus the orange "datum" accent — all live in Construct's primitive/foundation
  layer and are carried automatically through `foundations.css` / `components.css`. The wrapper
  consumes only **semantic** tokens (`--color-bg-muted`, `--color-text-muted`, `--color-brand-primary`,
  `--color-chart-series-*`, …) and `ct-` classes, so no component required migration. Consumers must
  upgrade their installed `@neuravision/construct` to 2.x.

### Fixed

- **data-table:** Row-hover background now uses the canonical `--color-bg-muted` token (matching
  Construct's own `table.css` `tr:hover`) instead of the non-existent `--color-neutral-50`, which had
  never resolved. The hover affordance is now theme-aware across light, dark, and high-contrast.

## [0.10.0] - 2026-06-23

### Added

- **autocomplete:** New `AfAutocompleteComponent` (`af-autocomplete`) — an accessible async/remote
  autocomplete (typeahead) following the WAI-ARIA 1.2 combobox-with-listbox pattern. Unlike
  `AfCombobox` (which owns a static option list and filters it by label substring), this component is
  **external-filter only**: the consumer fetches and filters, then feeds the resolved results in via
  `options` and toggles `loading`. This makes it suitable for remote search across multiple sources,
  where a hit may have matched on a field that is not part of its visible label (e.g. a user matched
  by e-mail) — such hits would be wrongly dropped by `AfCombobox`'s internal substring filter.
  - Emits a selection **event** (`optionSelected`) instead of binding a value, so the same box can
    drive an action (apply a filter, navigate) while keeping the free text.
  - Option **groups** with headings (`group` key + `groupLabels`/`groupOrder`), a **loading** row, an
    **empty** row, and rich rows via the `*afAutocompleteOption` template directive.
  - Full keyboard support (Arrow/Home/End/Enter/Escape/Tab) using the WAI-ARIA manual-selection
    pattern — nothing is highlighted until the user navigates, so a free-text Enter never hijacks
    into a selection. Screen-reader announcements via a polite live region.
  - `hideOnEmpty` keeps the panel closed (rather than showing the empty row) while there are no
    options and no fetch is in flight — for boxes that also drive a live side effect (e.g. a text
    filter) so an empty suggestion list stays silent.
  - Standalone, OnPush, signal-based, SSR-safe; ships its own scoped styles built on the Construct
    control/`--ct-*` tokens. 21 new specs, axe-core verified.

## [0.9.0] - 2026-06-17

### Added

- **charts:** New SVG chart family wrapping the Construct `ct-chart` styling layer — the foundation the data dashboard work depends on. All components are standalone, OnPush, signal-based, SSR-safe (no DOM/`window`/`Date`), and accessible: every chart exposes `role="img"` + a descriptive `aria-label` and an always-present, visually-hidden data-table fallback (toggleable) so information is never conveyed by colour alone (WCAG 1.4.1); series colours come from the contrast-checked `--color-chart-series-*` tokens, and all strings are configurable via `AF_CHART_I18N`.
  - `AfLineChartComponent` (`af-line-chart`) — line / area, multi-series, nice axis ticks, null-gap handling.
  - `AfBarChartComponent` (`af-bar-chart`) — grouped & stacked, vertical & horizontal, gap-free histogram mode.
  - `AfDonutChartComponent` (`af-donut-chart`) — donut / pie with centre label and per-slice percentages.
  - `AfSparklineComponent` (`af-sparkline`) — compact inline trend line for KPI tiles.
  - `AfGaugeComponent` (`af-gauge`) — ring / semi gauge using the WAI-ARIA `meter` role with threshold-driven status colours.
  - Shared foundation: `AfChartDataTableComponent`, `AF_CHART_I18N`, the `AfChartSeries` / `AfChartDatum` / `AfGaugeThreshold` data contracts, the SSR-safe `chart-geometry` helpers, and a component test harness per chart. 93 new specs (axe-core verified) and Storybook stories under `Angular/Charts/*`.
- **construct:** Bumped peer dependency `@neuravision/construct` to `^1.3.0` (ships `chart.css` and the `--color-chart-series-*` palette tokens required by the charts).

### Fixed

- **bar-chart:** The value axis now always includes the zero baseline. Previously a chart whose every value (grouped) — or every stack total (stacked) — was negative produced a domain that excluded `0`, so bars were drawn from an off-canvas origin and, with `overflow: visible`, leaked over the toolbar/legend. The domain now reaches `max(0, …)`/`min(0, …)`, and stacked layouts use the smallest *negative stack total* rather than the smallest single value, keeping every bar on-canvas.
- **gauge:** `aria-valuenow` is now clamped into `[min, max]` as the WAI-ARIA `meter` role requires (an out-of-range `value` previously exposed `aria-valuenow > aria-valuemax`); `aria-valuetext` keeps the raw value so assistive tech still announces e.g. `"150%"`.
- **gauge:** The `strokeWidth` input now drives the rendered arc thickness via the `--ct-chart-gauge-width` custom property. It was previously bound as an SVG presentation attribute that the `ct-chart` class selector overrode, so the input changed only the arc radius — desyncing the geometry from the (fixed 14px) stroke.

## [0.8.0] - 2026-06-05

### Changed

- **peer-deps:** Widened the `@angular/*` peer dependency range to `^21.1.0 || ^22.0.0` so the library can be consumed from Angular 22 projects. The library uses only stable Angular APIs (signals, `input()`/`output()`, `computed()`, `ControlValueAccessor`); no source changes were required. Angular 21 remains supported.

## [0.7.0] - 2026-05-07

## [0.6.0] - 2026-05-07

### Added

- **tree:** New `AfTreeComponent` (`af-tree`) implementing the WAI-ARIA Tree View pattern over the Construct `ct-tree` CSS component. Signal-based, OnPush, generic over the node payload. Supports n-level nesting, single/multi selection, async lazy-load (`loadChildren`), client-side substring filtering with auto-expand and `<mark>` highlighting, content slots (`nodeContent`, `nodeActions`, `nodeWarning`, `empty`), and configurable i18n via `AF_TREE_I18N`. Full keyboard pattern (↑/↓/←/→/Home/End/Enter/Space/`*` and A–Z type-ahead) on a roving tabindex anchored to each `<li role="treeitem">`. Includes `AfTreeHarness` and `AfTreeNodeHarness` test helpers, 26 specs (axe-core a11y verified), Storybook stories and a `Tree` showcase view in the demo app. ([#23](https://github.com/Samyssmile/ng-construct/issues/23))
- **construct:** Bumped peer dependency `@neuravision/construct` to `^1.2.0` (ships `tree.css`).

## [0.5.1] - 2026-04-09

### Added

- **avatar:** Optional `colorSeed` input on `AfAvatarComponent` for deterministic per-user avatar colors. Pass a stable identifier (userUUID, email, …); the component hashes it locally and binds the resulting palette index to `data-seed-color`, so the same person always renders in the same color across the app. Empty/missing seed leaves the attribute off and the avatar keeps its default background — fully backwards compatible. Pairs with `Samyssmile/construct#85`. ([#22](https://github.com/Samyssmile/ng-construct/issues/22))
- **avatar:** Exported `AVATAR_SEED_PALETTE_SIZE` constant so consumers can introspect the palette size in sync with the underlying Construct DS.
- **demo:** New "Team" tab in Settings showcasing seeded avatars across the mock team members.

## [0.5.0] - 2026-04-03

### Added

- **input:** SOTA-Audit — 65 Unit Tests, Test Harness, 6 Storybook Stories, i18n InjectionToken, axe-core a11y
- **button:** SOTA-Audit — Tests, Harness, Stories, a11y-Warnung
- **badge:** SOTA-Audit — Tests, Harness, Stories, Host-Bindings, a11y
- **alert:** SOTA-Audit — Harness, axe-core, Stories, i18n, a11y
- **accordion:** SOTA-Audit — Harness, axe-core, Stories, a11y-Announcer, i18n
- **chip:** New chip component

## [0.4.1] - 2026-04-02

### Fixed

- **table:** Remove unused component imports in test hosts to resolve NG8113 compiler warnings

## [0.4.0] - 2026-04-02

### Added

- **nav-tabs:** New `af-nav-tabs` component for router-based tab navigation with `routerLink` + `routerLinkActive` ([#19](https://github.com/Samyssmile/ng-construct/issues/19))
- **breadcrumbs:** `routerLink` input for SPA navigation without page reload

### Fixed

- **breadcrumbs:** Add `aria-current="page"` on current item and `aria-hidden="true"` on separators
- **breadcrumbs:** Incorrect `ct-breadcrumbs__current` CSS class on non-link fallback items
- **nav-tabs:** Use correct ARIA navigation pattern (`<nav>` + links + `aria-current`) instead of tabs pattern (`role="tablist/tab"`)

## [0.3.6] - 2026-03-31

### Fixed

- **navbar:** Fix navbar layout and content projection

## [0.3.5] - 2026-03-30

### Added

- **app-shell:** Add App Shell V1 and V2 wrapper components

## [0.3.2] - 2026-03-28

### Added

- **dropdown, navbar:** Add alignment/side inputs for dropdown and fix navbar content projection

### Fixed

- **dropdown:** Add size input, fix `aria-labelledby` and document click handling

## [0.3.1] - 2026-03-27

### Changed

- Migrate to Lucide icons and update `@neuravision/construct` to ^1.1.2

## [0.3.0] - 2026-03-26

### Added

- **nav-item:** Extend `af-nav-item` with `routerLink`, content projection, and active CSS
- **table:** Add `af-table` Angular wrapper components
- **list:** Add `af-list` and `af-list-item` Angular wrapper components
- **field:** Add `af-field` Angular wrapper component
- **divider:** Add `af-divider` Angular wrapper component
- **empty-state:** Add `af-empty-state` Angular wrapper component
- **avatar:** Add `af-avatar` Angular wrapper component
- **navbar:** Add `af-navbar` and `af-nav-item` Angular wrapper components
- **popover:** Add `af-popover` component with trigger directive and auto-flip positioning
- **select-menu:** Add `af-select-menu` component with single/multi-select and full keyboard navigation
- **accordion:** Add `af-accordion` and `af-accordion-item` Angular wrapper components
- **drawer:** Add `af-drawer` Angular wrapper component
- **combobox:** Add `af-combobox` component with full a11y support
- **file-upload:** Add `af-file-upload` Angular wrapper component

## [0.1.0] - 2026-03-20

### Added

- Initial release with core components (button, input, modal, data-table, tabs, pagination, toast, breadcrumbs)
