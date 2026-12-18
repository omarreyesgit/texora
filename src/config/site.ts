// Datos de la app usados en metadatos SEO, Open Graph y datos estructurados.
// Cambia aquí el nombre o las descripciones y se actualizan en toda la web.

export const SITE = {
  name: 'Texora',
  /** Título de la pestaña y de los resultados de búsqueda (~50-60 caracteres). */
  title: 'Texora — Analizador de estilos de texto y generador de CSS',
  /** Descripción para Google (~150-160 caracteres). */
  description:
    'Pega texto de Word, Google Docs o una web y descubre al instante su fuente, tamaño, peso, color y alineación. Copia los estilos como CSS. Gratis y sin registro.',
  /** Versión corta para redes sociales (Open Graph / Twitter). */
  socialDescription:
    'Pega cualquier texto con formato y descubre su tipografía, tamaños, pesos y colores. Cópialos como CSS en un clic.',
  locale: 'es_ES',
  lang: 'es',
  themeColor: '#1d2320',
  ogImage: {
    // Cambia ?v= al sustituir la imagen para que las redes no muestren la versión en caché.
    path: '/og-image.png?v=2',
    width: 1200,
    height: 630,
    alt: 'Captura de Texora: panel para pegar texto con formato y panel de informe con sus estilos',
  },
  keywords: [
    'analizador de estilos de texto',
    'detectar fuente de un texto',
    'texto a CSS',
    'inspector tipográfico',
    'copiar estilos CSS',
    'tipografía',
  ],
} as const;
