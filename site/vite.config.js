import { defineConfig } from 'vite';

// Relative base: works at /CaseNorte/ and /casenorte/ alike
export default defineConfig({
  base: './',
  build: {
    target: 'es2022',
    rollupOptions: { input: { main: 'index.html', process: 'process.html' } },
  },
  worker: { format: 'es' },
});
