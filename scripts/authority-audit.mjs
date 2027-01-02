import {historicalIntentTranslations} from "../content/historical-intent-lessons.mjs";
// Validate the published evidence inventory without network requests.
// This checks source placement and scope; it is not a live source-uptime or ranking test.
import {readFileSync,readdirSync} from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {entries} from '../content/entries.mjs';
import {translations} from '../content/translations.mjs';
import {locales} from '../content/locales.mjs';
import {authorityEvidence,authorityRevisions,evidenceScope} from '../content/authority-evidence.mjs';
const root=path.resolve('dist'),walk=d=>readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pages=new Map(),errors=[];
for(const f of walk(root).filter(f=>f.endsWith('/index.html'))){
 const html=readFileSync(f,'utf8'),schema=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]).find(s=>s['@type']==='DefinedTerm'&&s.inDefinedTermSet.endsWith('/dictionary/'));
 if(!schema)continue;
 const article=html.match(/<article class="article">(.*?)<\/article>/s)?.[1]||'';
 pages.set(new URL(schema.url).pathname,{term:schema.name,lang:schema.inLanguage,meaning:schema.description,article,refs:[...article.matchAll(/<li><a href="(https?:[^"]+)"/g)].map(m=>m[1])});
}
let supported=0,limited=0,unresolved=0,sourceAssignments=0,referencedPages=0,localizedReferencedPages=0,limitedLocalizedWarnings=0,englishNotes=0,localizedSourceAssignments=0;
const seen=new Set();
for(const [term,evidence] of Object.entries(authorityEvidence)){
 const original=entries.find(e=>e[0]===term);if(!original){errors.push(term+' missing source entry');continue;}
 if(!['supported','limited','unresolved'].includes(evidence.status)||seen.has(term)){errors.push(term+' invalid status');continue;}seen.add(term);
 if(evidence.status==='supported')supported++;else if(evidence.status==='limited')limited++;else unresolved++;
 if((evidence.status==='unresolved')!==!evidence.refs.length||((evidence.status!=='supported')&&!evidence.note))errors.push(term+' inaccurate evidence status');
 const unique=new Set();
 for(const [label,url] of evidence.refs){
  if(!label||!url.startsWith('https://')||url.includes('lexraa.com')||unique.has(url))errors.push(term+' invalid or repeated source');unique.add(url);
 }
 for(const lang of Object.keys(locales).filter(l=>l==='en'||translations[l]?.[term])){
  const route='/'+(lang==='en'?'':lang+'/')+original[1]+'/',page=pages.get(route);
  if(!page||page.term!==term||page.lang!==lang){errors.push(route+' entry not found');continue;}
  for(const [label,url] of evidence.refs)if(!page.article.includes('<a href="'+esc(url)+'">'+esc(label)+'</a>')||!page.refs.includes(esc(url)))errors.push(route+' missing scoped source '+url);
  if(evidence.refs.length){referencedPages++;if(lang!=='en'){localizedReferencedPages++;localizedSourceAssignments+=evidence.refs.length;}}
  if(lang==='en'){
   sourceAssignments+=evidence.refs.length;
   if(evidence.note){
    englishNotes++;
    if(!page.article.includes('data-evidence="'+evidence.status+'"')||!page.article.includes(esc(evidence.note)))errors.push(route+' evidence note missing');
   }
   if(evidence.status==='unresolved'&&page.refs.length)errors.push(route+' unresolved entry unexpectedly sourced');
   if(authorityRevisions[term]?.meaning&&page.meaning!==authorityRevisions[term].meaning)errors.push(route+' structured definition not revised');
  }else if(evidence.status==='limited'){
   limitedLocalizedWarnings++;
   if(!page.article.includes('data-evidence="limited"')||!page.article.includes(esc(evidenceScope[lang])))errors.push(route+' missing local scope statement');
  }
 }
}
const en=[...pages.values()].filter(p=>p.lang==='en'),englishWithoutRefs=en.filter(p=>!p.refs.length).map(p=>p.term).sort(),unresolvedTerms=Object.keys(authorityEvidence).filter(t=>authorityEvidence[t].status==='unresolved').sort();
if(JSON.stringify(englishWithoutRefs)!==JSON.stringify(unresolvedTerms))errors.push('English reference coverage disagrees with unresolved inventory');
for(const [term,revision] of Object.entries(authorityRevisions)){
 if(Object.keys(translations).some(l=>translations[l]?.[term]&&!historicalIntentTranslations[l]?.[term]))errors.push(term+' revision unexpectedly has existing translations');
 if(!authorityEvidence[term]||Object.keys(revision).some(k=>!['full','meaning','example','interpretation','note'].includes(k)))errors.push(term+' invalid restricted revision');
}
const report={englishEntries:en.length,englishWithReferences:en.length-englishWithoutRefs.length,englishWithoutReferences:englishWithoutRefs.length,englishCoveragePercent:Number(((en.length-englishWithoutRefs.length)/en.length*100).toFixed(1)),reviewedMissingEntries:seen.size,supported,limited,unresolved,unresolvedTerms,englishSourceAssignments:sourceAssignments,referencedEntryPages:referencedPages,localizedReferencedPages,localizedSourceAssignments,limitedLocalizedWarnings,englishEvidenceNotes:englishNotes,englishRevisions:Object.keys(authorityRevisions).length,errors};
console.log(JSON.stringify(report,null,2));
if(process.argv.includes('--check')){assert.equal(errors.length,0,errors.slice(0,10).join('\n'));assert.equal(seen.size,supported+limited+unresolved);}
