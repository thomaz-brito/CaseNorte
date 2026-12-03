import { defineConfig } from 'vite';
import { resolve } from 'path';
export default defineConfig({
  base: './',
  build: { target: 'es2022', assetsDir: 'bundle', rollupOptions: { input: { main: resolve(__dirname, 'index.html'), motor: resolve(__dirname, 'motor.html') } } },
});
