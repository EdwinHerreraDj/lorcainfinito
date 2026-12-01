// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://lorcainfinito.es',
  // URLs limpias sin barra final (/coleccion/duende); el .htaccess de public/ sirve el .html correspondiente
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [
    sitemap({
      // Fuera del sitemap: la página de agradecimiento y la 404
      filter: (pagina) => !pagina.includes('/contacto/gracias') && !pagina.includes('/404'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
