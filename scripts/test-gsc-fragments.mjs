import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {join} from 'node:path';
import {fragmentMappings,fragmentSections} from '../content/gsc-fragment-recovery.mjs';
const read=p=>readFileSync(p,'utf8');
const inventory=JSON.parse(read('docs/gsc-historical-url-inventory-2027-01-02.json'));
const redirects=new Map(JSON.parse(read('vercel.json')).redirects.map(r=>[r.source,r]));
const root='dist',canonicalBase='https://www.lexraa.com';
const fileFor=path=>join(root,path,'index.html');
const pathFor=slug=>slug==='/'?'/':'/'+slug+'/';
const indexable=read('dist/index.html').includes('content="index, follow"');
const sitemap=read('dist/sitemap-en.xml');
let direct=0,redirected=0,deferred=0,anchors=0;
for(const slug of inventory.paths){
 const path=pathFor(slug),rule=redirects.get(path);
 if(rule){
  assert.equal(rule.permanent,true,path);
  assert(!redirects.has(rule.destination),path+' has chained redirect');
  assert(existsSync(fileFor(rule.destination)),path+' missing destination');
  redirected++;
 } else if(existsSync(fileFor(path))){
  const html=read(fileFor(path));
  assert(html.includes('rel="canonical" href="'+canonicalBase+path+'"'),path);
  if(indexable){assert(html.includes('name="robots" content="index, follow"'),path);assert(sitemap.includes('<loc>'+canonicalBase+path+'</loc>'),path);}
  direct++;
 } else {
  assert(inventory.deferredPaths[slug],path+' historical page unaccounted for');
  deferred++;
 }
}
for(const [slug,ids] of Object.entries(inventory.fragments)){
 const html=read(fileFor(pathFor(slug))),article=html.split('<article class="article">')[1]?.split('</article>')[0];
 assert(article,slug);
 for(const id of ids){
  assert.equal(html.split('id="'+id+'"').length-1,1,slug+' #'+id+' must exist exactly once');
  assert(article.includes('id="'+id+'"'),slug+' #'+id+' must be in the main article');
  anchors++;
 }
}
const addedIds=[...Object.values(fragmentMappings).flatMap(groups=>groups.flatMap(([,ids])=>ids)),...Object.values(fragmentSections).flatMap(groups=>groups.flatMap(([ids])=>ids))];
assert.equal(addedIds.length,40);
assert.equal(anchors,52);
assert.equal(inventory.paths.length,211);
assert.equal(direct+redirected+deferred,211);
console.log('PASS: '+anchors+' exact historical search fragments (40 restored), '+direct+' direct canonical legacy paths, '+redirected+' permanent redirects, '+deferred+' intentionally deferred paths; canonical historical URL coverage verified.');
