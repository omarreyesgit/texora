import { defineConfig } from 'astro/config';

export default defineConfig({
  // URL pública de producción. Se usa para que canonical, og:url y og:image sean
  // absolutas: sin ella, las redes sociales no pueden descargar la miniatura.
  site: 'https://texora-jade.vercel.app',
});
