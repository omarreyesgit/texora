// Genera los recursos gráficos de SEO en /public:
//   favicon.svg, apple-touch-icon.png (180×180) y og-image.png (1200×630).
// Uso: npm run images

import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const OUT = fileURLToPath(new URL('../public/', import.meta.url));

const C = {
  paper: '#eeede4',
  paperLine: '#c7c2b0',
  ink: '#17191a',
  inkSoft: '#5a5c53',
  console: '#1d2320',
  consoleLine: '#333c37',
  consoleText: '#e9ece7',
  consoleSoft: '#9aa39c',
  stamp: '#b5472b',
  marker: '#e4c84a',
};

const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "'Segoe UI', Arial, sans-serif";
const MONO = "Consolas, 'Courier New', monospace";

/* ---------- Icono ---------- */
const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="${C.console}"/>
  <text x="31" y="47" text-anchor="middle" font-family="${SERIF}" font-size="44" font-weight="700" fill="${C.paper}">T</text>
  <circle cx="49" cy="45" r="5" fill="${C.marker}"/>
</svg>`;

/* ---------- Imagen Open Graph ---------- */
function grid(w, h, step) {
  let lines = '';
  for (let x = 0; x <= w; x += step) lines += `<line x1="${x}" y1="0" x2="${x}" y2="${h}"/>`;
  for (let y = 0; y <= h; y += step) lines += `<line x1="0" y1="${y}" x2="${w}" y2="${y}"/>`;
  return `<g stroke="${C.paperLine}" stroke-width="1" opacity="0.7">${lines}</g>`;
}

function tag(x, y, label, opts = {}) {
  const w = opts.w ?? label.length * 13 + 28;
  const swatch = opts.color
    ? `<rect x="${x + 12}" y="${y + 11}" width="16" height="16" rx="2" fill="${opts.color}" stroke="#ffffff40"/>`
    : '';
  const tx = opts.color ? x + 38 : x + 14;
  return `<rect x="${x}" y="${y}" width="${w}" height="38" rx="4" fill="#ffffff0a" stroke="${C.consoleLine}"/>
  ${swatch}
  <text x="${tx}" y="${y + 25}" font-family="${opts.font ?? MONO}" font-size="${opts.size ?? 19}" font-weight="${opts.weight ?? 400}" font-style="${opts.italic ? 'italic' : 'normal'}" fill="${C.consoleText}">${label}</text>`;
}

function row(y, term, tags) {
  return `<line x1="672" y1="${y}" x2="1110" y2="${y}" stroke="${C.consoleLine}"/>
  <text x="672" y="${y + 36}" font-family="${MONO}" font-size="15" letter-spacing="2" fill="${C.consoleSoft}">${term}</text>
  ${tags}`;
}

const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${C.paper}"/>
  ${grid(1200, 630, 42)}

  <!-- Marca -->
  <rect x="72" y="92" width="246" height="40" rx="20" fill="none" stroke="${C.stamp}" stroke-width="2" transform="rotate(-2 195 112)"/>
  <circle cx="98" cy="113" r="5" fill="${C.stamp}"/>
  <text x="114" y="119" font-family="${MONO}" font-size="16" letter-spacing="3" fill="${C.stamp}">ANÁLISIS EN VIVO</text>

  <text x="68" y="282" font-family="${SERIF}" font-size="138" font-weight="700" letter-spacing="-3" fill="${C.ink}">Texora</text>
  <text x="74" y="352" font-family="${SANS}" font-size="34" fill="${C.ink}">Descubre los estilos de</text>
  <text x="74" y="396" font-family="${SANS}" font-size="34" fill="${C.ink}">cualquier texto y cópialos</text>
  <text x="74" y="440" font-family="${SANS}" font-size="34" fill="${C.ink}">como CSS.</text>
  <text x="74" y="540" font-family="${MONO}" font-size="20" letter-spacing="1" fill="${C.inkSoft}">Fuente · Tamaño · Peso · Color · Alineación</text>

  <!-- Panel del informe -->
  <g>
    <rect x="640" y="70" width="500" height="490" rx="8" fill="${C.console}" stroke="${C.consoleLine}"/>
    <text x="672" y="113" font-family="${MONO}" font-size="15" letter-spacing="3" fill="${C.consoleSoft}">INFORME</text>
    <rect x="958" y="92" width="152" height="32" rx="4" fill="none" stroke="${C.marker}"/>
    <text x="1034" y="114" text-anchor="middle" font-family="${MONO}" font-size="14" letter-spacing="2" fill="${C.marker}">COPIAR CSS</text>
    <line x1="640" y1="140" x2="1140" y2="140" stroke="${C.consoleLine}"/>

    <text x="672" y="184" font-family="${MONO}" font-size="15" letter-spacing="3" fill="${C.marker}">ESTILOS</text>
    ${row(202, 'FUENTE', tag(820, 210, 'Georgia', { font: SERIF, size: 21 }) + tag(951, 210, 'Inter', { font: SANS, size: 21 }))}
    ${row(270, 'TAMAÑO', tag(820, 278, '24px') + tag(912, 278, '16px'))}
    ${row(338, 'PESO', tag(820, 346, 'Negrita 700', { weight: 700, w: 172 }) + tag(1002, 346, 'Normal', { w: 104 }))}
    ${row(406, 'COLOR', tag(820, 414, '#B5472B', { color: C.stamp, w: 150 }) + tag(980, 414, '#17191A', { color: C.ink, w: 130 }))}
    ${row(474, 'ESTILO', tag(820, 482, 'Cursiva', { italic: true }))}
  </g>
</svg>`;

await mkdir(OUT, { recursive: true });
await writeFile(OUT + 'favicon.svg', iconSvg);
await sharp(Buffer.from(iconSvg), { density: 300 })
  .resize(180, 180)
  .png()
  .toFile(OUT + 'apple-touch-icon.png');
await sharp(Buffer.from(ogSvg))
  .png({ compressionLevel: 9 })
  .toFile(OUT + 'og-image.png');

console.log('Imágenes generadas en /public: favicon.svg, apple-touch-icon.png, og-image.png');
