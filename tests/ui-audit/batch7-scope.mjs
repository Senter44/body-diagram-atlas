// Compare content and section dimensions outside the allowed Batch 7 regions.
// Pixel comparison remains the unchanged compare.mjs; sections below tips may move vertically.
import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {openBrowser} from './browser-session.mjs';
import {routes,installInitialState,prepareCapture} from './capture-state.mjs';
const oldBase=process.argv[2]||'http://127.0.0.1:4325';
const newBase=process.argv[3]||'http://127.0.0.1:4323';
const out=new URL('./out/batch7-scope/',import.meta.url);mkdirSync(out,{recursive:true});
const results=[];
const snapshot=`(() => {
 const tips=document.querySelector('#tips')||document.querySelector('.tips-grid')?.closest('section');
 return [...document.querySelectorAll('nav,main > section,footer')].filter(e=>e!==tips&&!(location.pathname==='/'&&['systems','facts','about'].includes(e.id))).map((e,i)=>{
   const clone=e.cloneNode(true);clone.querySelectorAll('script').forEach(n=>n.remove());
   [clone,...clone.querySelectorAll('*')].forEach(n=>[...n.attributes].forEach(a=>{if(a.name.startsWith('data-astro-cid-'))n.removeAttribute(a.name);}));
   // Runtime leader coordinates can differ by ~1e-12 after scroll/viewport subtraction.
   // Limit normalisation to SVG geometry, to a millionth of a CSS pixel; text is untouched.
   clone.querySelectorAll('svg,svg *').forEach(n=>{
     for(const name of ['d','points','x','y','cx','cy','x1','x2','y1','y2','width','height','r','rx','ry','transform']) {
       const value=n.getAttribute(name);
       if(value)n.setAttribute(name,value.replace(/-?\\d+\\.\\d{7,}/g,v=>String(Math.round(Number(v)*1e6)/1e6)));
     }
   });
   // These three unchanged components generate a fresh SSR instance ID on each build.
   // Rename each instance and all its references together, preserving reference relationships.
   const ids=[clone,...clone.querySelectorAll('[id]')].map(n=>n.id).filter(id=>/^(hs|quiz|synced)-[a-z0-9]{6}$/.test(id));
   let html=clone.outerHTML;
   ids.forEach((id,index)=>{html=html.replaceAll(id,id.split('-')[0]+'-instance-'+index);});
   const r=e.getBoundingClientRect();
   return {key:e.id||e.className||e.tagName+i,html,width:r.width,height:r.height};
 });
})()`;
try {
 for(const width of [1440,390])for(const route of routes){
  const b=await openBrowser(oldBase);
  let browserError;
  try{
   await installInitialState(b);const captures=[];
   for(const base of [oldBase,newBase]){await prepareCapture(b,new URL(route,base).href,width);captures.push(await b.evaluate(snapshot));}
   const [before,after]=captures;
   assert.equal(after.length,before.length,`${route}/${width}: same untouched sections`);
   for(const [i,a] of before.entries()){
    const z=after[i];
    if(a.html!==z.html){writeFileSync(new URL('mismatch-before.html',out),a.html);writeFileSync(new URL('mismatch-after.html',out),z.html);}
    assert.equal(z.html,a.html,`${route}/${width}/${a.key}: identical DOM outside tips/hub sections`);
    assert.equal(z.width,a.width,`${route}/${width}/${a.key}: identical width`);
    assert.equal(z.height,a.height,`${route}/${width}/${a.key}: identical height`);
   }
   results.push({route,width,sections:before.map(a=>({key:a.key,width:a.width,height:a.height,sha256:createHash('sha256').update(a.html).digest('hex')}))});
   writeFileSync(new URL('report.json',out),JSON.stringify(results,null,2));
   console.log(`${route}/${width}: ${before.length} untouched sections match`);
   assert.deepEqual(b.errors,[]);
  } catch (error) { browserError = error; throw error; }
  finally { await b.close(browserError); }
 }
 console.log(`Passed ${results.length} route/width scope comparisons`);
}catch(error){console.error(error);process.exitCode=1;}
