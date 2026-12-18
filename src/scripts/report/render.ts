// Construye el informe completo dentro del panel de salida.

import type { Segment } from '../analysis/types';
import { mergeSegments } from '../analysis/segments';
import { tally, totalChars } from '../analysis/stats';
import { alignLabel, decorationLabel, styleLabel, weightLabel } from '../analysis/format';
import { cssRule } from '../export/css';
import { copyWithFeedback } from '../utils/clipboard';
import { el, swatch } from './dom';
import { buildProp, buildSpecRow, buildStat } from './builders';

export function renderReport(container: HTMLElement, rawSegments: Segment[]): Segment[] {
  container.innerHTML = '';

  if (rawSegments.length === 0) {
    container.appendChild(
      el(
        'p',
        'report-empty',
        'Todavía no hay muestra. El informe aparecerá aquí en cuanto pegues o escribas texto con formato.'
      )
    );
    return [];
  }

  const merged = mergeSegments(rawSegments);
  const total = totalChars(rawSegments);

  const fonts = tally(rawSegments, (s) => s.fontFamily);
  const sizes = tally(rawSegments, (s) => s.fontSize);
  const weights = tally(rawSegments, (s) => s.fontWeight);
  const styles = tally(rawSegments, (s) => s.fontStyle);
  const decorations = tally(rawSegments, (s) => s.textDecoration);
  const aligns = tally(rawSegments, (s) => s.textAlign);
  const colors = tally(rawSegments, (s) => s.color);
  const backgrounds = tally(rawSegments, (s) => s.backgroundColor);

  // Cifras clave
  const stats = el('div', 'report-stats');
  stats.appendChild(buildStat(merged.length, merged.length === 1 ? 'Fragmento' : 'Fragmentos'));
  stats.appendChild(buildStat(fonts.length, fonts.length === 1 ? 'Fuente' : 'Fuentes'));
  const colorCount = colors.filter((c) => c.value).length;
  stats.appendChild(buildStat(colorCount, colorCount === 1 ? 'Color' : 'Colores'));
  container.appendChild(stats);

  // Estilos
  const specTitle = el('h3', 'section-title', 'Estilos');
  if (sizes.length + fonts.length > 2) specTitle.appendChild(el('small', undefined, '% de caracteres'));
  container.appendChild(specTitle);

  const spec = el('dl', 'spec');
  spec.appendChild(
    buildSpecRow('Fuente', fonts, total, (v) => v, (tag, v) => {
      tag.classList.add('tag--font');
      tag.style.fontFamily = `"${v}", var(--font-body)`;
    })
  );
  spec.appendChild(buildSpecRow('Tamaño', sizes, total, (v) => v));
  spec.appendChild(
    buildSpecRow('Peso', weights, total, weightLabel, (tag, v) => (tag.style.fontWeight = v))
  );
  spec.appendChild(
    buildSpecRow('Estilo', styles, total, styleLabel, (tag, v) => (tag.style.fontStyle = v))
  );
  spec.appendChild(
    buildSpecRow('Decoración', decorations, total, decorationLabel, (tag, v) => {
      if (v && v !== 'none') tag.style.textDecorationLine = v;
    })
  );
  spec.appendChild(buildSpecRow('Alineación', aligns, total, alignLabel));
  spec.appendChild(
    buildSpecRow('Color', colors, total, (v) => v ?? 'transparente', (tag, v) =>
      tag.prepend(swatch(v))
    )
  );
  spec.appendChild(
    buildSpecRow('Fondo', backgrounds, total, (v) => v ?? 'transparente', (tag, v) =>
      tag.prepend(swatch(v))
    )
  );
  container.appendChild(spec);

  // Fragmentos
  const fragTitle = el('h3', 'section-title', 'Fragmentos');
  fragTitle.appendChild(el('small', undefined, 'en orden de aparición'));
  container.appendChild(fragTitle);

  merged.forEach((seg, i) => {
    const frag = el('article', 'frag');
    frag.style.animationDelay = `${Math.min(i, 10) * 30}ms`;

    const head = el('div', 'frag-head');
    head.appendChild(el('span', 'frag-index', `#${String(i + 1).padStart(2, '0')}`));
    const n = seg.text.length;
    const meta = el('span', 'frag-meta');
    meta.appendChild(el('span', undefined, `${n} carácter${n === 1 ? '' : 'es'}`));
    const copyBtn = el('button', 'btn-copy btn-copy--small', 'CSS') as HTMLButtonElement;
    copyBtn.type = 'button';
    copyBtn.title = 'Copiar el CSS de este fragmento';
    copyBtn.setAttribute('aria-label', `Copiar el CSS del fragmento ${i + 1}`);
    copyBtn.addEventListener('click', () =>
      copyWithFeedback(copyBtn, cssRule(`.fragmento-${String(i + 1).padStart(2, '0')}`, seg))
    );
    meta.appendChild(copyBtn);
    head.appendChild(meta);
    frag.appendChild(head);

    const preview = el('div', 'frag-preview');
    preview.style.fontFamily = `"${seg.fontFamily}", var(--font-body)`;
    preview.style.fontSize = seg.fontSize;
    preview.style.fontWeight = seg.fontWeight;
    preview.style.fontStyle = seg.fontStyle;
    preview.style.textDecorationLine = seg.textDecoration;
    if (seg.color) preview.style.color = seg.color;
    if (seg.backgroundColor) preview.style.backgroundColor = seg.backgroundColor;
    preview.style.textAlign = seg.textAlign;
    preview.textContent = seg.text.length > 160 ? seg.text.slice(0, 160) + '…' : seg.text;
    preview.title = seg.text;
    frag.appendChild(preview);

    const props = el('dl', 'frag-props');
    props.appendChild(buildProp('Fuente', seg.fontFamily));
    props.appendChild(buildProp('Tamaño', seg.fontSize));
    props.appendChild(buildProp('Peso', weightLabel(seg.fontWeight)));
    props.appendChild(buildProp('Estilo', styleLabel(seg.fontStyle)));
    props.appendChild(buildProp('Decoración', decorationLabel(seg.textDecoration)));
    props.appendChild(buildProp('Alineación', alignLabel(seg.textAlign)));
    props.appendChild(buildProp('Color', seg.color ?? '—', seg.color));
    props.appendChild(
      buildProp('Fondo', seg.backgroundColor ?? 'transparente', seg.backgroundColor)
    );
    frag.appendChild(props);

    container.appendChild(frag);
  });

  return merged;
}
