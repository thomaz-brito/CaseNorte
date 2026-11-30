import { defineConfig } from 'vite';

// Relative base: works at /CaseNorte/ and /casenorte/ alike on GitHub Pages.
export default defineConfig({
  base: './',
  build: {
    target: 'es2022',
    assetsDir: 'bundle',
    rollupOptions: { input: { main: 'index.html', process: 'process.html', sources: 'sources.html' } },
  },
  worker: { format: 'es' },
});
