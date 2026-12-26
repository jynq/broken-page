import react from '@vitejs/plugin-react';
import type { Plugin } from 'vite';
import { defineConfig } from 'vitest/config';
import polish from './src/locales/pl.json' with { type: 'json' };

const translatePageMetadata = (): Plugin => ({
  name: 'translate-page-metadata',
  transformIndexHtml: {
    order: 'pre',
    handler: (html) =>
      html.replaceAll('%APP_TITLE%', polish.app.title).replaceAll('%APP_DESCRIPTION%', polish.app.description),
  },
});

export default defineConfig({
  base: './',
  plugins: [react(), translatePageMetadata()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/testing/setup.ts',
  },
});
