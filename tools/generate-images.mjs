// Genera los iconos de la app en /public: favicon.svg y apple-touch-icon.png (180×180).
// La imagen Open Graph (public/og-image.png) es una captura de la app a 1200×630
// y no se genera aquí, para no sobrescribirla.
// Uso: pnpm images

import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const OUT = fileURLToPath(new URL('../public/', import.meta.url));

const C = {
  paper: '#eeede4',
  console: '#1d2320',
  marker: '#e4c84a',
};

const SERIF = "Georgia, 'Times New Roman', serif";

const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="${C.console}"/>
  <text x="31" y="47" text-anchor="middle" font-family="${SERIF}" font-size="44" font-weight="700" fill="${C.paper}">T</text>
  <circle cx="49" cy="45" r="5" fill="${C.marker}"/>
</svg>`;

await mkdir(OUT, { recursive: true });
await writeFile(OUT + 'favicon.svg', iconSvg);
await sharp(Buffer.from(iconSvg), { density: 300 })
  .resize(180, 180)
  .png()
  .toFile(OUT + 'apple-touch-icon.png');

console.log('Iconos generados en /public: favicon.svg, apple-touch-icon.png');
