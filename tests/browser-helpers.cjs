const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const path = require('node:path');
const os = require('node:os');

const repo = path.resolve(__dirname, '..');
const contentDir = path.join(repo, 'src', 'content', 'systems');
const systemIds = fs.readdirSync(contentDir)
  .filter(file => file.endsWith('.json'))
  .map(file => file.slice(0, -5));
const base = (process.env.BASE_URL || 'http://127.0.0.1:4322').replace(/\/$/, '');
const out = process.env.BODY_MAP_ARTIFACT_DIR || path.join(os.tmpdir(), 'body-map-checks');
fs.mkdirSync(out, { recursive: true });

const launchOptions = {
  headless: true,
  ...(process.env.CHROMIUM_EXECUTABLE ? { executablePath: process.env.CHROMIUM_EXECUTABLE } : {}),
};

function route(id = '') {
  return `${base}/${id ? `${id}/` : ''}`;
}

function readContent(id) {
  return JSON.parse(fs.readFileSync(path.join(contentDir, `${id}.json`), 'utf8'));
}

function trackErrors(page, errors) {
  page.on('pageerror', error => errors.push(error.message));
}

function svgPrimitives(svg) {
  return [...svg.querySelectorAll('path,rect,circle,ellipse,line')].map(element => (
    Object.fromEntries([...element.attributes]
      .filter(attribute => !attribute.name.startsWith('data-astro-'))
      .map(attribute => [attribute.name, attribute.value]))
  ));
}

module.exports = {
  chromium, assert, path, systemIds, out, launchOptions, route, readContent,
  trackErrors, svgPrimitives,
};
