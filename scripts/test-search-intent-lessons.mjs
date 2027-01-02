import {historicalIntentLessons,historicalIntentTranslations,historicalIntentRefs,historicalIntentAliases,sydLegacySections} from "../content/historical-intent-lessons.mjs";
import {ctrContextLessons,ctrContextTranslations,ctrContextAliases} from "../content/ctr-context-lessons.mjs";
import {googleAiLessons,googleAiTranslations} from "../content/google-ai-recovery.mjs";
import {organicSearchLessons,organicSearchTranslations} from "../content/organic-search-lessons.mjs";
import {januaryCtrLessons,januaryCtrTranslations} from "../content/january-ctr-lessons.mjs";
import {aiPerformanceLessons,aiPerformanceTranslations} from "../content/ai-performance-lessons.mjs";
import {ctrPriorityLessons,ctrPHTranslations,bwLegacySections} from "../content/ctr-priority-lessons.mjs";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {searchIntentLessons} from "../content/search-intent-lessons.mjs";
import {locales} from "../content/locales.mjs";
import {entries} from "../content/entries.mjs";
const esc=x=>String(x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const base="https://www.lexraa.com";
const path=(l,slug)=>"/"+(l==="en"?"":l+"/")+slug+"/";
const slugByTerm=new Map(entries.map(([term,slug])=>[term,slug]));
const sitemap=Object.keys(locales).map(l=>readFileSync("dist/sitemap-"+l+".xml","utf8")).join("\n");
assert.deepEqual(Object.keys(searchIntentLessons).sort(),Object.keys(locales).sort());
let count=0;
for(const [l,lessons] of Object.entries(searchIntentLessons)){
 for(const [term,lesson] of Object.entries(lessons)){
  const slug=slugByTerm.get(term);assert(slug,"Missing entry: "+term);
  const url=path(l,slug),html=readFileSync("dist"+url+"index.html","utf8");
  assert(html.includes("<title>"+esc(lesson.title)+" | Lexraa</title>"),url+" title");
  assert(html.includes('<meta name="description" content="'+esc(lesson.description)+'"'),url+" description");
  assert(html.includes('<meta name="robots" content="index, follow"'),url+" indexability");
  assert(html.includes('<link rel="canonical" href="'+base+url+'"'),url+" canonical");
  assert(sitemap.includes("<loc>"+base+url+"</loc>"),url+" sitemap");
  assert(html.includes('class="entry-reading search-intent-examples"'),url+" example section");
  const headingTexts=[...html.matchAll(/<h2(?: id="[^"]+")?>((?:<span id="[^"]+"><\/span>)*[^<]*)<\/h2>/g)].map(([,text])=>text.replace(/<span id="[^"]+"><\/span>/g,""));
  assert(headingTexts.includes(esc(lesson.heading)),url+" localized heading");
  for(const [example,explanation] of lesson.examples){
   assert(html.includes('<blockquote lang="en" dir="ltr">'+esc(example)+'</blockquote>'),url+" English illustration");
   assert(html.includes("<p>"+esc(explanation)+"</p>"),url+" localized explanation");
  }
  if(["Sorry for the inconvenience","TTYL","HBY","WYM","BW","JS","QTY","PH","OP","NTN","Moots","XO","DLT","YH","FTF","FS","Thank you for your concern","Thank you for the update","NTM","YTP","WYW","IBK","EMA","IMS","DT","BIL","OMS","SYD","RTPS","WYT","WYLL","Low-key","TBD"].includes(term)){
   for(const alt of Object.keys(locales))assert(html.includes('hreflang="'+alt+'" href="'+base+path(alt,slug)+'"'),url+" alternate "+alt);
  }
  count++;
 }
}
assert.equal(count,567);
assert.equal(Object.values(januaryCtrLessons).reduce((sum,items)=>sum+Object.keys(items).length,0),51);
assert.equal(Object.keys(januaryCtrTranslations).length,16);
for(const [locale,items] of Object.entries(januaryCtrTranslations)){
 assert.deepEqual(Object.keys(items).sort(),["WYW","YTP"]);
 for(const [term,copy] of Object.entries(items)){
  const html=readFileSync("dist"+path(locale,slugByTerm.get(term))+"index.html","utf8");
  for(const content of Object.values(copy))assert(html.includes(esc(content)),locale+" "+term+" localized definition");
  const source=term==="YTP"?"https://cinergie.unibo.it/article/view/7382":"https://www.urdupoint.com/dictionary/slang/6480/wyw.html";
  assert(html.includes(source),locale+" "+term+" source");
 }
}
for(const locale of Object.keys(locales)){
 const html=readFileSync("dist"+path(locale,slugByTerm.get("NTM"))+"index.html","utf8");
 assert(html.includes("https://www.thelocal.fr/20230906/french-word-of-the-day-ntm"),locale+" NTM French usage citation");
}
assert.equal(Object.values(organicSearchLessons).reduce((sum,items)=>sum+Object.keys(items).length,0),85);
assert.equal(Object.keys(organicSearchTranslations).length,16);
for(const [l,items] of Object.entries(organicSearchTranslations)){
 assert.equal(Object.keys(items).length,2);
 for(const [term,copy] of Object.entries(items)){
  const html=readFileSync("dist"+path(l,slugByTerm.get(term))+"index.html","utf8");
  for(const content of Object.values(copy))assert(html.includes(esc(content)),l+" "+term+" localized definition");
  const source=term==="FS"?"https://slang.net/meaning/fs":"https://dictionary.cambridge.org/us/dictionary/english/concern";
  assert(html.includes(source),l+" "+term+" source");
 }
}
assert.equal(Object.values(aiPerformanceLessons).reduce((sum,items)=>sum+Object.keys(items).length,0),68);
assert.equal(Object.keys(aiPerformanceTranslations).length,16);
for(const [l,items] of Object.entries(aiPerformanceTranslations)){
 for(const [term,copy] of Object.entries(items)){
  const html=readFileSync("dist"+path(l,slugByTerm.get(term))+"index.html","utf8");
  for(const content of Object.values(copy))assert(html.includes(esc(content)),l+" "+term+" localized definition");
  const source=term==="Moots"?"https://www.dictionary.com/culture/slang/moots":"https://csrc.nist.gov/glossary/term/distributed_ledger_technology";
  assert(html.includes(source),l+" "+term+" source");
 }
}
assert.equal(Object.values(ctrPriorityLessons).reduce((sum,items)=>sum+Object.keys(items).length,0),85);
assert.equal(Object.keys(ctrPHTranslations).length,16);
const bw=readFileSync("dist"+path("en",slugByTerm.get("BW"))+"index.html","utf8");
for(const [id,heading,copy] of bwLegacySections){
 assert(bw.includes('<h2 id="'+id+'">'+esc(heading)+'</h2>'),"Recovered historical BW fragment: "+id);
 assert(bw.includes(esc(copy)));
}
for(const [l,items] of Object.entries(ctrPHTranslations)){
 const html=readFileSync("dist"+path(l,slugByTerm.get("PH"))+"index.html","utf8");
 for(const content of Object.values(items.PH))assert(html.includes(esc(content)),l+" PH localized definition");
 assert(html.includes("https://www.census.gov/foreign-trade/schedules/c/countrycodes.html"),l+" PH country code citation");
}
assert(!readFileSync("dist"+path("en",slugByTerm.get("NVM"))+"index.html","utf8").includes("search-intent-examples"),"Unrelated entries unchanged");
console.log("Verified 567 targeted pages (48 new localized editions this batch): localized snippets, visible examples, self-canonicals, sitemap inclusion, indexability and language alternates.");
assert.equal(Object.values(googleAiLessons).reduce((n,items)=>n+Object.keys(items).length,0),51);
assert.equal(Object.values(googleAiTranslations).reduce((n,items)=>n+Object.keys(items).length,0),47);
const newSources={IBK:"https://www.netlingo.com/word/ibk.php",EMA:"https://slang.net/meaning/ema",IMS:"https://slang.net/meaning/ims"};
for(const locale of Object.keys(locales)){
 for(const term of ["IBK","EMA","IMS"]){
  const url=path(locale,slugByTerm.get(term));
  const html=readFileSync("dist"+url+"index.html","utf8");
  assert(html.includes(newSources[term]),url+" source citation");
  for(const field of Object.values(googleAiTranslations[locale]?.[term]||{}))assert(html.includes(esc(field)),url+" localized definition");
  if(term==="IBK"){
   assert(html.includes('content="review-required"'),url+" ad review");
   assert(!html.includes("pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"),url+" ad excluded");
  }
 }
}
console.log("Google AI recovery: 51 source-checked localized lessons, 47 added translations and 17 IBK ad safeguards.");

assert.equal(Object.values(ctrContextLessons).reduce((n,items)=>n+Object.keys(items).length,0),51);
assert.equal(Object.values(ctrContextTranslations).reduce((n,items)=>n+Object.keys(items).length,0),32);
const contextRefs={DT:"https://www.asha.org/practice-portal/professional-issues/documentation-in-health-care/common-medical-abbreviations",BIL:"https://dictionary.cambridge.org/dictionary/english/brother-in-law",OMS:"https://www.ibm.com/think/topics/order-management"};
const omsRefs={fr:"https://www.who.int/fr/about",es:"https://www.who.int/es/about",pt:"https://www.paho.org/pt/quem-somos",it:"https://www.salute.gov.it/new/it/tema/antibiotico-resistenza/glossario-o/"};
for(const l of Object.keys(locales)){
 const search=readFileSync("dist/"+(l==="en"?"":l+"/")+"search/index.html","utf8");
 const data=JSON.parse(search.match(/id="page-data" type="application\/json">(.*?)<\/script>/s)[1]);
 for(const term of ["DT","BIL","OMS"]){
  const url=path(l,slugByTerm.get(term)),html=readFileSync("dist"+url+"index.html","utf8");
  assert(html.includes(contextRefs[term]),url+" context reference");
  assert(ctrContextAliases[l][term].every(alias=>data.entries.find(e=>e.path===url)?.aliases.includes(alias)),url+" search aliases");
  for(const content of Object.values(ctrContextTranslations[l]?.[term]||{}))assert(html.includes(esc(content)),url+" new localized definition");
  if(term==="OMS"&&omsRefs[l])assert(html.includes(omsRefs[l]),url+" local organization reference");
 }
}
console.log("Verified 51 DT/BIL/OMS lessons, 32 new localized entries and evidence links.");

assert.equal(Object.values(historicalIntentLessons).reduce((n,items)=>n+Object.keys(items).length,0),99);
assert.equal(Object.values(historicalIntentTranslations).reduce((n,items)=>n+Object.keys(items).length,0),96);
for(const l of Object.keys(locales)){
 const search=readFileSync("dist/"+(l==="en"?"":l+"/")+"search/index.html","utf8");
 const data=JSON.parse(search.match(/id="page-data" type="application\/json">(.*?)<\/script>/s)[1]);
 for(const term of ["SYD","RTPS","WYT",...(l==="en"?[]:["WYLL","Low-key","TBD"])]){
  const url=path(l,slugByTerm.get(term)),html=readFileSync("dist"+url+"index.html","utf8");
  for(const [,source] of historicalIntentRefs[term])assert(html.includes(source),url+" source");
  assert(historicalIntentAliases[l][term].every(alias=>data.entries.find(e=>e.path===url)?.aliases.includes(alias)),url+" search aliases");
  for(const field of Object.values(historicalIntentTranslations[l]?.[term]||{}))assert(html.includes(esc(field)),url+" localized definition");
  if(l==="en"&&term==="SYD")for(const [id,heading,copy] of sydLegacySections){
   assert(html.includes('<h2 id="'+id+'">'+esc(heading)+'</h2>'),"Recovered SYD fragment "+id);
   assert(html.includes(esc(copy)));
  }
 }
}
console.log("Verified 99 historical-intent lessons, 96 localized additions and seven recovered SYD fragments.");
