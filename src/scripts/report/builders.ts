// Piezas del informe: cifras, filas de estilos y propiedades de cada fragmento.

import type { Tally } from '../analysis/stats';
import { shareLabel } from '../analysis/stats';
import { el, swatch } from './dom';

type Decorate = (tag: HTMLElement, value: any) => void;

export function buildSpecRow<T>(
  term: string,
  items: Tally<T>[],
  total: number,
  label: (v: T) => string,
  decorate?: Decorate
): HTMLElement {
  const row = el('div', 'spec-row');
  row.appendChild(el('dt', 'spec-term', term));
  const dd = el('dd', 'spec-values');
  const showShare = items.length > 1;
  items.forEach(({ value, chars }) => {
    const tag = el('span', 'tag');
    decorate?.(tag, value);
    tag.appendChild(document.createTextNode(label(value)));
    if (showShare) tag.appendChild(el('em', 'tag-share', shareLabel(chars, total)));
    dd.appendChild(tag);
  });
  row.appendChild(dd);
  return row;
}

export function buildStat(value: number, label: string): HTMLElement {
  const stat = el('div', 'stat');
  stat.appendChild(el('span', 'stat-value', String(value)));
  stat.appendChild(el('span', 'stat-label', label));
  return stat;
}

export function buildProp(term: string, value: string, color?: string | null): HTMLElement {
  const prop = el('div', 'prop');
  prop.appendChild(el('dt', undefined, term));
  const dd = el('dd');
  if (color !== undefined) dd.appendChild(swatch(color));
  dd.appendChild(document.createTextNode(value));
  prop.appendChild(dd);
  return prop;
}
