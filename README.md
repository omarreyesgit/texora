# Texora

Analizador de estilos de texto hecho con Astro. Pegas texto con formato (desde Word,
Google Docs, un correo o una web) y Texora detecta en vivo todos los estilos que
contiene: fuente, tamaño, peso, cursiva, subrayado/tachado, color de texto, color de
fondo y alineación. Los muestra en resumen y fragmento a fragmento, y permite copiarlos
como reglas CSS.

## Cómo funciona

Se usa un `<div contenteditable>` en lugar de un `<textarea>` porque un textarea solo
guarda texto plano y perdería todo el formato al pegar. Al pegar, el navegador inserta
el HTML original (con sus etiquetas, clases o estilos en línea) dentro del editor. El
script recorre cada nodo de texto resultante y le aplica `window.getComputedStyle()`,
que devuelve el estilo real ya resuelto por el navegador —así detecta el formato venga
de donde venga (una etiqueta `<b>`, una clase CSS, un `style` en línea, etc.)—.

## Cómo ejecutarla

Necesitas Node.js 18+ y [pnpm](https://pnpm.io/installation).

```bash
pnpm install
pnpm dev
```

Abre la URL que muestre la terminal (por defecto http://localhost:4321).

Para generar la versión de producción:

```bash
pnpm build
pnpm preview
```

Para regenerar los iconos de `public/` (la imagen Open Graph `og-image.png` es una captura de la app a 1200×630):

```bash
pnpm images
```

El dominio de producción está en la opción `site` de `astro.config.mjs`. Si cambia,
actualízalo ahí para que la URL canónica y las etiquetas Open Graph sean correctas.

## Estructura

```
src/
├── pages/index.astro         # compone la página
├── layouts/BaseLayout.astro  # <head>, fuentes y estilos globales
├── components/               # cabecera, paneles, pie y metadatos SEO
├── config/site.ts            # nombre, título y descripciones de la app
├── styles/                   # CSS global (variables, rejilla, botones, informe)
└── scripts/
    ├── main.ts               # punto de entrada: conecta eventos
    ├── analysis/             # extrae y resume los estilos del texto
    ├── report/               # pinta el informe
    ├── export/css.ts         # genera las reglas CSS
    └── utils/clipboard.ts    # copiar al portapapeles
public/                       # favicon, imagen OG y robots.txt
tools/generate-images.mjs     # genera los iconos de public/
```
