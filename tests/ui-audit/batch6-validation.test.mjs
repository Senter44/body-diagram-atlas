import test from 'node:test';
import assert from 'node:assert/strict';
import { prepareDiagramHtml } from '../../src/build/validate-diagrams.mjs';

const config = () => ({initialStation:'a',cycleMs:1000,playback:{mode:'play-once',order:['a','b']},
  timeAxis:{label:'Days · schematic',startLabel:'Exposure',endLabel:'Afterwards'},
  stages:[{id:'a',stepIds:['one'],regions:['skin'],timeBand:{start:0,end:70},location:'Skin / tissue'},
    {id:'b',stepIds:['two'],regions:['node'],timeBand:{start:30,end:100},location:'Lymph node'}]});
const html = c => `<figure id="test" data-journey-config='${JSON.stringify(c)}'><svg><g data-region="skin"></g><g data-region="node"></g></svg>${c.stages.map(s=>`<div data-time-band="${s.id}" data-start="${s.timeBand?.start}" data-end="${s.timeBand?.end}"></div>`).join('')}</figure>`;
const validate = c => prepareDiagramHtml(html(c),'bands',['one','two']);
test('overlapping schematic bands validate without asserting physiological day numbers',()=>assert.doesNotThrow(()=>validate(config())));
test('bands reject invalid bounds, missing locations, and an adjacent-only timeline',()=>{
  for(const band of [{start:-1,end:70},{start:50,end:20},{start:0,end:101},{start:0,end:NaN}]) {
    const c=config();c.stages[0].timeBand=band;assert.throws(()=>validate(c),/time band/);
  }
  const c=config();c.stages[0].location='';assert.throws(()=>validate(c),/location/);
  c.stages[0].location='Tissue';c.stages[0].timeBand.end=30;assert.throws(()=>validate(c),/overlap/);
});
test('every band must render its configured station and interval',()=>{
  const c=config();assert.throws(()=>prepareDiagramHtml(html(c).replace('data-end="70"','data-end="60"'),'bands',['one','two']),/rendered time band/);
  assert.throws(()=>prepareDiagramHtml(html(c).replace('data-time-band="a"','data-time-band="unknown"'),'bands',['one','two']),/rendered time band/);
  delete c.timeAxis;assert.throws(()=>validate(c),/timeAxis/);
});
const tracks = () => {const c=config();delete c.timeAxis;c.stages.forEach((s,i)=>{delete s.timeBand;delete s.location;s.track=i?'male':'female';});
  c.playback.tracks=[{id:'female',label:'Female',order:['a']},{id:'male',label:'Male',order:['b']}];return c;};
test('independent tracks reject omitted, duplicated and unassigned stations',()=>{
  const c=tracks();assert.doesNotThrow(()=>validate(c));
  c.playback.tracks[0].order.push('a');assert.throws(()=>validate(c),/exactly once/);
  c.playback.tracks[0].order=['a'];delete c.stages[1].track;assert.throws(()=>validate(c),/another track|membership/);
  c.stages[1].track='female';c.playback.tracks=[{id:'female',label:'Female',order:['a']}];assert.throws(()=>validate(c),/exactly once/);
});
test('time bands cannot impose a shared clock on independent tracks',()=>{
  const c=config();c.stages.forEach(s=>s.track='one');c.playback.tracks=[{id:'one',label:'One',order:['a','b']}];
  assert.throws(()=>validate(c),/time bands.*tracks/);
});

test('independent artwork must render exactly one panel for each track',()=>{
  const c=tracks();c.artworkTracks=true;
  const valid=html(c).replace('</figure>','<div data-track-artwork="female"></div><div data-track-artwork="male"></div></figure>');
  assert.doesNotThrow(()=>prepareDiagramHtml(valid,'tracks',['one','two']));
  assert.throws(()=>prepareDiagramHtml(html(c),'tracks',['one','two']),/independent track artwork/);
  assert.throws(()=>prepareDiagramHtml(valid.replace('data-track-artwork="male"','data-track-artwork="female"'),'tracks',['one','two']),/independent track artwork/);
});
