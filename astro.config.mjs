// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Déploiement GitHub Pages : le site vit dans un sous-dossier /portfolio-cxl/
  site: 'https://joe-jns.github.io',
  base: '/portfolio-cxl',
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      // Modules du ClientRouter (view transitions) : optimisés dès le démarrage,
      // sinon Vite les découvre à la 1re requête, ré-optimise en vol et casse
      // le chargement de la dev toolbar (504 Outdated Optimize Dep).
      include: [
        'astro/virtual-modules/transitions-router.js',
        'astro/virtual-modules/transitions-types.js',
        'astro/virtual-modules/transitions-events.js',
        'astro/virtual-modules/transitions-swap-functions.js',
      ],
    },
  },
});
