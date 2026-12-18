// Utilidades mínimas para crear nodos del DOM.

export function el(tag: string, className?: string, text?: string): HTMLElement {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function swatch(color: string | null): HTMLElement {
  const chip = el('span', color ? 'swatch-chip' : 'swatch-chip swatch-chip--none');
  if (color) chip.style.background = color;
  return chip;
}

