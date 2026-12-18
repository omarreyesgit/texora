// Convierte fragmentos analizados en reglas CSS listas para pegar.

import type { Segment } from '../analysis/types';

/** Declaraciones CSS de un fragmento; omite las que solo repiten el valor por defecto. */
export function cssDeclarations(s: Segment): string[] {
  const lines = [
    `font-family: ${s.fontStack};`,
    `font-size: ${s.fontSize};`,
    `font-weight: ${s.fontWeight};`,
  ];
  if (s.fontStyle !== 'normal') lines.push(`font-style: ${s.fontStyle};`);
  if (s.textDecoration && s.textDecoration !== 'none')
    lines.push(`text-decoration: ${s.textDecoration};`);
  if (s.color) lines.push(`color: ${s.color.toLowerCase()};`);
  if (s.backgroundColor) lines.push(`background-color: ${s.backgroundColor.toLowerCase()};`);
  if (s.textAlign && s.textAlign !== 'start') lines.push(`text-align: ${s.textAlign};`);
  return lines;
}

function excerpt(text: string): string {
  const clean = text.replace(/\s+/g, ' ').trim().replace(/\*\//g, '* /');
  return clean.length > 40 ? clean.slice(0, 40) + '…' : clean;
}

export function cssRule(selector: string, s: Segment): string {
  const body = cssDeclarations(s)
    .map((l) => `  ${l}`)
    .join('\n');
  return `/* «${excerpt(s.text)}» */\n${selector} {\n${body}\n}`;
}

/** Una regla por cada combinación de estilos distinta (los fragmentos repetidos se agrupan). */
export function cssForAll(segments: Segment[]): string {
  const seen = new Map<string, Segment>();
  for (const s of segments) {
    const key = cssDeclarations(s).join('');
    if (!seen.has(key)) seen.set(key, s);
  }
  return [...seen.values()]
    .map((s, i) => cssRule(`.estilo-${i + 1}`, s))
    .join('\n\n');
}
