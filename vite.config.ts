import { defineConfig } from 'vite';

// The site's shared look, served by morezagolchin.github.io (see index.html).
const MAIN_SITE = 'https://morezagolchin.github.io';

export default defineConfig({
  // Relative base so the build works from any sub-path (e.g. GitHub Pages /chessooly/).
  base: './',
  server: {
    // In development, fetch the shared theme from the live main site.
    proxy: {
      '/theme.css': { target: MAIN_SITE, changeOrigin: true },
      '/ui-tabs.js': { target: MAIN_SITE, changeOrigin: true },
      '/site-footer.js': { target: MAIN_SITE, changeOrigin: true },
    },
  },
});
