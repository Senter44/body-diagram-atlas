// parse5 already ships with the locked Astro toolchain; no additional dependency.
import { parse, serialize } from 'parse5';
import { readFile, writeFile, readdir } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const attr = (node, name) => node.attrs?.find(item => item.name === name)?.value;
const all = node => [node, ...(node.childNodes ?? []).flatMap(all)];
const fail = (page, message) => { throw new Error(`[diagram validation] ${page}: ${message}`); };

export function validateJourney(config, regions, steps, page, figure, mechanisms = new Set(), scaleViews = new Set()) {
  const error = message => fail(page, `JourneyMap "${figure}": ${message}`);
  const { stages, playback, initialStation, cycleMs } = config;
  if (!Array.isArray(stages) || !stages.length) error('requires at least one station');
  const stationIds = stages.map(stage => stage.id);
  if (stationIds.some(id => !id) || new Set(stationIds).size !== stationIds.length) error('station IDs must be nonempty and unique');
  if (!stationIds.includes(initialStation)) error(`unknown initial station "${initialStation}"`);
  if (!Number.isFinite(cycleMs) || cycleMs <= 0) error('cycleMs must be positive');
  if (!['select-only', 'play-once', 'repeat'].includes(playback?.mode)) error('playback mode must be select-only, play-once or repeat');
  const mapped = [];
  const mappedMechanisms = new Set();
  if (config.scaleViews !== undefined) {
    if (!Array.isArray(config.scaleViews) || !config.scaleViews.length || new Set(config.scaleViews).size !== config.scaleViews.length) error('scale views must be nonempty and unique');
    for (const view of config.scaleViews) if (!scaleViews.has(view)) error(`missing rendered scale view "${view}"`);
  }
  for (const station of stages) {
    if (config.scaleViews !== undefined && !config.scaleViews.includes(station.scaleId)) error(`station "${station.id}" needs a valid scale view`);
    if (station.scaleId !== undefined && !config.scaleViews?.includes(station.scaleId)) error(`station "${station.id}" references an undefined scale view`);
    if (!Array.isArray(station.regions) || !station.regions.length) error(`station "${station.id}" has no regions`);
    for (const region of station.regions) if (!regions.has(region)) error(`station "${station.id}" references missing artwork region "${region}"`);
    if (!Array.isArray(station.stepIds) || (!station.stepIds.length && !station.mechanismId)) error(`station "${station.id}" has no JSON step mapping or page mechanism`);
    if (station.mechanismId) {
      if (!mechanisms.has(station.mechanismId)) error(`station "${station.id}" references missing page mechanism "${station.mechanismId}"`);
      if (mappedMechanisms.has(station.mechanismId)) error(`duplicate page mechanism "${station.mechanismId}"`);
      mappedMechanisms.add(station.mechanismId);
    }
    for (const step of station.stepIds) {
      if (!steps.includes(step)) error(`station "${station.id}" references unknown JSON step "${step}"`);
      mapped.push(step);
    }
  }
  const checkOrder = (order, label) => {
    if (!Array.isArray(order) || (!order.length && playback.mode !== 'select-only')) error(`${label} requires an explicit station order`);
    for (const id of order) if (!stationIds.includes(id)) error(`${label} references unknown station "${id}"`);
  };
  checkOrder(playback.order, 'playback');
  if (playback.closeLoop !== undefined && typeof playback.closeLoop !== 'boolean') error('closeLoop must be boolean');
  if (playback.closeLoop) {
    if (playback.mode !== 'play-once' || playback.branches || playback.tracks?.length) error('closed circuit requires play-once without branches or tracks');
    if (playback.order[0] !== initialStation || playback.order.length !== stationIds.length || new Set(playback.order).size !== stationIds.length) error('closed circuit must visit every station once, starting at the initial station');
  }
  const trackIds = new Set();
  for (const track of playback.tracks ?? []) {
    if (!track.id || !track.label || trackIds.has(track.id)) error('track IDs must be unique and tracks need labels');
    trackIds.add(track.id); checkOrder(track.order, `track "${track.id}"`);
    if (track.order.some(id => stages.find(stage => stage.id === id).track !== track.id)) error(`track "${track.id}" includes a station from another track`);
    const members = stages.filter(stage => stage.track === track.id);
    if (track.order.length !== members.length || new Set(track.order).size !== members.length) error(`track "${track.id}" must include each member exactly once`);
  }
  for (const station of stages) if (station.track && !trackIds.has(station.track)) error(`station "${station.id}" references undefined track "${station.track}"`);
  if (trackIds.size && stages.some(stage => !stage.track)) error('independent tracks require membership for every station');
  if (config.timeAxis) {
    if (trackIds.size || playback.branches?.length) error('time bands cannot share an axis with independent tracks or branches');
    if (['label','startLabel','endLabel'].some(key => typeof config.timeAxis[key] !== 'string' || !config.timeAxis[key].trim())) error('timeAxis needs labelled units and endpoints');
    for (const station of stages) {
      const band = station.timeBand;
      if (!band || !Number.isFinite(band.start) || !Number.isFinite(band.end) || band.start < 0 || band.end > 100 || band.start >= band.end) error(`station "${station.id}" has an invalid schematic time band`);
      if (typeof station.location !== 'string' || !station.location.trim()) error(`station "${station.id}" needs a location`);
    }
    if (!stages.some((a, i) => stages.slice(i + 1).some(b => Math.max(a.timeBand.start,b.timeBand.start) < Math.min(a.timeBand.end,b.timeBand.end)))) error('time bands must overlap');
  } else if (stages.some(stage => stage.timeBand)) error('time bands require a timeAxis');
  if (playback.branches !== undefined) {
    if (!Array.isArray(playback.branches) || playback.branches.length < 2) error('branching requires at least two paths');
    if (playback.tracks?.length || stages.some(stage => stage.track)) error('branches and independent tracks cannot be combined');
    const branches = playback.branches, branchIds = new Set(), covered = new Set();
    for (const branch of branches) {
      if (!branch.id || !branch.label || branchIds.has(branch.id)) error('branch IDs must be unique and branches need labels');
      branchIds.add(branch.id); checkOrder(branch.order, `branch "${branch.id}"`);
      if (branch.order.length < 3 || new Set(branch.order).size !== branch.order.length) error(`branch "${branch.id}" needs a nonrepeating path`);
      if (branch.order[0] !== branches[0].order[0] || branch.order.at(-1) !== branches[0].order.at(-1)) error(`branch "${branch.id}" must share the start and end`);
      branch.order.forEach(id => covered.add(id));
    }
    if (new Set(branches.map(branch => JSON.stringify(branch.order))).size !== branches.length) error('branch paths must differ');
    const initial = branches.find(branch => branch.id === (playback.initialBranch ?? branches[0].id));
    if (!initial) error('unknown initial branch');
    if (!initial.order.includes(initialStation)) error('initial station must belong to the initial branch');
    if (JSON.stringify(playback.order) !== JSON.stringify(initial.order)) error('default playback order must match the initial branch');
    for (const id of stationIds) if (!covered.has(id)) error(`orphan station "${id}" belongs to no branch`);
  } else if (playback.initialBranch !== undefined) error('initialBranch requires branches');
  return mapped;
}

/** Namespace each rendered SVG figure, repair its local references, then reject duplicate IDs. */
export function prepareDiagramHtml(html, page, jsonSteps = []) {
  const document = parse(html);
  const nodes = all(document);
  const mapped = [];
  const figures = nodes.filter(node => attr(node, 'data-journey-config') !== undefined);
  for (const figure of figures) {
    let config;
    try { config = JSON.parse(attr(figure, 'data-journey-config')); }
    catch { fail(page, `invalid JourneyMap configuration in "${attr(figure, 'id')}"`); }
    const regions = new Set(all(figure).filter(node => node.namespaceURI === 'http://www.w3.org/2000/svg')
      .map(node => attr(node, 'data-region')).filter(Boolean));
    const mechanisms = new Set(all(figure).filter(node => node.tagName === 'article')
      .map(node => attr(node, 'data-mechanism-id')).filter(Boolean));
    const scaleViews = new Set(all(figure).map(node => attr(node, 'data-scale-view')).filter(Boolean));
    mapped.push(...validateJourney(config, regions, jsonSteps, page, attr(figure, 'id'), mechanisms, scaleViews));
    if (config.timeAxis) {
      const bands = all(figure).filter(node => attr(node, 'data-time-band') !== undefined);
      if (bands.length !== config.stages.length || config.stages.some(stage => {
        const matches = bands.filter(node => attr(node, 'data-time-band') === stage.id);
        return matches.length !== 1 || Number(attr(matches[0], 'data-start')) !== stage.timeBand.start || Number(attr(matches[0], 'data-end')) !== stage.timeBand.end;
      })) fail(page, `JourneyMap "${attr(figure, 'id')}": rendered time bands must match every configured interval`);
    }
    if (config.artworkTracks) {
      const tracks = all(figure).map(node => attr(node, 'data-track-artwork')).filter(Boolean);
      if (!config.playback.tracks?.length || tracks.length !== config.playback.tracks.length || config.playback.tracks.some(track => tracks.filter(id => id === track.id).length !== 1)) fail(page, 'independent track artwork must match every configured track');
    }
  }
  if (figures.length) {
    for (const step of jsonSteps) {
      const count = mapped.filter(id => id === step).length;
      if (count !== 1) fail(page, `JSON journey step "${step}" must map to exactly one station; found ${count}`);
    }
  }
  const pageKey = page.replace(/[^a-z0-9]+/gi, '-');
  const svgs = nodes.filter(node => node.tagName === 'svg' && node.namespaceURI === 'http://www.w3.org/2000/svg');
  const svgNodes = new Set(svgs.flatMap(all));
  const externalIds = new Set(nodes.filter(node => !svgNodes.has(node)).map(node => attr(node, 'id')).filter(Boolean));
  const renamed = new Map();
  for (const [index, svg] of svgs.entries()) {
    // Atlas figures have no nested SVG viewports. Treat any future nested view as one figure.
    let ancestor = svg.parentNode;
    while (ancestor && ancestor.tagName !== 'svg') ancestor = ancestor.parentNode;
    if (ancestor) continue;
    const descendants = all(svg);
    if (descendants.some(node => node.tagName === 'style')) {
      fail(page, `SVG figure ${index + 1}: embedded SVG styles are unsupported; use presentation attributes or component CSS classes`);
    }
    const prefix = `atlas-${pageKey}-figure-${index + 1}-`;
    const ids = new Map();
    for (const node of descendants) {
      const id = attr(node, 'id');
      if (id === undefined) continue;
      if (!id || ids.has(id)) fail(page, `SVG figure ${index + 1} has duplicate/empty ID "${id}"`);
      ids.set(id, prefix + id);
      renamed.set(id, [...(renamed.get(id) ?? []), prefix + id]);
    }
    const reference = (id, allowExternal = false) => {
      if (allowExternal && externalIds.has(id) && !ids.has(id)) return id;
      if (!ids.has(id)) fail(page, `SVG figure ${index + 1} references missing local ID "${id}"`);
      return ids.get(id);
    };
    for (const node of descendants) for (const item of node.attrs ?? []) {
      if (item.name === 'id') item.value = ids.get(item.value);
      else if (['aria-labelledby', 'aria-describedby'].includes(item.name)) item.value = item.value.split(/\s+/).map(id => reference(id, true)).join(' ');
      else if (item.name === 'href' && item.value.startsWith('#')) item.value = '#' + reference(item.value.slice(1));
      else item.value = item.value.replace(/url\(\s*['"]?#([^)'"\s]+)['"]?\s*\)/g, (_, id) => `url(#${reference(id)})`);
    }
  }
  const externalReference = id => {
    const targets = renamed.get(id);
    if (!targets || externalIds.has(id)) return id;
    if (targets.length !== 1) fail(page, `outside reference to ambiguous SVG ID "${id}"; use a figure-specific ID`);
    return targets[0];
  };
  for (const node of nodes.filter(node => !svgNodes.has(node))) for (const item of node.attrs ?? []) {
    if (['aria-labelledby', 'aria-describedby'].includes(item.name)) item.value = item.value.split(/\s+/).map(externalReference).join(' ');
    else if (item.name === 'href' && item.value.startsWith('#')) item.value = '#' + externalReference(item.value.slice(1));
    else item.value = item.value.replace(/url\(\s*['"]?#([^)'"\s]+)['"]?\s*\)/g, (_, id) => `url(#${externalReference(id)})`);
  }
  const seen = new Set();
  for (const node of nodes) {
    const id = attr(node, 'id');
    if (id === undefined) continue;
    if (seen.has(id)) fail(page, `duplicate page ID "${id}" (SVG IDs must be namespaced per figure)`);
    seen.add(id);
  }
  return serialize(document);
}

async function htmlFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  return (await Promise.all(entries.map(entry => entry.isDirectory() ? htmlFiles(join(directory, entry.name))
    : entry.name.endsWith('.html') ? [join(directory, entry.name)] : []))).flat();
}

export default function diagramValidation() {
  return {
    name: 'atlas-diagram-validation',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const files = await htmlFiles(root);
        for (const file of files) {
          const page = relative(root, file).replaceAll('\\', '/');
          const html = await readFile(file, 'utf8');
          let steps = [];
          if (html.includes('data-journey-config=')) {
            const system = page.split('/')[0];
            const source = new URL(`../content/systems/${system}.json`, import.meta.url);
            const content = JSON.parse(await readFile(source, 'utf8'));
            steps = content.journeys.flatMap(journey => journey.steps.map(step => step.id));
          }
          await writeFile(file, prepareDiagramHtml(html, page, steps));
        }
        logger.info(`Validated journey mappings and namespaced SVG IDs on ${files.length} pages.`);
      },
    },
  };
}
