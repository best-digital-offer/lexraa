import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {internationalTranslations} from '../content/international-local.mjs';
import {entries} from '../content/entries.mjs';
import {lookupTemplates,localeHome} from '../content/international-lookup.mjs';
const langs=Object.keys(lookupTemplates);
const report=JSON.parse(fs.readFileSync('dist/build-report.json','utf8'));
const checks=process.argv.includes('--check');
const file=(l,slug)=>'dist/'+(l==='en'?'':l+'/')+slug+'/index.html';
const getData=(l,slug)=>JSON.parse(fs.readFileSync(file(l,slug),'utf8').match(/id="page-data" type="application\/json">(.*?)<\/script>/s)[1]);
const source=fs.readFileSync('assets/site.js','utf8').split('async function copy')[0];
const native={fr:'MDR',de:'HDL',es:'TQM',pt:'VDD',nl:'IDD',it:'CMQ',hi:'POV',id:'GPP',tr:'POV',ar:'POV',ja:'りょ',zh:'yyds',ru:'POV',ko:'POV',fi:'POV',fil:'POV',en:'POV'};
let total=0,first=0,core=0,failures=[];
for(const l of langs){
 const data=getData(l,'search');
 const ctx={document:{documentElement:{lang:l},querySelector:()=>({textContent:JSON.stringify(data)})}};
 vm.runInNewContext(source+'\nglobalThis.result=(q)=>[queryCore(q),ranked(q)[0]?.term];globalThis.clean=tidy;',ctx);
 for(const [i,t] of lookupTemplates[l].entries()){
  const term=i%2===0?'POV':native[l], query=t.replace('{term}',term);
  const [extracted,top]=ctx.result(query);total++;
  if(top===term)first++;if(extracted===ctx.clean(term))core++;
  if(top!==term||extracted!==ctx.clean(term))failures.push({l,query,expected:term,extracted,top});
 }
}
// New content must exist in every language, have an exact search destination and keep its English source entry.
const targetTerms=['NGL','BTW','IRL','LMK','OFC','OTW'];
let newPages=0;
for(const l of langs){
 const data=getData(l,'search');
 for(const term of targetTerms){
  const slug=entries.find(e=>e[0]===term)[1],path=(l==='en'?'/':'/'+l+'/')+slug+'/';
  const d=data.entries.find(e=>e.term===term&&e.path===path);
  if(checks){
   assert(d,l+' missing '+term);
   const html=fs.readFileSync(file(l,slug),'utf8');
   assert(html.includes('class="sources"'),path+' missing references');
   assert(d.aliases?.length,path+' missing displayed title alias');
  }
  if(internationalTranslations[l]?.[term]){newPages++;assert(internationalTranslations[l][term].note);}
 }
}
assert.equal(newPages,93);
const getAlternates=(s,xml=false)=>Object.fromEntries([...s.matchAll(xml?/<xhtml:link rel="alternate" hreflang="([^"]+)" href="([^"]+)"\/>/g:/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)].map(m=>[m[1],m[2]]));
const pages=new Map(),sitemaps=new Map();
for(const l of langs){
 const xml=fs.readFileSync('dist/sitemap-'+l+'.xml','utf8');
 for(const [,s] of xml.matchAll(/<url>(.*?)<\/url>/gs)){
  const url=s.match(/<loc>([^<]+)<\/loc>/)[1];
  assert(!sitemaps.has(url),'duplicate sitemap '+url);sitemaps.set(url,getAlternates(s,true));
 }
}
for(const f of fs.readdirSync('dist',{recursive:true}).filter(x=>/(^|\/)index\.html$/.test(x))){
 const html=fs.readFileSync('dist/'+f,'utf8'),url=html.match(/<link rel="canonical" href="([^"]+)">/)?.[1];if(!url)continue;
 const l=html.match(/<html lang="([^"]+)"/)[1];const a=getAlternates(html);
 assert(!pages.has(url),'duplicate canonical '+url);pages.set(url,{l,a});
 if(checks){
  const opts=[...html.matchAll(/<option value="([^"]+)"(?: selected)?>(.*?)<\/option>/g)];
  for(const [lang,name] of Object.entries(localeHome)){
   const target=a[lang]?new URL(a[lang]).pathname:lang==='en'?'/':'/'+lang+'/';
   assert(opts.some(m=>m[1]===target&&(a[lang]||m[2].includes(' · '+name))),f+' incorrect language option '+lang);
  }
 }
}
for(const [url,{l,a}] of pages){
 assert.equal(a[l],url,'missing self '+url);
 for(const [lang,target] of Object.entries(a)){
  assert(pages.has(target),'missing alternate '+target);
  if(lang==='x-default'){assert.equal(target,a.en);continue;}
  const sibling=pages.get(target);assert.equal(sibling.l,lang);
  assert.deepEqual(sibling.a,a,'nonreciprocal cluster '+url);
 }
 if(!new URL(url).pathname.endsWith('/search/')){assert.deepEqual(sitemaps.get(url),a,'sitemap disparity '+url);}
 else assert(!sitemaps.has(url),'search must not be listed');
}
assert.equal(pages.size,report.routes);
assert.equal(sitemaps.size,pages.size-langs.length);
console.log(JSON.stringify({routes:pages.size,sitemapUrls:sitemaps.size,newPages,queryCases:total,firstResult:first,exactExtraction:core,failures},null,2));
if(checks){assert.equal(first,total,'ranked lookup regression');assert.equal(core,total,'query extraction regression');}
