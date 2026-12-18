// Recorre la muestra y extrae los fragmentos de texto con su estilo calculado.

import type { Segment } from './types';
import { cleanFontFamily, rgbaToHex } from './format';

export function collectSegments(root: HTMLElement): Segment[] {
  const segments: Segment[] = [];

  function walk(node: Node) {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent ?? '';
      if (text.trim().length === 0) return;
      const parent = node.parentElement;
      if (!parent) return;
      const cs = window.getComputedStyle(parent);
      segments.push({
        text,
        fontFamily: cleanFontFamily(cs.fontFamily),
        fontStack: cs.fontFamily,
        fontSize: cs.fontSize,
        fontWeight: cs.fontWeight,
        fontStyle: cs.fontStyle,
        textDecoration: cs.textDecorationLine,
        color: rgbaToHex(cs.color),
        backgroundColor: rgbaToHex(cs.backgroundColor),
        textAlign: cs.textAlign,
      });
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      node.childNodes.forEach(walk);
    }
  }

  root.childNodes.forEach(walk);
  return segments;
}

function signature(s: Segment): string {
  return [
    s.fontFamily,
    s.fontSize,
    s.fontWeight,
    s.fontStyle,
    s.textDecoration,
    s.color,
    s.backgroundColor,
    s.textAlign,
  ].join('|');
}

export function mergeSegments(segments: Segment[]): Segment[] {
  const merged: Segment[] = [];
  for (const seg of segments) {
    const last = merged[merged.length - 1];
    if (last && signature(last) === signature(seg)) {
      last.text += seg.text;
    } else {
      merged.push({ ...seg });
    }
  }
  return merged;
}
