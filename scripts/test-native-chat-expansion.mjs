import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import vm from 'node:vm';
import {nativeChatExpansion} from '../content/native-chat-expansion.mjs';
import {nativeEntries} from '../content/native-entries.mjs';
import {marketGuides} from '../content/market-guides.mjs';
import {locales} from '../content/locales.mjs';
const read=f=>readFileSync(f,'utf8'),base='https://www.lexraa.com';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const config=JSON.parse(read('vercel.json'));
let pages=0,queries=0;
for(const [l,entries] of Object.entries(nativeChatExpansion)){
 const market='/'+l+'/guides/'+marketGuides[l][0].slug+'/';
 const hub=read('dist'+market+'index.html'),sitemap=read('dist/sitemap-'+l+'.xml');
 const search=read('dist/'+l+'/search/index.html');
 const data=JSON.parse(search.match(/id="page-data" type="application\/json">(.*?)<\/script>/s)[1]);
 const ctx={Intl,URLSearchParams,console,location:{search:''},document:{documentElement:{lang:l},querySelector(s){return s==='#page-data'?{textContent:JSON.stringify(data)}:null},querySelectorAll(){return []}}};
 vm.runInNewContext(read('assets/site.js')+'\n;globalThis.lookup=q=>ranked(q)[0]?.path;',ctx);
 for(const e of entries){
  const p='/'+l+'/'+e.slug+'/',html=read('dist'+p+'index.html');
  assert.equal(nativeEntries[l].filter(x=>x.term===e.term).length,1,p+' unique term');
  assert(!config.redirects.some(x=>x.source===p),p+' must not redirect');
  assert(html.includes('rel="canonical" href="'+base+p+'"'),p+' canonical');
  assert(html.includes('<html lang="'+l+'"'),p+' language');
  assert(html.includes('<meta name="robots" content="index, follow"'),p+' indexable');
  assert(sitemap.includes('<loc>'+base+p+'</loc>'),p+' in sitemap');
  assert(hub.includes('href="'+p+'"'),p+' linked from market hub');
  assert(html.includes('href="'+market+'"'),p+' linked back to market hub');
  assert(html.includes('<h1>'+esc(e.title)+'</h1>'),p+' title');
  for(const copy of [e.meaning,e.example,e.interpretation,e.note])assert(html.includes(esc(copy)),p+' original explanation or example missing');
  for(const [heading,copy] of e.sections){
   assert(html.includes('<h2>'+esc(heading)+'</h2>'),p+' missing section');
   assert(html.includes('<p>'+esc(copy)+'</p>'),p+' missing section copy');
  }
  for(const [name,url] of e.sources)assert(html.includes('<a href="'+esc(url)+'">'+esc(name)+'</a>'),p+' missing source');
  assert(html.includes('hreflang="'+l+'" href="'+base+p+'"'),p+' self hreflang');
  assert.equal((html.match(/rel="alternate" hreflang="/g)||[]).length,1,p+' no fake language equivalents');
  const record=data.entries.find(x=>x.path===p);
  assert(record,p+' searchable');
  for(const q of [e.title,...e.aliases]){
   assert(record.aliases.includes(q),p+' missing alias: '+q);
   assert.equal(ctx.lookup(q),p,p+' query: '+q);
   queries++;
  }
  for(const lang of Object.keys(locales).filter(x=>x!==l)){
   const alt='/'+(lang==='en'?'':lang+'/')+e.slug+'/';
   assert(!existsSync('dist'+alt+'index.html'),p+' unexpected translated route: '+alt);
  }
  pages++;
 }
}
// DSL has a distinct, sensitive English homograph. Keep the French lookup local
// and preserve the pre-existing term-level exclusions for quiz / reverse tools.
const frenchDSL=read('dist/fr/dsl-signification/index.html');
assert(!frenchDSL.includes('https://dictionary.cambridge.org/dictionary/english/dsl'));
for(const slug of ['vocabulary-quiz','reverse-dictionary']){
 const html=read('dist/fr/tools/'+slug+'/index.html');
 const data=JSON.parse(html.match(/id="page-data" type="application\/json">(.*?)<\/script>/s)[1]);
 assert(!data.entries.some(e=>e.term==='DSL'));
}
console.log('PASS: '+pages+' native-language entries, '+queries+' search queries, source links, canonical/sitemap checks, reciprocal market-hub links and no false translations.');
