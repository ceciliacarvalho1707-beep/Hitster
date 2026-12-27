import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import legacy from '@vitejs/plugin-legacy';

// base './' permite hospedar o build em qualquer subpasta (GitHub Pages, Netlify etc.)
export default defineConfig({
  base: './',
  plugins: [
    react(),
    // Navegadores antigos de Smart TV (Samsung/LG) não rodam o código moderno: gera uma versão
    // extra com polyfills que o navegador carrega sozinho quando não entende o código novo.
    legacy({ targets: ['chrome >= 47', 'safari >= 10', 'samsung >= 4'], modernPolyfills: true }),
  ],
  // Compatível com navegadores de Smart TV (Chromium 64+), iPhone com iOS 13+ e navegadores atuais.
  build: { target: ['chrome64', 'safari13', 'firefox67', 'edge79'], cssTarget: ['chrome64', 'safari13'] },
  server: { host: true, port: 5173 },
  test: { environment: 'node', include: ['src/**/*.test.ts'] },
} as never);
