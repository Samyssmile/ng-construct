/** Parse forgiving hour/minute notation into integer minutes. Empty is null, invalid undefined. */
export function afParseDuration(text: string): number | null | undefined {
  const value = text.trim().toLowerCase().replace(/\s+/g, '');
  if (!value) return null;
  let minutes: number;
  let match: RegExpMatchArray | null;
  if ((match = value.match(/^(\d{1,4}):(\d{2})$/))) {
    if (Number(match[2]) > 59) return undefined;
    minutes = Number(match[1]) * 60 + Number(match[2]);
  } else if ((match = value.match(/^(\d{1,4})h(?:(\d{1,2})m?)?$/))) {
    if (Number(match[2] ?? 0) > 59) return undefined;
    minutes = Number(match[1]) * 60 + Number(match[2] ?? 0);
  } else if ((match = value.match(/^(\d{1,6})m$/))) {
    minutes = Number(match[1]);
  } else if ((match = value.match(/^(\d{1,4})(?:[.,](\d{1,6}))?h?$/))) {
    const fraction = match[2] ?? '';
    const denominator = 10 ** fraction.length;
    minutes =
      Number(match[1]) * 60 + Math.floor((Number(fraction) * 60 + denominator / 2) / denominator);
  } else return undefined;
  return Number.isSafeInteger(minutes) ? minutes : undefined;
}

export function afFormatDuration(minutes: number): string {
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`;
}
