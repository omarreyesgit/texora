// Recuentos de valores de estilo, ponderados por número de caracteres.

import type { Segment } from './types';

export interface Tally<T> {
  value: T;
  chars: number;
}

/** Agrupa valores únicos (en orden de aparición) con los caracteres que ocupa cada uno. */
export function tally<T>(segments: Segment[], pick: (s: Segment) => T): Tally<T>[] {
  const map = new Map<T, number>();
  for (const s of segments) {
    const key = pick(s);
    map.set(key, (map.get(key) ?? 0) + s.text.length);
  }
  return [...map].map(([value, chars]) => ({ value, chars }));
}

export function totalChars(segments: Segment[]): number {
  return segments.reduce((n, s) => n + s.text.length, 0);
}

export function shareLabel(chars: number, total: number): string {
  const pct = (chars / total) * 100;
  return pct < 1 ? '<1%' : `${Math.round(pct)}%`;
}
