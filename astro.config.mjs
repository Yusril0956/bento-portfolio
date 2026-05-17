// @ts-check
import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';

import tailwindcss from '@tailwindcss/vite';

import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
  vite: {
    cacheDir: 'C:/Users/mifta/AppData/Local/Temp/my-portfolio-vite',
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        'astro/entrypoints/prerender': fileURLToPath(
          new URL('./node_modules/astro/dist/entrypoints/prerender.js', import.meta.url)
        ),
        'astro/runtime/client/dev-toolbar/entrypoint.js': fileURLToPath(
          new URL(
            './node_modules/astro/dist/runtime/client/dev-toolbar/entrypoint.js',
            import.meta.url
          )
        )
      }
    }
  },

  integrations: [icon()]
});