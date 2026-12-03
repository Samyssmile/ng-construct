import {
  AF_DURATION_INPUT_I18N,
  AfDurationInputI18n,
} from '../components/duration-input/duration-input.i18n';
import { EnvironmentProviders, InjectionToken, makeEnvironmentProviders } from '@angular/core';
import { AF_ACCORDION_I18N, AfAccordionI18n } from '../components/accordion/accordion.i18n';
import { AF_ALERT_I18N, AfAlertI18n } from '../components/alert/alert.component';
import { AF_APP_SHELL_I18N, AfAppShellI18n } from '../components/app-shell/app-shell.i18n';
import {
  AF_AUTOCOMPLETE_I18N,
  AfAutocompleteI18n,
} from '../components/autocomplete/autocomplete.i18n';
import { AF_BANNER_I18N, AfBannerI18n } from '../components/banner/banner.i18n';
import { AF_BOTTOM_NAV_I18N, AfBottomNavI18n } from '../components/bottom-nav/bottom-nav.i18n';
import { AF_BREADCRUMBS_I18N, AfBreadcrumbsI18n } from '../components/breadcrumbs/breadcrumbs.i18n';
import { AF_CHART_I18N, AfChartI18n } from '../components/chart/chart.i18n';
import { AF_CHIP_I18N, AfChipI18n } from '../components/chip/chip.i18n';
import { AF_CHIP_INPUT_I18N, AfChipInputI18n } from '../components/chip-input/chip-input.i18n';
import { AF_COMBOBOX_I18N, AfComboboxI18n } from '../components/combobox/combobox.i18n';
import { AF_DATA_TABLE_I18N, AfDataTableI18n } from '../components/data-table/data-table.i18n';
import { AF_DATEPICKER_I18N, AfDatepickerI18n } from '../components/datepicker/datepicker.i18n';
import { AF_DRAWER_I18N, AfDrawerI18n } from '../components/drawer/drawer.i18n';
import { AF_FILE_UPLOAD_I18N, AfFileUploadI18n } from '../components/file-upload/file-upload.i18n';
import { AF_INPUT_I18N, AfInputI18n } from '../components/input/input.i18n';
import { AF_MODAL_I18N, AfModalI18n } from '../components/modal/modal.i18n';
import { AF_NAV_TABS_I18N, AfNavTabsI18n } from '../components/nav-tabs/nav-tabs.i18n';
import { AF_NAVBAR_I18N, AfNavbarI18n } from '../components/navbar/navbar.i18n';
import {
  AF_NUMBER_INPUT_I18N,
  AfNumberInputI18n,
} from '../components/number-input/number-input.i18n';
import { AF_PAGINATION_I18N, AfPaginationI18n } from '../components/pagination/pagination.i18n';
import { AF_SELECT_I18N, AfSelectI18n } from '../components/select/select.i18n';
import { AF_SELECT_MENU_I18N, AfSelectMenuI18n } from '../components/select-menu/select-menu.i18n';
import { AF_SKIP_LINK_I18N, AfSkipLinkI18n } from '../components/skip-link/skip-link.i18n';
import { AF_SPINNER_I18N, AfSpinnerI18n } from '../components/spinner/spinner.i18n';
import { AF_STEPPER_I18N, AfStepperI18n } from '../components/stepper/stepper.i18n';
import { AF_TOAST_I18N, AfToastI18n } from '../components/toast/toast.i18n';
import { AF_TOOLBAR_I18N, AfToolbarI18n } from '../components/toolbar/toolbar.i18n';
import { AF_TREE_I18N, AfTreeI18n } from '../components/tree/tree.i18n';

/** All translatable component texts of ng-construct, keyed by component. */
export interface AfConstructI18n {
  accordion: AfAccordionI18n;
  alert: AfAlertI18n;
  appShell: AfAppShellI18n;
  autocomplete: AfAutocompleteI18n;
  banner: AfBannerI18n;
  bottomNav: AfBottomNavI18n;
  breadcrumbs: AfBreadcrumbsI18n;
  chart: AfChartI18n;
  chip: AfChipI18n;
  chipInput: AfChipInputI18n;
  combobox: AfComboboxI18n;
  dataTable: AfDataTableI18n;
  datepicker: AfDatepickerI18n;
  drawer: AfDrawerI18n;
  fileUpload: AfFileUploadI18n;
  input: AfInputI18n;
  modal: AfModalI18n;
  navTabs: AfNavTabsI18n;
  navbar: AfNavbarI18n;
  numberInput: AfNumberInputI18n;
  durationInput: AfDurationInputI18n;
  pagination: AfPaginationI18n;
  select: AfSelectI18n;
  selectMenu: AfSelectMenuI18n;
  skipLink: AfSkipLinkI18n;
  spinner: AfSpinnerI18n;
  stepper: AfStepperI18n;
  toast: AfToastI18n;
  toolbar: AfToolbarI18n;
  tree: AfTreeI18n;
}

const TOKENS: { [K in keyof AfConstructI18n]: InjectionToken<AfConstructI18n[K]> } = {
  accordion: AF_ACCORDION_I18N,
  alert: AF_ALERT_I18N,
  appShell: AF_APP_SHELL_I18N,
  autocomplete: AF_AUTOCOMPLETE_I18N,
  banner: AF_BANNER_I18N,
  bottomNav: AF_BOTTOM_NAV_I18N,
  breadcrumbs: AF_BREADCRUMBS_I18N,
  chart: AF_CHART_I18N,
  chip: AF_CHIP_I18N,
  chipInput: AF_CHIP_INPUT_I18N,
  combobox: AF_COMBOBOX_I18N,
  dataTable: AF_DATA_TABLE_I18N,
  datepicker: AF_DATEPICKER_I18N,
  drawer: AF_DRAWER_I18N,
  fileUpload: AF_FILE_UPLOAD_I18N,
  input: AF_INPUT_I18N,
  modal: AF_MODAL_I18N,
  navTabs: AF_NAV_TABS_I18N,
  navbar: AF_NAVBAR_I18N,
  numberInput: AF_NUMBER_INPUT_I18N,
  durationInput: AF_DURATION_INPUT_I18N,
  pagination: AF_PAGINATION_I18N,
  select: AF_SELECT_I18N,
  selectMenu: AF_SELECT_MENU_I18N,
  skipLink: AF_SKIP_LINK_I18N,
  spinner: AF_SPINNER_I18N,
  stepper: AF_STEPPER_I18N,
  toast: AF_TOAST_I18N,
  toolbar: AF_TOOLBAR_I18N,
  tree: AF_TREE_I18N,
};

/**
 * Sets the texts of all ng-construct components in one call, e.g. with the German preset:
 *
 * @example
 * import { AF_I18N_DE } from '@neuravision/ng-construct/i18n/de';
 * providers: [provideConstructI18n(AF_I18N_DE)]
 *
 * Partial presets are allowed; missing components keep their English defaults.
 */
export function provideConstructI18n(preset: Partial<AfConstructI18n>): EnvironmentProviders {
  return makeEnvironmentProviders(
    (Object.keys(preset) as (keyof AfConstructI18n)[]).map((key) => ({
      provide: TOKENS[key],
      useValue: preset[key],
    })),
  );
}
