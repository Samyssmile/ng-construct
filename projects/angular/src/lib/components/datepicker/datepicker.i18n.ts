import { InjectionToken } from '@angular/core';

/** Translatable strings of the datepicker component. */
export interface AfDatepickerI18n {
  /** Default placeholder and accessible name. */
  selectDate: string;
  /** Clear button label. */
  clearDate: string;
  /** Dialog name (single date). */
  chooseDate: string;
  /** Dialog name (range). */
  chooseDateRange: string;
  /** Today button. */
  today: string;
  /** Month grid name. */
  selectMonth: string;
  /** Year grid name. */
  selectYear: string;
  /** Title button in day view. */
  switchToMonthView: string;
  /** Title button in month view. */
  switchToYearView: string;
  /** Previous button in day view. */
  previousMonth: string;
  /** Next button in day view. */
  nextMonth: string;
  /** Previous button in month view. */
  previousYear: string;
  /** Next button in month view. */
  nextYear: string;
  /** Previous button in year view. */
  previousYears: string;
  /** Next button in year view. */
  nextYears: string;
}

/**
 * Injection token to translate datepicker texts; English defaults.
 * Use `provideConstructI18n()` to set all components at once.
 */
export const AF_DATEPICKER_I18N = new InjectionToken<AfDatepickerI18n>('AfDatepickerI18n', {
  factory: () => ({
    selectDate: 'Select date',
    clearDate: 'Clear date',
    chooseDate: 'Choose date',
    chooseDateRange: 'Choose date range',
    today: 'Today',
    selectMonth: 'Select month',
    selectYear: 'Select year',
    switchToMonthView: 'Switch to month view',
    switchToYearView: 'Switch to year view',
    previousMonth: 'Previous month',
    nextMonth: 'Next month',
    previousYear: 'Previous year',
    nextYear: 'Next year',
    previousYears: 'Previous 12 years',
    nextYears: 'Next 12 years',
  }),
});
