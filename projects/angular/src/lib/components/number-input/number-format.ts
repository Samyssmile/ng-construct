/**
 * Locale-aware parsing and formatting helpers for numeric inputs.
 *
 * Separators are derived from `Intl.NumberFormat#formatToParts`, so the helpers work for any
 * locale without hard-coded tables (e.g. `de-DE` → decimal `,` group `.`).
 */
export interface AfNumberSeparators {
  decimal: string;
  group: string;
}

/** Returns the decimal and grouping separators of a locale. */
export function afNumberSeparators(locale: string): AfNumberSeparators {
  const parts = new Intl.NumberFormat(locale).formatToParts(12345.6);
  return {
    decimal: parts.find((p) => p.type === 'decimal')?.value ?? '.',
    group: parts.find((p) => p.type === 'group')?.value ?? ',',
  };
}

/**
 * Normalizes user input to a canonical decimal string (`-1234.5`) or returns `null` when empty.
 * Both `,` and `.` are accepted as decimal separator when unambiguous; a single separator
 * followed by exactly three digits is treated as a grouping separator (e.g. `1.234` in de-DE).
 *
 * @returns canonical string, `null` for empty input, or `undefined` when the text is not a number
 */
export function afNormalizeNumber(text: string, locale: string): string | null | undefined {
  const { decimal, group } = afNumberSeparators(locale);
  let value = text.trim().replace(/\s| | /g, '');
  if (value === '') return null;
  value = value.replace(/^\+/, '').replace(/^−/, '-');

  const other = decimal === ',' ? '.' : ',';
  if (value.includes(decimal)) {
    value = value.split(group).join('').replace(decimal, '.');
  } else if (value.includes(other)) {
    const pieces = value.split(other);
    const isGrouping =
      pieces.length > 2 || (pieces.length === 2 && pieces[1].length === 3 && other === group);
    value = isGrouping ? pieces.join('') : pieces.join('.');
  }
  return /^-?\d+(\.\d+)?$/.test(value) || /^-?\.\d+$/.test(value)
    ? value.replace(/^(-?)\./, '$10.')
    : undefined;
}

/** Formats a number for display (with grouping) or editing (without grouping). */
export function afFormatNumber(
  value: number,
  locale: string,
  minFractionDigits: number,
  maxFractionDigits: number,
  grouping: boolean,
): string {
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: minFractionDigits,
    maximumFractionDigits: Math.max(minFractionDigits, maxFractionDigits),
    useGrouping: grouping,
  }).format(value);
}

/** Counts the fraction digits of a canonical decimal string. */
export function afFractionDigits(canonical: string): number {
  const index = canonical.indexOf('.');
  return index === -1 ? 0 : canonical.length - index - 1;
}

/**
 * Converts a canonical decimal string to integer minor units (e.g. cents) without floating-point
 * error. Returns `undefined` when the value has more fraction digits than the currency allows.
 */
export function afToMinorUnits(canonical: string, fractionDigits: number): number | undefined {
  const negative = canonical.startsWith('-');
  const [intPart, fracPart = ''] = canonical.replace('-', '').split('.');
  if (fracPart.length > fractionDigits) return undefined;
  const minor = Number(intPart + fracPart.padEnd(fractionDigits, '0'));
  return negative ? -minor : minor;
}

/** Converts integer minor units back to a major-unit number for display. */
export function afFromMinorUnits(minor: number, fractionDigits: number): number {
  return minor / 10 ** fractionDigits;
}

/** Returns the currency symbol for a locale (e.g. `€`). */
export function afCurrencySymbol(currency: string, locale: string): string {
  return (
    new Intl.NumberFormat(locale, { style: 'currency', currency })
      .formatToParts(0)
      .find((p) => p.type === 'currency')?.value ?? currency
  );
}

/** Returns the standard number of fraction digits of a currency (EUR → 2, JPY → 0). */
export function afCurrencyFractionDigits(currency: string, locale: string): number {
  return (
    new Intl.NumberFormat(locale, { style: 'currency', currency }).resolvedOptions()
      .maximumFractionDigits ?? 2
  );
}
