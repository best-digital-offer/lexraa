import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import vm from 'node:vm';
import {spanishRegionalGuides,spanishRegionalLocalGuides} from '../content/spanish-regional-guides.mjs';
const read=f=>readFileSync(f,'utf8'),base='https://www.lexraa.com',locs=['en','es'];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const route=(l,slug)=>'/'+(l==='en'?'':l+'/')+slug+'/';
const historical=JSON.parse(read('docs/gsc-historical-url-inventory-2027-01-02.json'));
const routes=spanishRegionalGuides.map(g=>g.slug);
for(const slug of routes)assert(historical.paths.includes(slug)&&historical.deferredPaths[slug],slug+' observed historical path');
const config=JSON.parse(read('vercel.json'));
let checked=0,queries=0;
for(const l of locs){
 const prefix=l==='en'?'':l+'/',guides=l==='en'?spanishRegionalGuides:spanishRegionalLocalGuides.es;
 const discover=read('dist/'+prefix+'guides/index.html');
 const sitemap=read('dist/sitemap-'+l+'.xml');
 const search=read('dist/'+prefix+'search/index.html');
 const data=JSON.parse(search.match(/id="page-data" type="application\/json">(.*?)<\/script>/s)[1]);
 const ctx={Intl,URLSearchParams,console,location:{search:''},document:{documentElement:{lang:l},querySelector(s){return s==='#page-data'?{textContent:JSON.stringify(data)}:null},querySelectorAll(){return []}}};
 vm.runInNewContext(read('assets/site.js')+'\n;globalThis.lookup=q=>ranked(q)[0]?.path;',ctx);
 for(const g of guides){
  const p=route(l,g.slug),html=read('dist'+p+'index.html');
  assert(!config.redirects.some(x=>x.source===p),p+' must not redirect');
  assert(html.includes('rel="canonical" href="'+base+p+'"'),p);
  assert(html.includes('<html lang="'+l+'"'),p);
  assert(html.includes('<meta name="robots" content="index, follow"'),p);
  assert(sitemap.includes('<loc>'+base+p+'</loc>'),p);
  assert(discover.includes('href="'+p+'"'),p+' linked in guide hub');
  assert(html.includes('<h1>'+esc(g.title)+'</h1>'),p);
  assert(html.includes(esc(g.desc)),p);
  for(const [heading,copy] of g.sections){
   assert(html.includes('<h2>'+esc(heading)+'</h2>'),p+' missing section: '+heading);
   assert(html.includes('<p>'+esc(copy)+'</p>'),p+' missing example or explanation');
  }
  for(const [name,url] of g.sources)assert(html.includes('<a href="'+esc(url)+'">'+esc(name)+'</a>'),p+' missing reference '+url);
  for(const lang of locs)assert(html.includes('hreflang="'+lang+'" href="'+base+route(lang,g.slug)+'"'),p+' alternate');
  assert(html.includes('hreflang="x-default" href="'+base+route('en',g.slug)+'"'),p);
  assert.equal((html.match(/rel="alternate" hreflang="/g)||[]).length,3,p+' must only advertise real equivalents');
  const peer=routes.find(x=>x!==g.slug);
  assert(html.includes('href="'+route(l,peer)+'"'),p+' related guide');
  const record=data.entries.find(e=>e.path===p);
  assert(record,p+' search data');
  assert.equal(ctx.lookup(g.title),p,p+' title discovery');
  queries++;
  for(const alias of g.aliases){assert(record.aliases.includes(alias),p+' search alias '+alias);queries++;}
  // Both the historic page and the translation contain an Article schema
  // and share no canonical; no unbuilt translations are advertised.
  const article=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]).find(x=>x['@type']==='Article');
  assert.equal(article.mainEntityOfPage,base+p,p);
  checked++;
 }
}
for(const l of ['ar','de','fi','fil','fr','hi','id','it','ja','ko','nl','pt','ru','tr','zh']){
 for(const slug of routes){
  assert(!existsSync('dist'+route(l,slug)+'index.html'),l+' must not have placeholder translation');
  assert(!read('dist/sitemap-'+l+'.xml').includes('<loc>'+base+route(l,slug)+'</loc>'),l+' invalid sitemap');
 }
}
console.log('PASS: '+checked+' regional guides, original sections and source links, '+queries+' title and alias checks, exact historical URLs, reciprocal English/Spanish hreflang, guide links, no fake translations.');
