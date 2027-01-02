// Local, reproducible editorial audit; a short entry is not automatically "thin".
// Count observable content features, never estimate search volume or rank.
import {readdirSync,readFileSync} from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {citationInventory} from './citation-audit.mjs';
import {nativeChatExpansion} from '../content/native-chat-expansion.mjs';
import {contextNavigation,qualityContext,guideQualityTerms} from '../content/quality-context.mjs';
import {guides,localGuides} from '../content/guides.mjs';
const root=path.resolve('dist'),walk=d=>readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
const pages=new Map(),entries=new Map(),historicalPaths=[...new Set(citationInventory.filter(row=>row.status!=='deferred').map(r=>r.destination||r.path))];
for(const f of walk(root).filter(f=>f.endsWith('/index.html'))){
 const html=readFileSync(f,'utf8'),canonical=html.match(/<link rel="canonical" href="https:\/\/www\.lexraa\.com([^"]+)"/)?.[1],lang=html.match(/<html lang="([^"]+)"/)?.[1],schema=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]).find(s=>s['@type']==='DefinedTerm'&&s.inDefinedTermSet.endsWith('/dictionary/'));
 const article=html.match(/<article class="article">(.*?)<\/article>/s)?.[1]||'',review=html.includes('name="lexraa-ad-policy" content="review-required"');
 pages.set(canonical,{html,article,lang,review});
 if(!schema)continue;
 const contextualSection=article.match(/<section class="entry-reading contextual-links">(.*?)<\/section>/s)?.[1]||'';
 const contextLinks=[...contextualSection.matchAll(/<a href="([^"]+)"/g)].map(m=>m[1]);
 const usageSection=article.match(/<section class="entry-reading usage-examples">(.*?)<\/section>/s)?.[1]||'';
 const guideSection=article.match(/<section class="entry-reading entry-guides">(.*?)<\/section>/s)?.[1]||'';
 const guideLinks=[...guideSection.matchAll(/<a href="([^"]+)"/g)].map(m=>m[1]);
 const externalRefs=[...article.matchAll(/<li><a href="(https?:[^"]+)"/g)].map(m=>m[1]);
 entries.set(canonical,{term:schema.name,lang,review,contextLinks,guideLinks,externalRefs,originalPriority:article.includes('class="entry-reading citation-context"'),extraExamples:(usageSection.match(/class="context-box"/g)||[]).length,allExamples:(article.match(/class="context-box"/g)||[]).length});
}
const nativeScopedPaths=new Set(Object.entries(nativeChatExpansion).flatMap(([l,es])=>es.map(e=>'/'+l+'/'+e.slug+'/')));
const all=[...entries.values()],en=all.filter(r=>r.lang==='en'),errors=[],historical=historicalPaths.map(p=>entries.get(p));
for(const [url,e] of entries){
 const nav=nativeScopedPaths.has(url)?null:contextNavigation[e.term];
 const expected=(nav?.terms||[]).map(term=>[...entries].find(([dest,v])=>v.lang===e.lang&&v.term===term&&!nativeScopedPaths.has(dest))).filter(Boolean).filter(([dest,target])=>url!==dest&&(e.review||!target.review)).map(([dest])=>dest);
 if(JSON.stringify(e.contextLinks)!==JSON.stringify(expected))errors.push(url+' curated link mismatch');
 if(new Set(e.contextLinks).size!==e.contextLinks.length)errors.push(url+' repeated contextual target');
 for(const target of e.contextLinks){
  if(!entries.has(target)||entries.get(target).lang!==e.lang||target===url||(!e.review&&entries.get(target).review))errors.push(url+' invalid contextual target '+target);
 }
 if(e.lang==='en'&&qualityContext[e.term]){
  if(e.extraExamples!==2||!qualityContext[e.term].refs.every(r=>e.externalRefs.includes(r[1])))errors.push(url+' missing sourced practice content');
 }else if(e.extraExamples)errors.push(url+' unexpected English content on other page');
}
for(const [i,e] of historical.entries())if(!e?.originalPriority||!e.contextLinks.length||!e.guideLinks.length)errors.push(historicalPaths[i]+' incomplete historical context');
let guideRoutes=0,reciprocalGuideLinks=0;
for(const [lang,edition] of Object.entries({en:guides,...localGuides})){
 for(const guide of edition.filter(g=>guideQualityTerms[g.slug])){
  const url='/'+(lang==='en'?'':lang+'/')+(guide.root?'':'guides/')+guide.slug+'/',page=pages.get(url);
  const expected=guideQualityTerms[guide.slug].map(term=>[...entries].find(([_,v])=>v.lang===lang&&v.term===term&&!v.review)).filter(Boolean);
  if(!expected.length)continue;
  guideRoutes++;
  const section=page?.article.match(/<section class="entry-reading quality-guide-links">(.*?)<\/section>/s)?.[1]||'';
  for(const [dest] of expected){
   if(section.includes('href="'+dest+'"'))reciprocalGuideLinks++;else errors.push(url+' missing guide link '+dest);
  }
 }
}
const report={
 dictionaryEntries:all.length,englishEntries:en.length,localizedEntries:all.length-en.length,
 entriesWithGuideLinks:all.filter(e=>e.guideLinks.length).length,englishWithGuideLinks:en.filter(e=>e.guideLinks.length).length,
 englishWithoutExternalRefs:en.filter(e=>!e.externalRefs.length).length,englishSingleExample:en.filter(e=>e.allExamples===1).length,
 historicCanonicalDestinations:historicalPaths.length,historicWithContextLinks:historical.filter(e=>e?.contextLinks.length).length,
 historicWithGuideLinks:historical.filter(e=>e?.guideLinks.length).length,
 contextualEntryPages:all.filter(e=>e.contextLinks.length).length,contextualLinks:all.reduce((n,e)=>n+e.contextLinks.length,0),
 englishEnriched:en.filter(e=>e.extraExamples===2).length,additionalExamples:en.reduce((n,e)=>n+e.extraExamples,0),
 guideRoutesWithCuratedTerms:guideRoutes,reciprocalGuideLinks,errors};
console.log(JSON.stringify(report,null,2));
if(process.argv.includes('--check')){assert.equal(errors.length,0,errors.slice(0,10).join('\n'));assert.equal(report.englishEnriched,Object.keys(qualityContext).length);assert.equal(report.historicWithContextLinks,historicalPaths.length);}
