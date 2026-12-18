// Conversión de valores CSS calculados a formatos legibles (hex, etiquetas en español).

export function rgbaToHex(value: string): string | null {
  if (!value) return null;
  const match = value.match(/rgba?\(([^)]+)\)/);
  if (!match) return value;
  const parts = match[1].split(',').map((n) => parseFloat(n.trim()));
  const [r, g, b, a = 1] = parts;
  if (a === 0) return null; // totalmente transparente
  const toHex = (n: number) => Math.round(n).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

export function cleanFontFamily(value: string): string {
  return value
    .split(',')[0]
    .trim()
    .replace(/^["']|["']$/g, '');
}

export function weightLabel(weight: string): string {
  const n = parseInt(weight, 10);
  if (Number.isNaN(n)) return weight;
  if (n >= 700) return `Negrita (${n})`;
  if (n >= 500) return `Semi-negrita (${n})`;
  return `Normal (${n})`;
}

export function decorationLabel(value: string): string {
  if (!value || value === 'none') return 'Sin decoración';
  const labels: Record<string, string> = {
    underline: 'Subrayado',
    'line-through': 'Tachado',
    overline: 'Sobrelínea',
  };
  return value
    .split(' ')
    .map((part) => labels[part] || part)
    .join(' + ');
}

export function styleLabel(value: string): string {
  return value === 'italic' ? 'Cursiva' : value === 'oblique' ? 'Oblicua' : 'Normal';
}

export function alignLabel(value: string): string {
  const labels: Record<string, string> = {
    left: 'Izquierda',
    right: 'Derecha',
    center: 'Centro',
    justify: 'Justificado',
    start: 'Inicio',
    end: 'Fin',
  };
  return labels[value] || value;
}
