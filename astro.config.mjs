import { defineConfig } from 'astro/config';
import diagramValidation from './src/build/validate-diagrams.mjs';

export default defineConfig({
  site: 'https://example.com',
  trailingSlash: 'ignore',
  integrations: [diagramValidation()],
  build: {
    format: 'directory',
  },
});
