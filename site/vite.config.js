import { defineConfig } from 'vite';

// Served from https://thomaz-brito.github.io/casenorte/
export default defineConfig({
  base: '/casenorte/',
  build: {
    target: 'es2022',
    rollupOptions: { input: { main: 'index.html', process: 'process.html' } },
  },
  worker: { format: 'es' },
});
