import { InjectionToken } from '@angular/core';

export interface AfDurationInputI18n {
  parse: string;
  range: string;
  interpretation: string;
}
export const AF_DURATION_INPUT_I18N = new InjectionToken<AfDurationInputI18n>(
  'AF_DURATION_INPUT_I18N',
  {
    providedIn: 'root',
    factory: () => ({
      parse: 'Enter a duration, for example 1:30 or 90m.',
      range: 'Enter between {min} and {max} minutes.',
      interpretation: '= {hours} hr {minutes} min',
    }),
  },
);
