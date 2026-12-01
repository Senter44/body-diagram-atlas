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
test('closed circuits visit all stations once before returning, without changing ordinary playback', () => {
  const value = config(); value.playback.order.reverse(); value.playback.closeLoop = true;
  assert.doesNotThrow(() => validate(value));
  value.playback.order.push('station-a');
  assert.throws(() => validate(value), /closed circuit must visit every station once/);
  value.playback.order.pop(); value.playback.mode = 'repeat';
  assert.throws(() => validate(value), /closed circuit requires play-once/);
  value.playback.mode = 'play-once'; value.playback.order.reverse();
  assert.throws(() => validate(value), /starting at the initial station/);
  value.playback.closeLoop = 'yes';
  assert.throws(() => validate(value), /closeLoop must be boolean/);
});
test('missing artwork region fails with page, station and region context', () => {
  const value = config(); value.stages[0].regions.push('absent');
  assert.throws(() => validate(value), /fixture\/index.html.*station-a.*missing artwork region "absent"/);
});
test('an unmapped JSON journey step fails', () => {
  const value = config(); value.stages.pop(); value.playback.order = ['station-a'];
  assert.throws(() => validate(value), /JSON journey step "json-b".*found 0/);
});
const scaleHtml = value => html(value).replace('</figure>', '<aside><li data-scale-view="body"></li><li data-scale-view="fibre"></li></aside></figure>');
const scaleConfig = () => {
  const value = config(); value.scaleViews = ['body','fibre'];
  value.stages[0].scaleId = 'fibre'; value.stages[1].scaleId = 'body';
  return value;
};
test('station scales are independent of process and magnification order', () => {
  assert.doesNotThrow(() => prepareDiagramHtml(scaleHtml(scaleConfig()), 'scales', ['json-a','json-b']));
});
test('missing and unknown station scales fail instead of silently highlighting the wrong view', () => {
  const value = scaleConfig(); delete value.stages[0].scaleId;
  assert.throws(() => prepareDiagramHtml(scaleHtml(value), 'scales', ['json-a','json-b']), /station "station-a" needs a valid scale view/);
  value.stages[0].scaleId = 'invented';
  assert.throws(() => prepareDiagramHtml(scaleHtml(value), 'scales', ['json-a','json-b']), /valid scale view/);
  delete value.scaleViews;
  assert.throws(() => prepareDiagramHtml(scaleHtml(value), 'scales', ['json-a','json-b']), /undefined scale view/);
});
test('scale configuration must resolve to rendered unique locator views', () => {
  const value = scaleConfig();
  assert.throws(() => prepareDiagramHtml(html(value), 'scales', ['json-a','json-b']), /missing rendered scale view/);
  value.scaleViews.push('body');
  assert.throws(() => prepareDiagramHtml(scaleHtml(value), 'scales', ['json-a','json-b']), /scale views must be nonempty and unique/);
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
const branchConfig = () => {
  const value = config();
  value.stages.push({id:'fork', stepIds:[], mechanismId:'local-reflex', regions:['duct']});
  value.playback = {mode:'play-once', order:['station-a','fork','station-b'], initialBranch:'reflex', branches:[
    {id:'reflex', label:'Reflex', order:['station-a','fork','station-b']},
    {id:'conscious', label:'Conscious path', order:['station-a','station-b','fork','end']},
  ]};
  value.stages.push({id:'end', stepIds:[], mechanismId:'local-end', regions:['duct']});
  value.playback.order.push('end');
  value.playback.branches[0].order.push('end');
  return value;
};
const validateBranch = value => prepareDiagramHtml(html(value).replace('</figure>',
  '<article data-mechanism-id="local-reflex">Reflex mechanism</article><article data-mechanism-id="local-end">Shared end</article></figure>'), 'fixture/index.html', ['json-a','json-b']);
test('forks and rejoins support shared stations and explicitly mapped page-local mechanisms', () => {
  assert.doesNotThrow(() => validateBranch(branchConfig()));
});
test('unknown branch stations and orphan stations fail', () => {
  const value = branchConfig(); value.playback.branches[1].order[1] = 'missing';
  assert.throws(() => validateBranch(value), /branch "conscious".*unknown station "missing"/);
  const orphan = branchConfig(); orphan.stages.push({id:'orphan',stepIds:[],mechanismId:'extra',regions:['duct']});
  assert.throws(() => prepareDiagramHtml(html(orphan).replace('</figure>', '<article data-mechanism-id="local-reflex"></article><article data-mechanism-id="local-end"></article><article data-mechanism-id="extra"></article></figure>'), 'fixture', ['json-a','json-b']), /orphan station "orphan"/);
});
test('branches require unique labelled identities, shared endpoints and distinct paths', () => {
  const duplicate = branchConfig(); duplicate.playback.branches[1].id = 'reflex';
  assert.throws(() => validateBranch(duplicate), /branch IDs must be unique/);
  const end = branchConfig(); end.playback.branches[1].order.pop();
  assert.throws(() => validateBranch(end), /must share the start and end/);
  const same = branchConfig(); same.playback.branches[1].order = [...same.playback.order];
  assert.throws(() => validateBranch(same), /branch paths must differ/);
});
test('branch playback cannot repeat stations, orphan its initial state or mix tracks', () => {
  const repeat = branchConfig(); repeat.playback.branches[1].order.splice(1,0,'station-a');
  assert.throws(() => validateBranch(repeat), /nonrepeating path/);
  const initial = branchConfig(); initial.playback.initialBranch = 'absent';
  assert.throws(() => validateBranch(initial), /unknown initial branch/);
  const order = branchConfig(); order.playback.order = ['station-a'];
  assert.throws(() => validateBranch(order), /default playback order/);
  const track = branchConfig(); track.playback.tracks = [{id:'one',label:'One',order:[]}];
  assert.throws(() => validateBranch(track), /requires an explicit station order|cannot be combined/);
});
test('page-local stations cannot silently bypass content mapping', () => {
  const value = branchConfig(); delete value.stages[2].mechanismId;
  assert.throws(() => validateBranch(value), /no JSON step mapping or page mechanism/);
  value.stages[2].mechanismId = 'absent';
  assert.throws(() => validateBranch(value), /missing page mechanism/);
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
