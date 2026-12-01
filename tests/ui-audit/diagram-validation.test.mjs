import test from 'node:test';
import assert from 'node:assert/strict';
import { prepareDiagramHtml } from '../../src/build/validate-diagrams.mjs';
import { digestiveVillusLocator, validateScaleLocator } from '../../src/data/scale-locators.ts';

const config = () => ({ initialStation: 'station-a', cycleMs: 1000,
  playback: { mode: 'play-once', order: ['station-b', 'station-a'] },
  stages: [
    { id: 'station-a', stepIds: ['json-a'], regions: ['organ', 'duct'] },
    { id: 'station-b', stepIds: ['json-b'], regions: ['organ'] },
  ] });
const html = value => `<figure id="journey" data-journey-config='${JSON.stringify(value)}'>
  <svg><g data-region="organ"></g><g data-region="duct"></g></svg></figure>`;
const validate = value => prepareDiagramHtml(html(value), 'fixture/index.html', ['json-a', 'json-b']);

test('station identity, shared/multiple regions, JSON identity and playback order can differ', () => {
  assert.doesNotThrow(() => validate(config()));
});
test('missing artwork region fails with page, station and region context', () => {
  const value = config(); value.stages[0].regions.push('absent');
  assert.throws(() => validate(value), /fixture\/index.html.*station-a.*missing artwork region "absent"/);
});
test('an unmapped JSON journey step fails', () => {
  const value = config(); value.stages.pop(); value.playback.order = ['station-a'];
  assert.throws(() => validate(value), /JSON journey step "json-b".*found 0/);
});
test('ambiguous and unknown JSON mappings fail', () => {
  const value = config(); value.stages[1].stepIds = ['json-a'];
  assert.throws(() => validate(value), /"json-a".*found 2/);
  value.stages[1].stepIds = ['invented'];
  assert.throws(() => validate(value), /unknown JSON step "invented"/);
});
test('unknown sequence/initial station and duplicate station IDs fail', () => {
  const value = config(); value.playback.order.push('missing');
  assert.throws(() => validate(value), /unknown station "missing"/);
  value.playback.order.pop(); value.initialStation = 'missing';
  assert.throws(() => validate(value), /unknown initial station/);
  value.initialStation = 'station-a'; value.stages[1].id = 'station-a';
  assert.throws(() => validate(value), /station IDs must be nonempty and unique/);
});
test('explicit independent tracks validate; crossing tracks fails', () => {
  const value = config(); value.stages[0].track = 'one'; value.stages[1].track = 'two';
  value.playback.tracks = [{ id: 'one', label: 'One', order: ['station-a'] }, { id: 'two', label: 'Two', order: ['station-b'] }];
  assert.doesNotThrow(() => validate(value));
  value.playback.tracks[0].order.push('station-b');
  assert.throws(() => validate(value), /includes a station from another track/);
});
test('select-only permits empty playback order; invalid modes and duration fail', () => {
  const value = config(); value.playback = { mode: 'select-only', order: [] };
  assert.doesNotThrow(() => validate(value));
  value.playback.mode = 'loop'; assert.throws(() => validate(value), /playback mode must be/);
  value.playback.mode = 'repeat'; value.cycleMs = 0; assert.throws(() => validate(value), /cycleMs must be positive/);
});
test('SVG IDs are namespaced per figure and local URL/href/ARIA references follow', () => {
  const svg = '<svg aria-labelledby="title"><title id="title">Example</title><defs><marker id="arrow"></marker></defs><path marker-end="url(#arrow)"></path><use href="#arrow"></use></svg>';
  const output = prepareDiagramHtml(svg + svg, 'test');
  assert.match(output, /id="atlas-test-figure-1-arrow"/);
  assert.match(output, /id="atlas-test-figure-2-arrow"/);
  assert.match(output, /marker-end="url\(#atlas-test-figure-2-arrow\)"/);
  assert.match(output, /href="#atlas-test-figure-1-arrow"/);
  assert.match(output, /aria-labelledby="atlas-test-figure-2-title"/);
});
test('duplicates within SVG or in the document, and dangling references fail', () => {
  assert.throws(() => prepareDiagramHtml('<svg><g id="a"></g><g id="a"></g></svg>', 'test'), /duplicate\/empty ID "a"/);
  assert.throws(() => prepareDiagramHtml('<div id="a"></div><div id="a"></div>', 'test'), /duplicate page ID "a"/);
  assert.throws(() => prepareDiagramHtml('<svg><path fill="url(#absent)"></path></svg>', 'test'), /missing local ID "absent"/);
});
test('external headings remain valid and outside links follow namespaced SVG targets', () => {
  const output = prepareDiagramHtml('<h2 id="heading">Heading</h2><a href="#region">Go</a><svg aria-labelledby="heading"><path id="region"></path></svg>', 'test');
  assert.match(output, /aria-labelledby="heading"/);
  assert.match(output, /href="#atlas-test-figure-1-region"/);
});
test('unsupported embedded SVG styles fail instead of silently breaking references', () => {
  assert.throws(() => prepareDiagramHtml('<svg><style>#region{fill:red}</style><path id="region"></path></svg>', 'test'), /embedded SVG styles/);
});
test('locator accepts one/four views, both orientations and independent viewBoxes', () => {
  for (const orientation of ['horizontal', 'vertical']) for (const count of [1, 4]) {
    const value = structuredClone(digestiveVillusLocator); value.orientation = orientation; delete value.currentView;
    value.steps = Array.from({ length: count }, (_, i) => ({ ...value.steps[0], id: `view-${i}`, viewBox: [0, 0, 200, 200] }));
    assert.doesNotThrow(() => validateScaleLocator(value));
  }
});
test('locator rejects missing views, duplicate identity and invalid marks/viewBoxes', () => {
  const value = structuredClone(digestiveVillusLocator); value.currentView = 'missing';
  assert.throws(() => validateScaleLocator(value), /missing current view/);
  delete value.currentView; value.steps[1].id = value.steps[0].id;
  assert.throws(() => validateScaleLocator(value), /view IDs must be unique/);
  value.steps = [value.steps[0]]; value.steps[0].viewBox = [0, 0, 0, 10];
  assert.throws(() => validateScaleLocator(value), /invalid viewBox/);
  value.steps[0].viewBox = [0, 0, 90, 150]; value.steps[0].mark.r = -1;
  assert.throws(() => validateScaleLocator(value), /invalid locator mark/);
  value.steps = []; assert.throws(() => validateScaleLocator(value), /requires at least one view/);
});
