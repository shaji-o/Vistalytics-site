import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://vistalytics.ai',
  build: { format: 'file', inlineStylesheets: 'always' },
});
