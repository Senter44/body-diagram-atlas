import { defineConfig } from 'astro/config';
import diagramValidation from './src/build/validate-diagrams.mjs';

// GitHub Pages serves this project site at https://senter44.github.io/body-diagram-atlas/.
// The Pages workflow sets ATLAS_DEPLOY=github-pages; local dev, preview and the
// ui-audit suites keep the site at the root ("/").
const githubPages = process.env.ATLAS_DEPLOY === 'github-pages';

export default defineConfig({
  site: 'https://senter44.github.io',
  base: githubPages ? '/body-diagram-atlas' : '/',
  trailingSlash: 'ignore',
  integrations: [diagramValidation()],
  build: {
    format: 'directory',
  },
});
