import {lwkCopy,lwkExample} from "../content/historical-demand-phase4-local.mjs";
import {historicalIntentLessons,historicalIntentTranslations} from "../content/historical-intent-lessons.mjs";
import {contextRecoveryEntries,contextRecoveryContext,contextRecoveryRedirects,contextRecoveryAliases} from "../content/legacy-context-recovery.mjs";
import {contextRecoveryTranslations} from "../content/legacy-context-local.mjs";
import {chatGuideSections} from "../content/legacy-chat-guide.mjs";
import {legacyRecoveryEntries,legacyRecoveryContext,legacyRecoveryRedirects,legacyRecoveryAliases} from "../content/legacy-indexing-recovery.mjs";
import {legacyRecoveryTranslations} from "../content/legacy-indexing-local.mjs";
import {ctrContextTranslations,ctrContextLessons} from "../content/ctr-context-lessons.mjs";
import {googleAiTranslations} from "../content/google-ai-recovery.mjs";
import {organicSearchTranslations} from "../content/organic-search-lessons.mjs";
import {januaryCtrTranslations} from "../content/january-ctr-lessons.mjs";
import {aiPerformanceTranslations} from "../content/ai-performance-lessons.mjs";
import {ctrPHTranslations} from "../content/ctr-priority-lessons.mjs";
import {gscRecoveryTranslations} from "../content/gsc-historical-local.mjs";
import {chatQuestionTranslations} from "../content/chat-question-lessons.mjs";
import {internationalTranslations} from "../content/international-local.mjs";
import {citationInventory,auditBuiltRoutes,inventorySummary,normalizeLexraaPath,validateObservations,observationSummary} from "./citation-audit.mjs";
import {followupTranslations} from "../content/citation-followup-local.mjs";
import {followupPriority,followupEntries,followupAliases} from "../content/citation-followup.mjs";
import {workplaceTopics} from "../content/workplace-topics.mjs";
import {workplaceCopy,workplaceTranslations} from "../content/workplace-local.mjs";
import {workplaceGuideModels} from "../content/workplace-guides.mjs";
import {phraseTopics} from "../content/phrase-expansion.mjs";
import {phraseCopy,phraseTranslations,phraseLabels} from "../content/phrase-expansion-local.mjs";
import {citationRemaining,citationRemainingAliases} from "../content/citation-remaining.mjs";
import {citationRemainingTranslations} from "../content/citation-remaining-local.mjs";
import {citationPriorityTranslations} from "../content/citation-priority-local.mjs";
import {publicRecoveryEntries,publicRecoveryRefs,publicRecoveryEnglish,publicRecoveryAliases,cowboyGuide} from "../content/public-search-recovery.mjs";
import {publicRecoveryTranslations} from "../content/public-search-local.mjs";
import {learningEntries,learningEntryTranslations} from "../content/language-learning-entries.mjs";
import {learningLocalizedWords} from "../content/language-learning-thesaurus.mjs";
import {languageLearningGuides,languageLearningLocalGuides} from "../content/language-learning-guides.mjs";
import {languageLearningAliases} from "../content/language-learning-search.mjs";
import {regionalTranslations} from "../content/regional-translations.mjs";
import {regionalNativeRows} from "../content/regional-native-expansion.mjs";
import {planningGuide,localizedPlanningGuides} from "../content/regional-planning-guides.mjs";
import {regionalTitles} from "../content/regional-titles.mjs";
import {priorityEntries,priorityTranslations} from "../content/priority-entries.mjs";
import {priorityGuides,priorityLocalGuides} from "../content/priority-guides.mjs";
import {aiEntries,aiTranslations} from "../content/ai-citation-expansion.mjs";
import {aiGuides,aiLocalGuides} from "../content/ai-comparison-guides.mjs";
import {researchEntries,researchTranslations,localeEntryEnhancements} from "../content/seo-research-expansion.mjs";
import assert from 'node:assert/strict';
import {existsSync,readFileSync,readdirSync} from 'node:fs';
import path from 'node:path';
import {recoveredEntries3,socialSearchEntries} from '../content/historical-recovery-3.mjs';
import {nativeEntries} from '../content/native-entries.mjs';
import {marketGuides,marketCopy} from '../content/market-guides.mjs';
import {recoveryEntries} from '../content/historical-recovery-2.mjs';
import {competitorGuides,localizedCompetitorGuides} from '../content/competitor-guides.mjs';
import {entries} from '../content/entries.mjs';
import {learningCopy,grammarQuestions,learningTools} from '../content/learning-copy.mjs';
import {words,localizedWords} from '../content/thesaurus.mjs';
import {reviewTerms} from '../content/contextual-entries.mjs';
import {locales,toolsCopy,categoryNames} from '../content/locales.mjs';
import {translations} from '../content/translations.mjs';
import {toolSlugs,toolDescriptions,emojis} from '../content/tool-data.mjs';
const root=path.resolve('dist');
for(const [_,slug] of [...recoveryEntries,...recoveredEntries3,...socialSearchEntries,...researchEntries,...aiEntries,...priorityEntries])assert(existsSync(path.join(root,slug,'index.html')));
for(const g of [...competitorGuides,...aiGuides,...priorityGuides])assert(existsSync(path.join(root,'guides',g.slug,'index.html')));
for(const [l,gs] of Object.entries(priorityLocalGuides))for(const g of gs){assert(existsSync(path.join(root,l,"guides",g.slug,"index.html")));assert(g.sections.length>=4);}
for(const [l,gs] of Object.entries(aiLocalGuides))for(const g of gs){assert(existsSync(path.join(root,l,"guides",g.slug,"index.html")));assert(g.sections.length>=4);}
for(const [l,gs] of Object.entries(localizedCompetitorGuides))for(const g of gs)assert(existsSync(path.join(root,l,'guides',g.slug,'index.html')));
for(const [l,es] of Object.entries(nativeEntries))for(const e of es){const f=path.join(root,l,e.slug,'index.html');assert(existsSync(f));const html=readFileSync(f,'utf8');assert(html.includes('lang="'+l+'" dir='));assert(!existsSync(path.join(root,e.slug,'index.html')));assert(html.includes('/'+l+'/guides/'+marketGuides[l][0].slug+'/'));}
for(const [l,gs] of Object.entries(marketGuides))for(const g of gs){assert(existsSync(path.join(root,l,'guides',g.slug,'index.html')));assert(g.sections.length>=4);assert(Object.values(marketCopy[l]).every(Boolean));}
for(const [l,terms] of Object.entries(localeEntryEnhancements))for(const [term,enh] of Object.entries(terms)){
 const slug=entries.find(e=>e[0]===term)?.[1]||nativeEntries[l]?.find(e=>e.term===term)?.slug;
 assert(slug,term+' must be a real entry');
 const html=readFileSync(path.join(root,l==='en'?'':l,slug,'index.html'),'utf8');
 if(enh.title)assert(html.includes(enh.title),'Expected research title for '+term+' '+l);
 for(const [heading] of enh.sections||[])assert(html.includes(heading),'Expected extra section '+heading);
}
assert.equal(new Set(entries.map(x=>x[1])).size,entries.length,'No duplicate slugs');
for (const l of Object.keys(locales)) {
 assert(Object.values(locales[l]).every(Boolean),l+' locale dictionary complete');
 assert.equal(toolsCopy[l].length,21);
 assert.equal(toolDescriptions[l].length,7);
 assert.equal(categoryNames[l].length,6);
 assert(Object.values(learningCopy[l]).every(Boolean));
 assert.equal(grammarQuestions[l].length,6);
 assert(grammarQuestions[l].every(q=>q.note&&q.options[q.correct]));
 const vocabulary=l==='en'?words:words.filter(w=>localizedWords[l]?.[w.word]);
 assert.equal(vocabulary.length,l==='en'?31:24);
 for(const w of vocabulary)assert(existsSync(path.join(root,l==='en'?'':l,'thesaurus',w.word,'index.html')));
 assert(emojis[l].every(x=>x[0]&&x[1]));
 if(l!=='en'){
  assert.equal(Object.keys(translations[l]).length,51+Object.keys(researchTranslations[l]||{}).length+Object.keys(aiTranslations[l]||{}).length+Object.keys(priorityTranslations[l]||{}).length+Object.keys(regionalTranslations[l]||{}).length+Object.keys(learningEntryTranslations[l]||{}).length+Object.keys(publicRecoveryTranslations[l]||{}).length+Object.keys(citationPriorityTranslations[l]||{}).length+Object.keys(citationRemainingTranslations[l]||{}).length+Object.keys(phraseTranslations[l]||{}).length+Object.keys(workplaceTranslations[l]||{}).length+Object.keys(followupTranslations[l]||{}).length+Object.keys(internationalTranslations[l]||{}).length+Object.keys(chatQuestionTranslations[l]||{}).length+Object.keys(gscRecoveryTranslations[l]||{}).length+Object.keys(ctrPHTranslations[l]||{}).length+Object.keys(aiPerformanceTranslations[l]||{}).length+Object.keys(organicSearchTranslations[l]||{}).length+Object.keys(januaryCtrTranslations[l]||{}).length+Object.keys(googleAiTranslations[l]||{}).length+Object.keys(ctrContextTranslations[l]||{}).length+Object.keys(historicalIntentTranslations[l]||{}).length+Object.keys(legacyRecoveryTranslations[l]||{}).length+Object.keys(contextRecoveryTranslations[l]||{}).length);
  assert(Object.values(translations[l]).every(x=>x.meaning&&x.interpretation&&x.note));
  assert(Object.keys(translations[l]).every(term=>entries.some(e=>e[0]===term)),l+' translation terms exist');
 }
 const prefix=l==='en'?'':l+'/';
 const guidePath=prefix+'guides/'+planningGuide.slug+'/';
 const guideHtml=readFileSync(path.join(root,guidePath,'index.html'),'utf8');
 const guide=l==='en'?planningGuide:localizedPlanningGuides[l][0];
 assert(guide.sections.length>=5);
 const searchHtml=readFileSync(path.join(root,prefix,'search','index.html'),'utf8');
 const searchData=JSON.parse(searchHtml.match(/<script id="page-data" type="application\/json">(.*?)<\/script>/s)[1]);
 assert(searchData.entries.some(e=>e.path==='/'+guidePath));
 for(const g of (l==='en'?languageLearningGuides:languageLearningLocalGuides[l])){
  const guidePath=prefix+'guides/'+g.slug+'/';
  const html=readFileSync(path.join(root,guidePath,'index.html'),'utf8');
  const home=readFileSync(path.join(root,prefix,'index.html'),'utf8');
  assert(g.sections.length>=4);
  assert(home.includes('href="/'+guidePath+'"'),l+' featured learning guide');
  assert(searchData.entries.some(e=>e.path==='/'+guidePath&&e.aliases.includes(languageLearningAliases[l][g.slug][0])));
  for(const term of g.terms.filter(t=>t!=='Keep me posted')){
   const slug=entries.find(e=>e[0]===term)[1];
   const eHtml=readFileSync(path.join(root,prefix,slug,'index.html'),'utf8');
   assert(html.includes('href="/'+prefix+slug+'/"'));
   assert(eHtml.includes('href="/'+guidePath+'"'));
   assert(searchData.entries.some(e=>e.path==='/'+prefix+slug+'/'&&e.aliases.includes(languageLearningAliases[l][term][0])));
  }
 }
 for(const w of ['start','finish','continue','explain']){
  const wordHtml=readFileSync(path.join(root,prefix,'thesaurus',w,'index.html'),'utf8');
  const guideHtml=readFileSync(path.join(root,prefix,'guides/phrasal-verbs-with-examples/index.html'),'utf8');
  assert(wordHtml.includes('href="/'+prefix+'guides/phrasal-verbs-with-examples/"'));
  assert(guideHtml.includes('href="/'+prefix+'thesaurus/'+w+'/"'));
 }
 if(l!=='en'){
  assert.equal(Object.keys(learningEntryTranslations[l]).length,4);
  assert.equal(Object.keys(learningLocalizedWords[l]).length,4);
 }

 for(const term of ['OTP','WTV','IMY','FOMO']){
  const slug=entries.find(e=>e[0]===term)[1];
  const entryHtml=readFileSync(path.join(root,prefix,slug,'index.html'),'utf8');
  assert(searchData.entries.some(e=>e.path==='/'+prefix+slug+'/'));
  if(guide.terms.includes(term))assert(guideHtml.includes('/'+prefix+slug+'/'));
 }
 if(l!=='en')for(const [term,slug] of regionalNativeRows[l]){
  assert(searchData.entries.some(e=>e.path==='/'+prefix+slug+'/'));
  assert(readFileSync(path.join(root,prefix,slug,'index.html'),'utf8').includes(regionalTitles[l][term]));
 }
 for(const s of [...toolSlugs,...learningTools,"reverse-dictionary"])assert(existsSync(path.join(root,l==='en'?'':l,'tools',s,'index.html')),'localized tool '+l+'/'+s);
}
// Each distinct phrase has original examples, local feedback, sources, reciprocal lesson links, quiz links and all language alternates.
let phrasePages=0;
for(const l of Object.keys(locales)){
 const prefix=l==='en'?'/':'/'+l+'/';
 const searchHtml=readFileSync(path.join(root,prefix,'search/index.html'),'utf8');
 const searchData=JSON.parse(searchHtml.match(/<script id="page-data" type="application\/json">(.*?)<\/script>/s)[1]);
 const escapePhrase=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 for(const topic of phraseTopics){
  const route=prefix+topic.slug+'/',html=readFileSync(path.join(root,route,'index.html'),'utf8'),copy=phraseCopy[l][topic.term];
  assert(html.includes('class="entry-reading phrase-lesson"'));
  for(const str of [copy.title,copy.meaning,copy.interpretation,copy.note,topic.example,topic.extra,copy.extraGloss,topic.question,...topic.options,copy.feedback,phraseLabels[l].reveal])assert(html.includes(escapePhrase(str)),l+' '+topic.term+' missing '+str.slice(0,35));
  assert(html.includes('<details class="comparison-answer"><summary>'));
  assert(topic.refs.every(([name,url])=>name&&html.includes(escapePhrase(url))));
  assert(searchData.entries.some(x=>x.path===route&&languageLearningAliases[l][topic.term].every(a=>x.aliases.includes(a))));
  const lesson=prefix+'guides/'+(topic.kind==='phrasal'?'phrasal-verbs-with-examples':'english-idioms-with-meanings')+'/';
  const quiz=prefix+'tools/'+(topic.kind==='phrasal'?'phrasal-verbs-quiz':'english-idioms-quiz')+'/';
  assert(html.includes('href="'+lesson+'"')&&html.includes('href="'+quiz+'"'));
  assert(readFileSync(path.join(root,lesson,'index.html'),'utf8').includes('href="'+route+'"'),l+' reciprocal phrase guide '+topic.term);
  for(const alt of Object.keys(locales))assert(html.includes('hreflang="'+alt+'" href="https://www.lexraa.com'+(alt==='en'?'/':'/'+alt+'/')+topic.slug+'/"'));
  phrasePages++;
 }
}
assert.equal(phrasePages,136);
console.log('PASS: 136 phrase reference pages; contextual examples, local self-check feedback, sources, aliases, hreflang and reciprocal learning guide links.');
// Workplace reference pages retain their English routes and have complete locale editions.
let workplacePages=0,workplaceGuidePages=0;
for(const l of Object.keys(locales)){
 const prefix=l==='en'?'/':'/'+l+'/';
 const read=slug=>readFileSync(path.join(root,prefix,slug,'index.html'),'utf8');
 const ehtml=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const searchData=JSON.parse(read('search').match(/<script id="page-data" type="application\/json">(.*?)<\/script>/s)[1]);
 for(const t of workplaceTopics){
  const route=prefix+t.slug+'/',html=read(t.slug),copy=workplaceCopy[l][t.term];
  for(const str of [copy.title,copy.meaning,copy.interpretation,copy.note,t.example,t.extra,copy.extraGloss,t.question,...t.options,copy.feedback])assert(html.includes(ehtml(str)),l+' missing workplace copy '+t.term+' '+str.slice(0,40));
  assert(html.includes('<details class="comparison-answer"><summary>'));
  assert(t.refs.every(([name,url])=>name&&html.includes(ehtml(url))));
  assert(html.includes('href="'+prefix+'guides/professional-email-phrases/"'));
  assert(searchData.entries.some(x=>x.path===route&&languageLearningAliases[l][t.term].every(a=>x.aliases.includes(a))));
  assert(read('guides/professional-email-phrases').includes('href="'+route+'"'));
  for(const alt of Object.keys(locales))assert(html.includes('hreflang="'+alt+'" href="https://www.lexraa.com'+(alt==='en'?'/':'/'+alt+'/')+t.slug+'/"'));
  workplacePages++;
 }
 for(const [slug,lines] of Object.entries(workplaceGuideModels)){
  const html=read('guides/'+slug),other=Object.keys(workplaceGuideModels).find(x=>x!==slug);
  assert(html.includes('class="entry-reading workplace-email"'));
  for(const line of lines)assert(html.includes(ehtml(line)),l+' model '+slug);
  assert(html.includes('href="'+prefix+'guides/'+other+'/"'));
  for(const alt of Object.keys(locales))assert(html.includes('hreflang="'+alt+'" href="https://www.lexraa.com'+(alt==='en'?'/':'/'+alt+'/')+'guides/'+slug+'/"'));
  workplaceGuidePages++;
 }
}
assert.equal(workplacePages,102);assert.equal(workplaceGuidePages,34);
console.log('PASS: 102 workplace reference pages and 34 email guide pages, localized examples and feedback, model emails, search aliases, sources and hreflang.');
function files(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(d=>d.isDirectory()?files(path.join(dir,d.name)):[path.join(dir,d.name)]);}
let pages=0,links=0;const failures=[];
for(const f of files(root).filter(x=>x.endsWith('/index.html')||x.endsWith('/404.html'))){
 const html=readFileSync(f,'utf8');pages++;
 for(const match of html.matchAll(/(?:href|src|action)="(\/[^"]*)"/g)){
  const pathname=match[1].split(/[?#]/,1)[0];if(!pathname||pathname.startsWith('//'))continue;
  const dest=path.extname(pathname)?path.join(root,pathname):path.join(root,pathname,'index.html');
  if(!existsSync(dest))failures.push([f,pathname]);links++;
 }
 assert(!html.includes('>undefined<'),f+' undefined text');
 assert(/<title>[^<]+<\/title>/.test(html));
 assert(html.includes('<meta name="description"'));
}
assert.deepEqual(failures,[],'Broken local links');
const report=JSON.parse(readFileSync(path.join(root,'build-report.json'),'utf8'));
assert.equal(pages,report.routes+1);
const config=JSON.parse(readFileSync('vercel.json','utf8'));
for(const {source,destination} of config.redirects){assert(!existsSync(path.join(root,source,'index.html')),source+' must not conflict with a page');assert(existsSync(path.join(root,destination,'index.html')),destination+' redirect destination exists');}
for(const f of files(root).filter(x=>x.endsWith('/index.html'))){
 const html=readFileSync(f,'utf8'), canonical=html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
 assert(canonical?.startsWith('https://www.lexraa.com/'),f+' valid canonical');
 for(const m of html.matchAll(/hreflang="([^"]+)" href="https:\/\/www\.lexraa\.com([^"]+)"/g)){
  const target=path.join(root,m[2],'index.html');assert(existsSync(target),f+' hreflang destination');
  const reciprocal=readFileSync(target,'utf8');assert(reciprocal.includes('href="'+canonical+'"'),f+' reciprocal alternate');
 }
}
const indexable=process.env.VERCEL_ENV==='production'||(!process.env.VERCEL_ENV&&process.env.LEXRAA_INDEXABLE!=='false');
const robots=readFileSync(path.join(root,'robots.txt'),'utf8');
assert.match(robots,/^User-agent: bingbot\r?\nAllow: \/\r?\n\r?\nUser-agent: \*\r?\nAllow: \/\r?\n/i,'Bingbot and all other crawlers can reach the sitemap and public URLs');
assert(!/^Disallow:\s*\S/im.test(robots),'No unexpected crawl block in robots.txt');
assert.equal(robots.includes('Sitemap: https://www.lexraa.com/sitemap.xml'),indexable);
for(const f of files(root).filter(f=>f.endsWith('.html'))){
 const html=readFileSync(f,'utf8'),isSearch=path.basename(f)==='index.html'&&path.basename(path.dirname(f))==='search',is404=path.basename(f)==='404.html';
 const expected=indexable&&!isSearch&&!is404?'index, follow':'noindex, follow';
 assert(html.includes('<meta name="robots" content="'+expected+'">'),f+' robots directive');
 const tag='https://www.googletagmanager.com/gtm.js?id=GTM-KLZT8RCT';
 assert.equal(html.split(tag).length-1,indexable?1:0,f+' Tag Manager script count');
 if(indexable){
  assert(html.indexOf(tag)<html.indexOf('</head>'),f+' Tag Manager is in the head');
  assert(html.includes("gtag('js', new Date());"),f+' Tag Manager initialization');
 }

}
const vercelHeaders=JSON.parse(readFileSync('vercel.json','utf8')).headers;
const guard=vercelHeaders.find(h=>h.headers.some(x=>x.key.toLowerCase()==='x-robots-tag'));
assert(guard?.headers.some(x=>x.value==='noindex, follow'));
const hostGuard=new RegExp(guard.has.find(x=>x.type==='host').value);
assert(hostGuard.test('lexraa.vercel.app')&&hostGuard.test('lexraa-test.vercel.app'));
assert(!hostGuard.test('lexraa.com')&&!hostGuard.test('www.lexraa.com'));
console.log('PASS: every HTML robots directive, sitemap advertisement and Vercel-only noindex safeguard configuration.');
const manifest=JSON.parse(readFileSync(path.join(root,'ad-review.json'),'utf8'));
for(const l of Object.keys(locales)){
 const prefix=l==='en'?'/':'/'+l+'/';
 for(const [term,slug] of entries.filter(e=>reviewTerms.has(e[0])&&(l==='en'||translations[l][e[0]]))){
  const rel=prefix+slug+'/';
  assert(manifest.paths.includes(rel),'review inventory '+rel);
  const html=readFileSync(path.join(root,rel,'index.html'),'utf8');
  assert(html.includes('content="review-required"'),'review metadata '+rel);
  assert(html.includes('class="usage-notice"'),'visible usage notice '+rel);
 }
 const quiz=readFileSync(path.join(root,prefix,'tools/vocabulary-quiz/index.html'),'utf8');
 const data=JSON.parse(quiz.match(/id="page-data" type="application\/json">(.*?)<\/script>/s)[1]);
 assert(data.entries.every(e=>!reviewTerms.has(e.term)),l+' quiz excludes review terms');
 const reverse=readFileSync(path.join(root,prefix,'tools/reverse-dictionary/index.html'),'utf8');
 const revData=JSON.parse(reverse.match(/id="page-data" type="application\/json">(.*?)<\/script>/s)[1]);
 assert(revData.entries.every(e=>!reviewTerms.has(e.term)),l+' reverse excludes review terms');
}
console.log('PASS', pages,'HTML pages; checked',links,'internal href/src/action links; all locale and tool data valid.');

// Verify exact historical citations, redirects, and live-only discovery directory.
const remainingAudit=JSON.parse(readFileSync('docs/ai-citation-remaining-2026-12-29.json','utf8'));
const initialAudit=JSON.parse(readFileSync('docs/ai-citation-recovery-2026-12-29.json','utf8')).lexraa.audit;
const audit=citationInventory;
const redirectConfig=JSON.parse(readFileSync('vercel.json','utf8')).redirects;
const masterSitemap=readFileSync(path.join(root,'sitemap-en.xml'),'utf8');
for(const a of audit){
 const file=path.join(root,a.path,'index.html');
 if(a.status==='page'){assert(existsSync(file),a.path);assert(masterSitemap.includes('<loc>https://www.lexraa.com'+a.path+'</loc>'));}
 else if(a.status==='redirect'){const r=redirectConfig.find(x=>x.source===a.path);assert(r?.permanent && r.destination===a.destination);assert(existsSync(path.join(root,r.destination,'index.html')));assert(!masterSitemap.includes('<loc>https://www.lexraa.com'+a.path+'</loc>'));}
 else {assert(!existsSync(file));assert(!redirectConfig.some(r=>r.source===a.path));}
}
const llms=path.join(root,'llms.txt');
assert.equal(existsSync(llms),indexable);
if(existsSync(llms)) for(const m of readFileSync(llms,'utf8').matchAll(/https:\/\/www\.lexraa\.com(\/[^) ]+)/g)){
 const f=path.join(root,m[1]);assert(existsSync(f),m[1]+' llms.txt path');
}
if(existsSync(llms)){
 const directory=readFileSync(llms,'utf8');
 for(const row of audit.filter(a=>a.status!=='deferred')){
  const target=row.destination||row.path,term=entries.find(e=>'/'+e[1]+'/'===target)?.[0];
  if(term&&!reviewTerms.has(term))assert(directory.includes('https://www.lexraa.com'+target+')'),'safe recovered reference missing from directory '+target);
 }
 assert(!directory.includes('https://www.lexraa.com/304-slang-meaning/'));
 assert(!directory.includes('https://www.lexraa.com/swass-mean-in-slang/'));
}
assert.equal(audit.length,67);
assert.equal(audit.filter(a=>a.status==='page').length,56);
assert.equal(audit.filter(a=>a.status==='deferred').length,4);
assert.equal(audit.filter(a=>a.status==='redirect').length,7);
for(const [slug,reference] of [['imao-on-tiktok','dictionary.com/culture/acronyms/imao'],['ema-meaning-slang','slang.net/meaning/ema'],['cyc-mean-in-slang','dictionary.com/browse/cyc'],['fmp-meaning-in-slang','ifma.org/credentials'],['what-does-fn-mean','support.apple.com'],['ssa-meaning','collinsdictionary.com/dictionary/english/ssa'],['bev-meaning','afdc.energy.gov/vehicles/electric'],['tldr-meaning-in-text','dictionary.cambridge.org/dictionary/english/tldr'],['what-does-qty-mean','collinsdictionary.com/dictionary/english/qty']]){
 const html=readFileSync(path.join(root,slug,'index.html'),'utf8');
 assert(html.includes(reference),slug+' reference');
}
assert.deepEqual(inventorySummary(),{identified:67,exactPages:56,redirects:7,deferred:4,historicalAppearances:189,resolvedAppearances:183});
const checkAudit=auditBuiltRoutes(root);assert.deepEqual(checkAudit.failures,[]);assert.equal(checkAudit.citationRows.length,67);assert.equal(checkAudit.publicRows.length,5);
assert.equal(normalizeLexraaPath('https://www.lexraa.com/tlc-meaning-in-text?utm_source=example#ref'),'/tlc-meaning-in-text/');
assert.throws(()=>normalizeLexraaPath('https://lexraa.com.evil.invalid/test/'));
assert.throws(()=>normalizeLexraaPath('https://lexraa.com/a%2fb/'));
const fixture={kind:'ai-citation',provider:'TEST ONLY',observedAt:'2026-12-29',url:'https://lexraa.com/tlc-meaning-in-text/',evidence:'Synthetic test; not a real observation'};
const fixtureRows=validateObservations([fixture,{...fixture,url:'https://www.lexraa.com/tlc-meaning-in-text?x=1'},{...fixture,kind:'public-search'}]);
assert.equal(fixtureRows.length,2);
assert.equal(observationSummary(fixtureRows)['ai-citation'].distinctPaths,1);
assert.equal(observationSummary(fixtureRows)['public-search'].distinctPaths,1);
assert.throws(()=>validateObservations([{...fixture,observedAt:'2026-02-30'}]));
assert.throws(()=>validateObservations([{...fixture,evidence:''}]));
console.log('PASS: all 67 historical AI citation paths, five independently observed public-search paths, exact canonical/redirect reconciliation and local evidence deduplication.');
let followupPages=0;
const escFollow=x=>x.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
for(const l of Object.keys(locales)){
 const prefix=l==='en'?'/':'/'+l+'/';
 const search=JSON.parse(readFileSync(path.join(root,prefix,'search/index.html'),'utf8').match(/id="page-data" type="application\/json">(.*?)<\/script>/s)[1]);
 for(const [term,slug] of [...followupEntries.map(e=>e.slice(0,2)),['TLC','tlc-meaning-in-text']]){
  if(l!=='en'&&!followupTranslations[l]?.[term])continue;
  const route=prefix+slug+'/',html=readFileSync(path.join(root,route,'index.html'),'utf8'),data=followupPriority[term];
  for(const [,url] of data.refs)assert(html.includes(escFollow(url)),term+' missing source '+url);
  if(l==='en'){
   for(const [example,meaning] of data.contexts){assert(html.includes(escFollow(example)));assert(html.includes(escFollow(meaning)));}
   for(const x of data.answer)assert(html.includes(escFollow(x)));
  }else for(const x of Object.values(followupTranslations[l][term]))assert(html.includes(escFollow(x)),l+' '+term);
  assert(search.entries.some(e=>e.path===route&&followupAliases[term].every(q=>e.aliases.includes(q))));
  if(reviewTerms.has(term))assert(html.includes('class="usage-notice"'));
  followupPages++;
 }
}
assert.equal(followupPages,20);
assert(!reviewTerms.has('TLC')&&reviewTerms.has('304')&&reviewTerms.has('Swass'));
assert(!readFileSync(path.join(root,'tlc-meaning-in-text/index.html'),'utf8').includes('href="/swass-mean-in-slang/"'));
console.log('PASS: 20 follow-up reference pages, neutral context examples, translated meanings, editorial references, search aliases and safe recommendations.');


// Search and topic links must lead to the real translated release pages.
for(const l of Object.keys(locales)){
 const prefix=l==='en'?'/':'/'+l+'/';
 for(const term of ['SNM','FR','CYA']){
  const e=priorityEntries.find(x=>x[0]===term);
  const html=readFileSync(path.join(root,prefix,e[1],'index.html'),'utf8');
  assert(html.includes('https://www.lexraa.com'+prefix+e[1]+'/'));
 }
 const word=readFileSync(path.join(root,prefix,'thesaurus/choose/index.html'),'utf8');
 const guide=readFileSync(path.join(root,prefix,'guides/too-many-or-to-many/index.html'),'utf8');
 assert(word.includes('href="'+prefix+'guides/too-many-or-to-many/"'),'word-to-guide link '+l);
 assert(guide.includes('href="'+prefix+'thesaurus/choose/"'),'guide-to-word link '+l);
}
console.log('PASS: new multilingual definitions, exact canonicals, and reciprocal contextual thesaurus links.');

// Dedicated comparison cluster: every topic is localized, linked, and has an accessible two-question self-check.
import {comparisonGuides,comparisonLocalGuides,comparisonLabels,comparisonAliases} from '../content/comparison-guides.mjs';
for(const l of Object.keys(locales)){
 const prefix=l==='en'?'/':'/'+l+'/';
 const gs=l==='en'?comparisonGuides:comparisonLocalGuides[l];
 assert.equal(gs.length,20);
 assert.equal(new Set(gs.map(g=>g.slug)).size,20);
 const directory=readFileSync(path.join(root,prefix,'guides/index.html'),'utf8');
 const home=readFileSync(path.join(root,prefix,'index.html'),'utf8');
 assert(directory.includes('id="confused-words"'));
 assert(directory.includes(comparisonLabels[l].category));
 assert(home.includes('href="'+prefix+'guides/#confused-words"'));
 const searchHtml=readFileSync(path.join(root,prefix,'search/index.html'),'utf8');
 const d=JSON.parse(searchHtml.match(/<script id="page-data" type="application\/json">(.*?)<\/script>/s)[1]);
 for(const g of gs){
  const route=prefix+'guides/'+g.slug+'/';
  const html=readFileSync(path.join(root,route,'index.html'),'utf8');
  assert(directory.includes('href="'+route+'"'));
  assert(html.includes('<div class="comparison-grid">'));
  assert.equal((html.match(/class="comparison-word"/g)||[]).length,2);
  assert.equal((html.match(/class="comparison-examples"/g)||[]).length,2);
  assert(html.includes('<details class="comparison-answer"><summary>'));
  assert(html.includes(comparisonLabels[l].reveal));
  assert(html.includes('href="'+prefix+'tools/grammar-practice/"'));
  assert(g.comparison.questions.length===2&&g.comparison.answers.length===2);
  assert(g.comparison.examples.every(a=>a.length===2));
  assert(g.sources.every(([name,url])=>html.includes(url)&&name));
  for(const example of g.comparison.examples.flat()){
   assert(html.includes(example.replace(/&/g,'&amp;').replace(/'/g,'&#39;').replace(/"/g,'&quot;')),g.slug+' original example rendered');
  }
  assert(d.entries.some(e=>e.path===route&&comparisonAliases[l][g.slug].every(a=>e.aliases.includes(a))));
  for(const other of gs.filter(x=>x.slug!==g.slug))assert(html.includes('href="'+prefix+'guides/'+other.slug+'/"'),l+' comparison cross-link '+other.slug);
 }
 const spelling=readFileSync(path.join(root,prefix,'guides/commonly-misspelled-english-words/index.html'),'utf8');
 for(const slug of ['input-or-imput','passerby-vs-passersby','spelled-vs-spelt','gases-or-gasses','impatient-vs-inpatient','receiver-or-reciever','ingrained-vs-engrained']){
  const route=prefix+'guides/'+slug+'/';
  const lesson=readFileSync(path.join(root,route,'index.html'),'utf8');
  assert(spelling.includes('href="'+route+'"'),l+' spelling hub backlink '+slug);
  assert(lesson.includes('href="'+prefix+'guides/commonly-misspelled-english-words/"'),l+' spelling hub link '+slug);
 }
 const quantity=readFileSync(path.join(root,prefix,'guides/too-many-or-to-many/index.html'),'utf8');
 const comparison=readFileSync(path.join(root,prefix,'guides/much-vs-many/index.html'),'utf8');
 assert(quantity.includes('href="'+prefix+'guides/much-vs-many/"'));
 assert(comparison.includes('href="'+prefix+'guides/too-many-or-to-many/"'));
}
console.log('PASS: 340 localized comparison pages, two-question disclosures, native navigation, references and reciprocal quantity/spelling hub links.');

// Conversational English: six original English lines, fully localized meanings,
// model answers, useful cross-links and matched locale alternatives for each lesson.
import {conversationGuides,conversationLocalGuides,conversationLabels,conversationAliases} from '../content/conversation-guides.mjs';
let lessonCount=0;
const htmlEsc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
for(const l of Object.keys(locales)){
 const prefix=l==='en'?'/':'/'+l+'/';
 const gs=l==='en'?conversationGuides:conversationLocalGuides[l];
 assert.equal(gs.length,4);
 const directory=readFileSync(path.join(root,prefix,'guides/index.html'),'utf8');
 const home=readFileSync(path.join(root,prefix,'index.html'),'utf8');
 assert(directory.includes('id="everyday-english"'));
 assert(home.includes('href="'+prefix+'guides/#everyday-english"'));
 const searchHtml=readFileSync(path.join(root,prefix,'search/index.html'),'utf8');
 const data=JSON.parse(searchHtml.match(/<script id="page-data" type="application\/json">(.*?)<\/script>/s)[1]);
 for(const g of gs){
  const route=prefix+'guides/'+g.slug+'/';
  const html=readFileSync(path.join(root,route,'index.html'),'utf8');
  assert(directory.includes('href="'+route+'"'));
  assert(home.includes('href="'+route+'"'));
  assert.equal((html.match(/class="conversation-line"/g)||[]).length,6);
  assert.equal((html.match(/class="conversation-english" lang="en" dir="ltr"/g)||[]).length,6);
  const q=g.conversation;
  for(const line of [...q.phrases,...q.meanings,q.usage,q.prompt])assert(html.includes(htmlEsc(line)),l+' '+g.slug+' missing bilingual content');
  assert(html.includes('<details class="comparison-answer"><summary>'+htmlEsc(conversationLabels[l].reveal)));
  assert(q.answers.length===2&&q.answers.every(a=>q.phrases.includes(a)));
  assert(html.includes('href="'+prefix+'tools/grammar-practice/"'));
  assert(g.sources.every(([name,url])=>html.includes(url)&&name));
  assert(data.entries.some(e=>e.path===route&&conversationAliases[l][g.slug].every(a=>e.aliases.includes(a))));
  for(const other of gs.filter(x=>x.slug!==g.slug))assert(html.includes('href="'+prefix+'guides/'+other.slug+'/"'));
  for(const otherSlug of q.related.filter(slug=>!gs.some(x=>x.slug===slug))){
   const file=path.join(root,prefix,'guides',otherSlug,'index.html');
   assert(existsSync(file),l+' related guide '+otherSlug);
   assert(html.includes('href="'+prefix+'guides/'+otherSlug+'/"'));
   assert(readFileSync(file,'utf8').includes('href="'+route+'"'),l+' reciprocal link '+otherSlug);
  }
  for(const alt of Object.keys(locales))assert(html.includes('hreflang="'+alt+'" href="https://www.lexraa.com'+(alt==='en'?'/':'/'+alt+'/')+'guides/'+g.slug+'/"'));
  if(l==='ar')assert(html.includes('<html lang="ar" dir="rtl">'));
  lessonCount++;
 }
}
assert.equal(lessonCount,68);
console.log('PASS: 68 conversation lessons, 408 bilingual lines, practice answers, all locale alternates and contextual reciprocal links.');

// Enriched thesaurus entries and independent alternative-expression lessons.
import {synonymKeys,synonymEnglish,synonymLocalized} from '../content/synonym-enrichment.mjs';
import {gapVocabularyKeys,gapVocabularyEnglish} from '../content/gap-vocabulary.mjs';
import {gapVocabularyLocalized} from '../content/gap-vocabulary-local.mjs';
import {expressionGuides,expressionLocalGuides,expressionLabels} from '../content/expression-guides.mjs';
import {synonymAliases,expressionAliases} from '../content/word-expression-search.mjs';
let wordPages=0,expressionPages=0;
for(const l of Object.keys(locales)){
 const prefix=l==='en'?'/':'/'+l+'/';
 const gs=l==='en'?expressionGuides:expressionLocalGuides[l];
 const enriched=l==='en'?{...synonymEnglish,...gapVocabularyEnglish}:{...synonymLocalized[l],...gapVocabularyLocalized[l]};
 assert.equal(Object.keys(enriched).length,12);
 assert.equal(gs.length,3);
 const directory=readFileSync(path.join(root,prefix,'guides/index.html'),'utf8');
 const home=readFileSync(path.join(root,prefix,'index.html'),'utf8');
 assert(directory.includes('id="alternative-expressions"'));
 assert(home.includes('href="'+prefix+'guides/#alternative-expressions"'));
 const searchHtml=readFileSync(path.join(root,prefix,'search/index.html'),'utf8');
 const data=JSON.parse(searchHtml.match(/<script id="page-data" type="application\/json">(.*?)<\/script>/s)[1]);
 for(const word of [...synonymKeys,...gapVocabularyKeys]){
  const page=prefix+'thesaurus/'+word+'/';
  const html=readFileSync(path.join(root,page,'index.html'),'utf8'), e=enriched[word];
  assert(html.includes('class="word-example-set"'));
  assert.equal((html.match(/class="synonym-example-word"/g)||[]).length,3);
  for(const line of [e.meaning,e.note,...e.examples.flatMap(x=>[x.word,x.sentence,x.gloss])])assert(html.includes(htmlEsc(line)),l+' '+word+' missing context');
  assert(e.sources.every(([name,url])=>html.includes(htmlEsc(url))&&name));
  assert(data.entries.some(x=>x.path===page&&synonymAliases[l][word].every(a=>x.aliases.includes(a))));
  for(const alt of Object.keys(locales))assert(html.includes('hreflang="'+alt+'" href="https://www.lexraa.com'+(alt==='en'?'/':'/'+alt+'/')+'thesaurus/'+word+'/"'));
  if(gapVocabularyKeys.includes(word)){
   const thesaurus=readFileSync(path.join(root,prefix,'thesaurus/index.html'),'utf8');
   assert(thesaurus.includes('href="'+page+'"'),l+' vocabulary directory link '+word);
   assert(e.synonyms.length>=3&&e.antonyms.length>=2);
   for(const value of [...e.synonyms,...e.antonyms])assert(html.includes(htmlEsc(value)),l+' '+word+' missing alternative '+value);
   assert(html.includes(htmlEsc(l==='en'?'meaning, synonyms and antonyms':locales[l].meaning)));
  }
  if(l==='ar')assert(html.includes('<html lang="ar" dir="rtl">'));
  wordPages++;
 }
 for(const g of gs){
  const page=prefix+'guides/'+g.slug+'/', html=readFileSync(path.join(root,page,'index.html'),'utf8'),q=g.expression;
  assert(directory.includes('href="'+page+'"')&&home.includes('href="'+page+'"'));
  assert.equal((html.match(/class="conversation-line"/g)||[]).length,5);
  for(const line of [...q.phrases,...q.meanings,q.usage,q.prompt,...q.answers])assert(html.includes(htmlEsc(line)),l+' '+g.slug+' missing content');
  assert(html.includes('<details class="comparison-answer"><summary>'+htmlEsc(expressionLabels[l].reveal)));
  assert(data.entries.some(x=>x.path===page&&expressionAliases[l][g.slug].every(a=>x.aliases.includes(a))));
  assert(g.sources.every(([name,url])=>html.includes(htmlEsc(url))&&name));
  for(const word of q.words){
   const other=prefix+'thesaurus/'+word+'/';
   assert(html.includes('href="'+other+'"'));
   assert(readFileSync(path.join(root,other,'index.html'),'utf8').includes('href="'+page+'"'));
  }
  for(const slug of q.related){
   const other=prefix+'guides/'+slug+'/', file=path.join(root,other,'index.html');
   if(existsSync(file)){
    assert(html.includes('href="'+other+'"'));
    assert(readFileSync(file,'utf8').includes('href="'+page+'"'),l+' '+slug+' reciprocal '+g.slug);
   }else assert(l!=='en'&&slug==='thank-you-for-letting-me-know-alternatives');
  }
  for(const alt of Object.keys(locales))assert(html.includes('hreflang="'+alt+'" href="https://www.lexraa.com'+(alt==='en'?'/':'/'+alt+'/')+'guides/'+g.slug+'/"'));
  expressionPages++;
 }
}
assert.equal(wordPages,204);assert.equal(expressionPages,51);
console.log('PASS: 204 enriched word pages and 51 expression guides; full examples, local meanings, references, alternates and reciprocal word/guide links.');

import {practiceCopy} from '../content/practice-local.mjs';
import {guides as allGuides,localGuides as allLocalGuides} from '../content/guides.mjs';
let practicePages=0,practiceQuestions=0;
for(const [l,c] of Object.entries(practiceCopy)){
 const prefix=l==='en'?'/':'/'+l+'/';
 const pages=['','tools/','guides/','tools/grammar-practice/'].map(slug=>readFileSync(path.join(root,prefix,slug,'index.html'),'utf8'));
 const sitemap=readFileSync(path.join(root,'sitemap-'+l+'.xml'),'utf8');
 const searchData=JSON.parse(readFileSync(path.join(root,prefix,'search/index.html'),'utf8').match(/<script id="page-data" type="application\/json">(.*?)<\/script>/s)[1]);
 for(const t of c.topics){
  const url=prefix+'tools/'+t.slug+'/', html=readFileSync(path.join(root,url,'index.html'),'utf8');
  assert.equal(t.questions.length,t.slug==="english-grammar-test"?20:5);assert.equal(new Set(t.questions.map(q=>q.sentence)).size,t.questions.length);if(t.lesson){assert(html.includes(htmlEsc(t.lesson)));assert(html.includes('href="'+prefix+'tools/printable-english-worksheets/"')||html.includes('href="'+prefix+'tools/printable-english-worksheets/#worksheet-'));}assert(pages.every(p=>p.includes('href="'+url+'"')),l+' hub links '+url);
  for(const q of t.questions){
   assert(q.options[q.correct]);assert.equal(q.sentence.replace('___',q.options[q.correct]),q.answer);
   for(const v of [q.sentence,q.answer,q.note])assert(html.includes(htmlEsc(v)),l+' missing '+v);
   practiceQuestions++;
  }
  assert(html.includes('class="practice-review"')&&html.includes('<noscript>'));
  assert(html.includes(t.source[1]));
  assert(sitemap.includes('<loc>https://www.lexraa.com'+url+'</loc>'));
  assert(searchData.entries.some(e=>e.path===url&&e.aliases.length>=2));
  for(const alt of Object.keys(locales))assert(html.includes('hreflang="'+alt+'" href="https://www.lexraa.com'+(alt==='en'?'/':'/'+alt+'/')+'tools/'+t.slug+'/"'));
  const gs=l==='en'?allGuides:allLocalGuides[l];
  for(const g of gs.filter(g=>t.guides.includes(g.slug))){
   const guidePath=prefix+'guides/'+g.slug+'/';
   assert(html.includes('href="'+guidePath+'"'));
   assert(readFileSync(path.join(root,guidePath,'index.html'),'utf8').includes('href="'+url+'"'),l+' missing reciprocal '+guidePath);
  }
  practicePages++;
 }
}
assert.equal(practicePages,306);assert.equal(practiceQuestions,1785);
console.log('PASS: '+practicePages+' topic pages, '+practiceQuestions+' localized explanations, static answer review, hreflang, sitemap, search and reciprocal links.');

// Every page loads content-versioned assets rather than a stale shared browser cache.
import {createHash} from 'node:crypto';
for(const file of ['style.css','navigation.js','site.js']){
 const bytes=readFileSync(path.join('assets',file));
 const expected=path.basename(file,path.extname(file))+'.'+createHash('sha256').update(bytes).digest('hex').slice(0,16)+path.extname(file);
 assert(readFileSync(path.join(root,'assets',expected)).equals(bytes));
 const page=readFileSync(path.join(root,'de/tools/english-prepositions-quiz/index.html'),'utf8');
 assert(page.includes('/assets/'+expected));
 assert(!page.includes('"/assets/'+file+'"'));
}
console.log('PASS: content-versioned CSS and JS match the exact tested source bytes.');

// Word usage lessons: full localized content, example cards, answer disclosures and reciprocal links.
import {usageGuides,usageLocalGuides,usageLabels,usageAliases} from '../content/usage-guides.mjs';
let usagePages=0,usageExamples=0,usageExercises=0;
for(const l of Object.keys(locales)){
 const prefix=l==='en'?'/':'/'+l+'/',c=usageLabels[l],gs=l==='en'?usageGuides:usageLocalGuides[l];
 const library=readFileSync(path.join(root,prefix,'guides/index.html'),'utf8'),home=readFileSync(path.join(root,prefix,'index.html'),'utf8');
 const sitemap=readFileSync(path.join(root,'sitemap-'+l+'.xml'),'utf8');
 const searchData=JSON.parse(readFileSync(path.join(root,prefix,'search/index.html'),'utf8').match(/<script id="page-data" type="application\/json">(.*?)<\/script>/s)[1]);
 assert(library.includes('id="word-usage"'));assert(home.includes('href="'+prefix+'guides/#word-usage"'));
 assert.equal(gs.length,3);
 for(const g of gs){
  const url=prefix+'guides/'+g.slug+'/',html=readFileSync(path.join(root,url,'index.html'),'utf8'),q=g.usageLesson;
  assert(library.includes('href="'+url+'"')&&home.includes('href="'+url+'"'));
  assert.equal((html.match(/class="usage-example"/g)||[]).length,6);
  for(const ex of q.examples){
   for(const v of [ex.sentence,ex.meaning,ex.formal||ex.label])assert(html.includes(htmlEsc(v)),l+' '+g.slug+' missing '+v);
   usageExamples++;
  }
  if(g.slug==='formal-vs-informal-english')assert.equal((html.match(/class="usage-register-pair"/g)||[]).length,6);
  for(const v of [q.usage,q.prompt,...q.questions,...q.answers])assert(html.includes(htmlEsc(v)),l+' '+g.slug+' missing '+v);
  assert(html.includes('<details class="comparison-answer"><summary>'+htmlEsc(c.reveal)));
  assert.equal(q.questions.length,2);usageExercises+=q.questions.length;
  for(const [_,source] of g.sources)assert(html.includes(htmlEsc(source)));
  assert(sitemap.includes('<loc>https://www.lexraa.com'+url+'</loc>'));
  assert(searchData.entries.some(x=>x.path===url&&usageAliases[l][g.slug].every(a=>x.aliases.includes(a))));
  for(const alt of Object.keys(locales))assert(html.includes('hreflang="'+alt+'" href="https://www.lexraa.com'+(alt==='en'?'/':'/'+alt+'/')+'guides/'+g.slug+'/"'));
  const relatedPaths=[...q.related.map(x=>'guides/'+x),...q.tools.map(x=>'tools/'+x),...q.words.map(w=>'thesaurus/'+w)];
  for(const slug of relatedPaths){
   const other=prefix+slug+'/',file=path.join(root,other,'index.html');
   assert(existsSync(file),l+' missing '+slug);
   assert(html.includes('href="'+other+'"'),l+' outgoing '+slug);
   assert(readFileSync(file,'utf8').includes('href="'+url+'"'),l+' reciprocal '+slug+' to '+url);
  }
  usagePages++;
 }
}
assert.equal(usagePages,51);assert.equal(usageExamples,306);assert.equal(usageExercises,102);
console.log('PASS: '+usagePages+' usage lessons, '+usageExamples+' localized example blocks, '+usageExercises+' practice prompts, answer disclosures, locale alternates and reciprocal links.');

// All new educational games and idiom reference pages are locally authored and discoverable.
import {gameSlugs,idiomGuideSlug,gameAliases} from '../content/games.mjs';
import {gameCopy} from '../content/game-local.mjs';
import {gameLevels,idioms,idiomMeanings,idiomQuestions} from '../content/game-questions.mjs';
let gamePageCount=0;
for(const l of Object.keys(locales)){
 const prefix=l==='en'?'':'/'+l,lpath=prefix+'/';
 const htmlAt=s=>readFileSync(path.join(root,lpath,s,'index.html'),'utf8');
 const searchData=JSON.parse(htmlAt('search').match(/<script id="page-data" type="application\/json">(.*?)<\/script>/s)[1]);
 const routes=[...gameSlugs.map(s=>'tools/'+s),'guides/'+idiomGuideSlug];
 for(const [i,route] of routes.entries()){
   const html=htmlAt(route),url=lpath+route+'/';
   assert(html.includes('href="https://www.lexraa.com'+url+'"'));
   assert(html.includes('hreflang="x-default" href="https://www.lexraa.com/'+route+'/"'));
   assert(htmlAt('').includes('href="'+url+'"'));
   assert(htmlAt('tools').includes('href="'+url+'"'));
   for(const alt of Object.keys(locales))assert(html.includes('hreflang="'+alt+'" href="https://www.lexraa.com'+(alt==='en'?'':'/'+alt)+'/'+route+'/"'));
   const item=searchData.entries.find(e=>e.path===url);assert(item);
   for(const a of gameAliases[l][i])assert(item.aliases.includes(a));
   if(i<3){
     const data=JSON.parse(html.match(/<script id="page-data" type="application\/json">(.*?)<\/script>/s)[1]).game;
     assert.equal(data.copy.spin,gameCopy[l].spin);
     assert(html.includes('/assets/games.'));
     if(i===1||i===2){
        assert.equal(data.levels.length,i===1?5:1);
        for(const level of data.levels){assert(level.questions.length>=8);assert(level.questions.every(q=>q.note&&q.options[q.correct]&&new Set(q.options).size===q.options.length))}
     }
   }else{
     for(const meaning of idiomMeanings[l])assert(html.includes(meaning.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;')));
     assert(htmlAt('guides').includes('href="'+url+'"'));
   }
   assert(readFileSync(path.join(root,'sitemap-'+l+'.xml'),'utf8').includes('<loc>https://www.lexraa.com'+url+'</loc>'));
   gamePageCount++;
 }
 assert.equal(gameLevels(l).length,5);
 assert.equal(idiomQuestions(l).length,8);
}
assert.equal(gamePageCount,68);
console.log('PASS: 68 game and idiom pages; locale-specific UI, feedback, search aliases, sitemap, cross-links and hreflang.');


// Historical organic/backlink recovery is tested separately from AI citations.
const recovery4Audit=JSON.parse(readFileSync('docs/historical-url-recovery-2026-12-29.json','utf8'));
assert.equal(recovery4Audit.audit.length,123);
assert.equal(recovery4Audit.audit.filter(a=>a.status==='page').length,102);
assert.equal(recovery4Audit.audit.filter(a=>a.status==='redirect').length,12);
for(const a of recovery4Audit.audit){
 const file=path.join(root,a.path,'index.html');
 if(a.status==='page')assert(existsSync(file),a.path);
 else if(a.status==='redirect'){const r=redirectConfig.find(r=>r.source===a.path);assert(r?.permanent&&r.destination===a.destination,a.path);assert(existsSync(path.join(root,r.destination,'index.html')));}
 else assert(!existsSync(file)&&!redirectConfig.some(r=>r.source===a.path),a.path);
}
for(const [slug,ref] of [['mukbang-meaning','folkency.nfm.go.kr'],['dfd-meaning-in-slang-explained','ibm.com/think/topics/data-flow-diagram'],['pml-meaning','netlingo.com/word/pml.php'],['dmy-meaning-slang','slang.net/meaning/dmy']]){
 const html=readFileSync(path.join(root,slug,'index.html'),'utf8');
 assert(html.includes(ref),slug+' has independent source');
 assert(masterSitemap.includes('<loc>https://www.lexraa.com/'+slug+'/</loc>'));
}
for(const l of Object.keys(locales)){
 for(const slug of ['mukbang-meaning','imao-on-tiktok']){
  const prefix=l==='en'?'':l+'/';
  const h=readFileSync(path.join(root,prefix,slug,'index.html'),'utf8');
  assert(h.includes('hreflang="en"')&&h.includes('hreflang="ko"'));
  assert(h.includes('rel="canonical" href="https://www.lexraa.com/'+prefix+slug+'/'));
  assert(readFileSync(path.join(root,'sitemap-'+l+'.xml'),'utf8').includes('https://www.lexraa.com/'+prefix+slug+'/'));
 }
}
assert(existsSync(path.join(root,'fr','ema-meaning-slang','index.html')));
for(const term of ['DFD','PML','DMY'])assert(reviewTerms.has(term));
console.log('PASS: 123 historical organic/backlink paths; 4 new exact routes, 33 translations, citation sources, review flags, canonicals and locale sitemaps.');
const hmRedirect=redirectConfig.find(r=>r.source==='/hm-meaning-in-text/');
assert(hmRedirect?.permanent&&hmRedirect.destination==='/hmm-meaning-in-chat/');
const hmPage=readFileSync(path.join(root,'hmm-meaning-in-chat','index.html'),'utf8');
assert(hmPage.includes('hm is an alternative spelling of hmm'));
assert(hmPage.includes('https://dictionary.cambridge.org/dictionary/english/hmm?q=Hmm'));
assert(!masterSitemap.includes('<loc>https://www.lexraa.com/hm-meaning-in-text/</loc>'));
console.log('PASS: separately discovered historical HM URL has a same-intent redirect, qualified definition and dictionary reference.');

const arabicMukbang=readFileSync(path.join(root,'ar','mukbang-meaning','index.html'),'utf8');
assert(arabicMukbang.includes('<strong lang="ar" dir="rtl">'));
const frenchEMA=readFileSync(path.join(root,'fr','ema-meaning-slang','index.html'),'utf8');
assert(frenchEMA.includes('<strong lang="fr" dir="ltr">'));
assert(frenchEMA.includes('que signifie ce sigle dans un SMS'));

// Separately discovered historic BBL and cowboy routes plus three new dictionary topics.
for(const l of Object.keys(locales)){
 const localePrefix=l==='en'?'/':'/'+l+'/';
 const searchHtml=readFileSync(path.join(root,localePrefix,'search/index.html'),'utf8');
 const searchData=JSON.parse(searchHtml.match(/id="page-data" type="application\/json">(.*?)<\/script>/s)[1]);
 for(const [term,slug] of publicRecoveryEntries){
  const route=localePrefix+slug+'/';
  const html=readFileSync(path.join(root,route,'index.html'),'utf8');
  assert(html.includes('rel="canonical" href="https://www.lexraa.com'+route+'"'));
  assert(html.includes('hreflang="en"')&&html.includes('hreflang="ko"'));
  assert(readFileSync(path.join(root,'sitemap-'+l+'.xml'),'utf8').includes('https://www.lexraa.com'+route));
  for(const [,url] of publicRecoveryRefs[term])assert(html.includes(url),term+' source in '+l);
  if(l==='en')for(const [heading] of publicRecoveryEnglish[term].sections)assert(html.includes(heading));
  else {
   assert(publicRecoveryTranslations[l][term].meaning!==publicRecoveryEntries.find(e=>e[0]===term)[4]);
   assert(searchData.entries.some(e=>e.path===route&&e.aliases.includes(publicRecoveryTranslations[l][term].title)));
  }
  assert(searchData.entries.some(e=>e.path===route&&publicRecoveryAliases[term].every(q=>e.aliases.includes(q))));
 }
 const bbl=readFileSync(path.join(root,localePrefix,'what-is-bbl-slang/index.html'),'utf8');
 assert(bbl.includes('class="usage-notice"')&&manifest.paths.includes(localePrefix+'what-is-bbl-slang/'));
 for(const t of ['BRB','TTYL']){const slug=entries.find(e=>e[0]===t)[1];assert(bbl.includes('href="'+localePrefix+slug+'/"'));}
}
const western=readFileSync(path.join(root,'cowboy-slang/index.html'),'utf8');
assert(western.includes('rel="canonical" href="https://www.lexraa.com/cowboy-slang/"'));
for(const [heading] of cowboyGuide.sections)assert(western.includes(heading));
for(const [,url] of cowboyGuide.sources)assert(western.includes(url));
assert(masterSitemap.includes('<loc>https://www.lexraa.com/cowboy-slang/</loc>'));
assert(!existsSync(path.join(root,'cranker-meaning-in-slang/index.html')));
console.log('PASS: 68 sourced text/slang entries, two exact historical paths, local titles and aliases, hreflang and BBL review flags.');

// Public search discoveries: exact historical slugs and localized regional hub navigation.
for(const l of Object.keys(locales)){
 const prefix=l==='en'?'/':'/'+l+'/';
 const slugs=['australian-slang','slang-words-meanings','cowboy-slang'];
 const directory=readFileSync(path.join(root,prefix,'guides/index.html'),'utf8');
 const searchData=JSON.parse(readFileSync(path.join(root,prefix,'search/index.html'),'utf8').match(/id="page-data" type="application\/json">(.*?)<\/script>/s)[1]);
 const sitemap=readFileSync(path.join(root,'sitemap-'+l+'.xml'),'utf8');
 for(const slug of slugs){
  const route=prefix+slug+'/';
  const html=readFileSync(path.join(root,route,'index.html'),'utf8');
  assert(html.includes('rel="canonical" href="https://www.lexraa.com'+route+'"'));
  assert(directory.includes('href="'+route+'"'));
  assert(sitemap.includes('<loc>https://www.lexraa.com'+route+'</loc>'));
  assert(searchData.entries.some(e=>e.path===route&&e.aliases.length>=3));
  for(const other of slugs.filter(x=>x!==slug))assert(html.includes('href="'+prefix+other+'/"'),l+' crosslink '+slug+' → '+other);
  for(const alt of Object.keys(locales))assert(html.includes('hreflang="'+alt+'" href="https://www.lexraa.com'+(alt==='en'?'/':'/'+alt+'/')+slug+'/"'));
 }
 assert(readFileSync(path.join(root,prefix,'australian-slang/index.html'),'utf8').includes('https://study.uq.edu.au/stories/your-aussie-slang-dictionary-talk-local'));
 assert(readFileSync(path.join(root,prefix,'slang-words-meanings/index.html'),'utf8').includes('https://dictionary.cambridge.org/dictionary/english/slang'));
}
console.log('PASS: two exact historic slang hubs, 48 localized pages, full hreflang, sitemaps, search aliases, crosslinks and source references.');

// Highest historical AI-citation appearance cohort. English context answers are
// static and visible; translations retain actual English examples and local copy.
const {citationPriority,citationPriorityAliases}=await import('../content/citation-priority.mjs');
const citationCohort=JSON.parse(readFileSync('docs/ai-citation-recovery-2026-12-29.json','utf8')).lexraa.audit.slice(0,16);
assert.equal(citationCohort.reduce((sum,row)=>sum+row.appearances,0),106);
const escapeHtml=x=>x.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
for(const a of citationCohort){
 const route=a.destination||a.path;
 const term=entries.find(e=>'/'+e[1]+'/'===route)[0],priority=citationPriority[term];
 assert(priority,term+' in priority cohort');
 const html=readFileSync(path.join(root,route,'index.html'),'utf8');
 assert(html.includes('rel="canonical" href="https://www.lexraa.com'+route+'"'));
 assert(html.includes('citation-context'));
 for(const [example,meaning] of priority.contexts){assert(html.includes(escapeHtml(example)));assert(html.includes(escapeHtml(meaning)));}
 for(const copy of priority.answer)assert(html.includes(escapeHtml(copy)));
 for(const [,url] of priority.refs)assert(html.includes(escapeHtml(url)));
 assert(html.includes('class="sources"'));
 if(reviewTerms.has(term))assert(html.includes('class="usage-notice"'));
 assert(priority.related.some(t=>{const e=entries.find(e=>e[0]===t);return e&&html.includes('href="/'+e[1]+'/"');}));
}
for(const l of Object.keys(locales)){
 const prefix=l==='en'?'/':'/'+l+'/';
 const data=JSON.parse(readFileSync(path.join(root,prefix,'search/index.html'),'utf8').match(/id="page-data" type="application\/json">(.*?)<\/script>/s)[1]);
 for(const term of ['HN','Bev','DT','NTN']){
  const slug=entries.find(e=>e[0]===term)[1],route=prefix+slug+'/';
  const html=readFileSync(path.join(root,route,'index.html'),'utf8');
  assert(html.includes('rel="canonical" href="https://www.lexraa.com'+route+'"'));
  for(const alt of Object.keys(locales))assert(html.includes('hreflang="'+alt+'" href="https://www.lexraa.com'+(alt==='en'?'/':'/'+alt+'/')+slug+'/"'));
  assert(readFileSync(path.join(root,'sitemap-'+l+'.xml'),'utf8').includes('<loc>https://www.lexraa.com'+route+'</loc>'));
  assert(data.entries.some(e=>e.path===route&&citationPriorityAliases[term].every(x=>e.aliases.includes(x))));
  if(l!=='en'){const tr=citationPriorityTranslations[l][term];for(const val of Object.values(tr))assert(html.includes(escapeHtml(val)));assert(data.entries.some(e=>e.path===route&&e.aliases.includes(tr.title)));}
  for(const [,url] of citationPriority[term].refs)assert(html.includes(escapeHtml(url)));
 }
}
console.log('PASS: 16 citation-priority entries covering 106 historical appearances, original context answers, references, review flags and 64 localized additions with search aliases, hreflang and sitemaps.');

// Remaining 43 historical URLs point to 40 distinct previously restored pages.
// New independent evidence permits STTM and Torta, without modifying the original snapshot.
const subsequent=initialAudit.slice(16).filter(a=>a.status!=='deferred');
assert.equal(subsequent.length,43);
assert.equal(subsequent.reduce((n,a)=>n+a.appearances,0),73);
const finalTargets=new Set([...subsequent.map(a=>a.destination||a.path),...remainingAudit.recovered.map(a=>a.path)]);
assert.equal(finalTargets.size,42);
for(const route of finalTargets){
 const term=entries.find(e=>'/'+e[1]+'/'===route)[0],priority=citationRemaining[term];
 assert(priority,term+' remaining cohort');
 const html=readFileSync(path.join(root,route,'index.html'),'utf8');
 assert(html.includes('rel="canonical" href="https://www.lexraa.com'+route+'"'));
 assert(html.includes('citation-context'));
 for(const [example,meaning] of priority.contexts){assert(html.includes(escapeHtml(example)),term+' example');assert(html.includes(escapeHtml(meaning)),term+' explanation');}
 for(const copy of priority.answer)assert(html.includes(escapeHtml(copy)),term+' answer');
 for(const [,url] of priority.refs)assert(html.includes(escapeHtml(url)),term+' source '+url);
 assert(html.includes('class="sources"'));
 if(reviewTerms.has(term))assert(html.includes('class="usage-notice"'));
}
assert(redirectConfig.some(r=>r.source==='/torta-slang-meaning/'&&r.destination==='/torta-meaning-slang/'&&r.permanent));
assert(reviewTerms.has('Torta')&&reviewTerms.has('DWS'));
for(const [l,terms] of Object.entries(citationRemainingTranslations)){
 const prefix='/'+l+'/';
 const data=JSON.parse(readFileSync(path.join(root,prefix,'search/index.html'),'utf8').match(/id="page-data" type="application\/json">(.*?)<\/script>/s)[1]);
 for(const [term,tr] of Object.entries(terms)){
  const slug=entries.find(e=>e[0]===term)[1],route=prefix+slug+'/';
  const html=readFileSync(path.join(root,route,'index.html'),'utf8');
  assert(html.includes('rel="canonical" href="https://www.lexraa.com'+route+'"'));
  for(const val of Object.values(tr))assert(html.includes(escapeHtml(val)),l+' translation '+term);
  for(const alt of term==='Torta'?['en','es']:Object.keys(locales))assert(html.includes('hreflang="'+alt+'" href="https://www.lexraa.com'+(alt==='en'?'/':'/'+alt+'/')+slug+'/"'));
  assert(readFileSync(path.join(root,'sitemap-'+l+'.xml'),'utf8').includes('<loc>https://www.lexraa.com'+route+'</loc>'));
  assert(data.entries.some(e=>e.path===route&&citationRemainingAliases[term].every(x=>e.aliases.includes(x))));
  for(const [,url] of citationRemaining[term].refs)assert(html.includes(escapeHtml(url)));
 }
}
console.log('PASS: 43 remaining historical citation paths, 40 improved canonical destinations, two new exact recoveries, Torta alias and 97 genuine localized additions.');

// Keep existing routes and language alternates while improving search snippets.
const {glossarySearchSnippets,bwLocaleExamples}=await import('../content/seo-metadata.mjs');
for(const [term,[previousTitle,previousDescription]] of Object.entries(glossarySearchSnippets.en)){
 const title=historicalIntentLessons.en[term]?.title||ctrContextLessons.en[term]?.title||previousTitle,description=historicalIntentLessons.en[term]?.description||ctrContextLessons.en[term]?.description||previousDescription;
 const slug=entries.find(row=>row[0]===term)[1],html=readFileSync(path.join(root,slug,'index.html'),'utf8');
 assert(html.includes('<title>'+escapeHtml(title)+' | Lexraa</title>'),term+' query-aligned title');
 assert(html.includes('<meta name="description" content="'+escapeHtml(description)+'"'),term+' query-aligned snippet');
 assert(html.includes('rel="canonical" href="https://www.lexraa.com/'+slug+'/"'),term+' canonical');
}
for(const l of Object.keys(locales).filter(l=>l!=='en')){
 const [title,example]=bwLocaleExamples[l],html=readFileSync(path.join(root,l,'bw-meaning-explained','index.html'),'utf8');
 assert(html.includes('<title>'+escapeHtml(title)+' | Lexraa</title>'),l+' BW title');
 assert(html.includes(escapeHtml(example)),l+' localized BW example');
 assert(html.includes('rel="canonical" href="https://www.lexraa.com/'+l+'/bw-meaning-explained/"'));
}
console.log('PASS: 7 English query-aligned snippets and 16 localized BW/B/W examples.');

// Search Console historical recovery: exact legacy paths, safe aliases, original
// examples, genuinely translated lessons, and ad review for profanity.
const {gscRecoveryEntries,gscRecoveryContext,gscRecoveryReviewTerms,gscRecoveryRedirects,gscRecoveryAliases}=await import('../content/gsc-historical-recovery.mjs');
assert.equal(gscRecoveryEntries.length,13);
assert.equal(Object.keys(gscRecoveryRedirects).length,15);
let gscLocalized=0;
for(const [term,slug] of gscRecoveryEntries){
 const english=readFileSync(path.join(root,slug,'index.html'),'utf8');
 assert(english.includes('class="entry-reading usage-examples"'),term+' additional examples');
 for(const [example,explanation] of gscRecoveryContext[term].examples){
  assert(english.includes(escapeHtml(example))&&english.includes(escapeHtml(explanation)),term+' original usage example');
 }
 for(const l of Object.keys(locales).filter(l=>l==='en'||gscRecoveryTranslations[l]?.[term])){
  const prefix=l==='en'?'':l+'/',url='/'+prefix+slug+'/',html=readFileSync(path.join(root,prefix,slug,'index.html'),'utf8');
  assert(html.includes('rel="canonical" href="https://www.lexraa.com'+url+'"'),url+' canonical');
  assert(html.includes('<meta name="robots" content="index, follow"'),url+' indexable');
  assert(readFileSync(path.join(root,'sitemap-'+l+'.xml'),'utf8').includes('<loc>https://www.lexraa.com'+url+'</loc>'),url+' sitemap');
  for(const [,ref] of gscRecoveryContext[term].refs)assert(html.includes(escapeHtml(ref)),url+' reference');
  if(gscRecoveryReviewTerms.includes(term)){
   assert(html.includes('name="lexraa-ad-policy" content="review-required"'),url+' review notice');
   assert(!html.includes('pagead/js/adsbygoogle.js'),url+' no AdSense tag');
  }
  if(l!=='en'){
   gscLocalized++;
   for(const copy of Object.values(gscRecoveryTranslations[l][term]))assert(html.includes(escapeHtml(copy)),url+' localized text');
   for(const other of Object.keys(locales))assert(html.includes('hreflang="'+other+'"'),url+' reciprocal alternatives');
  }
 }
}
assert.equal(gscLocalized,64);
for(const [source,destination] of Object.entries(gscRecoveryRedirects)){
 assert(redirectConfig.some(r=>r.source===source&&r.destination===destination&&r.permanent),source+' permanent redirect');
 assert(existsSync(path.join(root,destination,'index.html')),destination+' live destination');
 assert(!existsSync(path.join(root,source,'index.html')),source+' no duplicate page');
 assert(!masterSitemap.includes('<loc>https://www.lexraa.com'+source+'</loc>'),source+' redirect excluded from sitemap');
}
for(const [term,aliases] of Object.entries(gscRecoveryAliases)){
 const html=readFileSync(path.join(root,'search','index.html'),'utf8');
 const data=JSON.parse(html.match(/id="page-data" type="application\/json">(.*?)<\/script>/s)[1]);
 assert(data.entries.some(e=>e.term===term&&aliases.every(a=>e.aliases.includes(a))),term+' legacy query alias');
}
console.log('PASS: 13 historical English routes, 64 localized routes, 15 exact redirects, search aliases, references and ad-review exclusions.');

// Jan 1 Search Console historical exclusions: only equivalent, existing destinations.
const gscJanuaryRedirects = {
  "/what-faf-meaning-slang/": "/faf-meaning-in-slang/",
  "/hyd-mean-texting/": "/hyd-meaning/",
  "/asl-meaning-in-text/": "/asl-mean-in-text/",
  "/ft-in-text-the-meaning/": "/ft-mean-in-text-slang/",
  "/gg-meaning-in-slang/": "/gg-meaning/",
  "/what-does-ac-mean/": "/ac-meaning-in-text/",
  "/stop-the-cap-mean/": "/stop-the-cap-meaning/",
  "/what-does-mukbang-meaning/": "/mukbang-meaning/",
  "/what-does-opp-meaning/": "/opp-meaning/",
  "/what-does-ofc-stand-for/": "/ofc-meaning/",
  "/fs-meaning/": "/fs-meaning-in-text/",
  "/asap-mean-in-text/": "/asap-meaning/"
};
const englishSitemapForRedirects=readFileSync(path.join(root,'sitemap-en.xml'),'utf8');
for(const [source,destination] of Object.entries(gscJanuaryRedirects)){
 const matching=redirectConfig.filter(r=>r.source===source);
 assert.equal(matching.length,1,source+' a single redirect');
 assert(matching[0].permanent&&matching[0].destination===destination,source+' direct permanent redirect');
 assert(!redirectConfig.some(r=>r.source===destination),destination+' no redirect chain');
 assert(!existsSync(path.join(root,source,'index.html')),source+' no duplicate');
 const html=readFileSync(path.join(root,destination,'index.html'),'utf8');
 assert(html.includes('<link rel="canonical" href="https://www.lexraa.com'+destination+'"'),destination+' self canonical');
 assert(html.includes('<meta name="robots" content="index, follow"'),destination+' indexable');
 assert(englishSitemapForRedirects.includes('<loc>https://www.lexraa.com'+destination+'</loc>'),destination+' sitemap');
 assert(!englishSitemapForRedirects.includes('<loc>https://www.lexraa.com'+source+'</loc>'),source+' not a sitemap URL');
}
console.log('PASS: 12 historical GSC URL variants have unique direct redirects to indexable canonical pages.');

// Verified same-term historical URL variants: direct, indexable canonical pages.
const indexingRedirects=JSON.parse(readFileSync('docs/legacy-url-redirects-2027-01-01.json','utf8'));
for(const {source,destination,term} of indexingRedirects){
 const matches=redirectConfig.filter(r=>r.source===source);
 assert.equal(matches.length,1,source+' unique redirect');
 assert(matches[0].permanent&&matches[0].destination===destination,source+' permanent direct redirect');
 assert(!redirectConfig.some(r=>r.source===destination),destination+' not a redirect chain');
 assert(!existsSync(path.join(root,source,'index.html')),source+' no duplicate page');
 assert(!englishSitemapForRedirects.includes('<loc>https://www.lexraa.com'+source+'</loc>'),source+' excluded from sitemap');
 const html=readFileSync(path.join(root,destination,'index.html'),'utf8');
 assert(html.includes('<link rel="canonical" href="https://www.lexraa.com'+destination+'"'),destination+' canonical');
 assert(html.includes('<meta name="robots" content="index, follow"'),destination+' indexable');
 assert(html.includes('"@type":"DefinedTerm","name":'+JSON.stringify(term)),destination+' matching dictionary term');
 assert(englishSitemapForRedirects.includes('<loc>https://www.lexraa.com'+destination+'</loc>'),destination+' in sitemap');
}
assert.equal(new Set(indexingRedirects.map(r=>r.source)).size,indexingRedirects.length);
console.log('PASS: '+indexingRedirects.length+' additional same-term historical redirects have unique, indexable canonical destinations.');


// Jan 1 indexing recovery: original entries across all language editions.
assert.equal(legacyRecoveryEntries.length,8);
assert.equal(Object.keys(legacyRecoveryTranslations).length,16);
for(const [term,slug] of legacyRecoveryEntries){
 for(const l of Object.keys(locales)){
  const locPath="/"+(l==="en"?"":l+"/")+slug+"/";
  const html=readFileSync(path.join(root,locPath,"index.html"),"utf8");
  assert(html.includes('<link rel="canonical" href="https://www.lexraa.com'+locPath+'"'),locPath+" canonical");
  assert(html.includes('<meta name="robots" content="index, follow"'),locPath+" indexable");
  assert(html.includes('"@type":"DefinedTerm","name":'+JSON.stringify(term)),locPath+" dictionary term");
  const sitemap=readFileSync(path.join(root,"sitemap-"+l+".xml"),"utf8");
  assert(sitemap.includes("<loc>https://www.lexraa.com"+locPath+"</loc>"),locPath+" sitemap");
  for(const [,ref] of legacyRecoveryContext[term].refs)assert(html.includes(escapeHtml(ref)),locPath+" sourced");
  for(const lang of Object.keys(locales))assert(html.includes('href="https://www.lexraa.com/'+(lang==="en"?"":lang+"/")+slug+'/"'),locPath+" language "+lang);
  const data=JSON.parse(readFileSync(path.join(root,l==="en"?"":l,"search","index.html"),"utf8").match(/id="page-data" type="application\/json">(.*?)<\/script>/s)[1]);
  assert(data.entries.some(e=>e.term===term&&e.path===locPath&&legacyRecoveryAliases[term].every(a=>e.aliases.includes(a))),locPath+" search aliases");
  if(l!=="en"){
   for(const copy of Object.values(legacyRecoveryTranslations[l][term]))assert(html.includes(escapeHtml(copy)),locPath+" genuine localized content");
  }else for(const [example,explanation] of legacyRecoveryContext[term].examples){assert(html.includes(escapeHtml(example))&&html.includes(escapeHtml(explanation)),locPath+" example");}
 }
}
for(const [source,destination] of Object.entries(legacyRecoveryRedirects)){
 assert(redirectConfig.filter(r=>r.source===source).length===1&&redirectConfig.some(r=>r.source===source&&r.destination===destination&&r.permanent),source+" direct legacy redirect");
 assert(!redirectConfig.some(r=>r.source===destination),destination+" no chain");
 assert(existsSync(path.join(root,destination,"index.html"))&&!existsSync(path.join(root,source,"index.html")),source+" no duplicate");
 assert(englishSitemapForRedirects.includes("<loc>https://www.lexraa.com"+destination+"</loc>"),destination+" canonical sitemap");
 assert(!englishSitemapForRedirects.includes("<loc>https://www.lexraa.com"+source+"</loc>"),source+" no alias in sitemap");
}
console.log("PASS: 136 historical recovery entries across 17 languages, references, search aliases, hreflang and 5 permanent redirects.");

// Context recovery:  original entries across all language editions.
assert.equal(contextRecoveryEntries.length,22);
assert.equal(Object.keys(contextRecoveryTranslations).length,16);
for(const [term,slug] of contextRecoveryEntries){
 for(const l of Object.keys(locales)){
  const locPath="/"+(l==="en"?"":l+"/")+slug+"/";
  const html=readFileSync(path.join(root,locPath,"index.html"),"utf8");
  assert(html.includes('<link rel="canonical" href="https://www.lexraa.com'+locPath+'"'),locPath+" canonical");
  assert(html.includes('<meta name="robots" content="index, follow"'),locPath+" indexable");
  assert(html.includes('"@type":"DefinedTerm","name":'+JSON.stringify(term)),locPath+" dictionary term");
  const sitemap=readFileSync(path.join(root,"sitemap-"+l+".xml"),"utf8");
  assert(sitemap.includes("<loc>https://www.lexraa.com"+locPath+"</loc>"),locPath+" sitemap");
  for(const [,ref] of contextRecoveryContext[term].refs)assert(html.includes(escapeHtml(ref)),locPath+" sourced");
  for(const lang of Object.keys(locales))assert(html.includes('href="https://www.lexraa.com/'+(lang==="en"?"":lang+"/")+slug+'/"'),locPath+" language "+lang);
  const data=JSON.parse(readFileSync(path.join(root,l==="en"?"":l,"search","index.html"),"utf8").match(/id="page-data" type="application\/json">(.*?)<\/script>/s)[1]);
  assert(data.entries.some(e=>e.term===term&&e.path===locPath&&contextRecoveryAliases[term].every(a=>e.aliases.includes(a))),locPath+" search aliases");
  if(l!=="en"){
   for(const copy of Object.values(contextRecoveryTranslations[l][term]))assert(html.includes(escapeHtml(copy)),locPath+" genuine localized content");
  }else for(const [example,explanation] of contextRecoveryContext[term].examples){assert(html.includes(escapeHtml(example))&&html.includes(escapeHtml(explanation)),locPath+" example");}
 }
}
for(const [source,destination] of Object.entries(contextRecoveryRedirects)){
 assert(redirectConfig.filter(r=>r.source===source).length===1&&redirectConfig.some(r=>r.source===source&&r.destination===destination&&r.permanent),source+" direct legacy redirect");
 assert(!redirectConfig.some(r=>r.source===destination),destination+" no chain");
 assert(existsSync(path.join(root,destination,"index.html"))&&!existsSync(path.join(root,source,"index.html")),source+" no duplicate");
 assert(englishSitemapForRedirects.includes("<loc>https://www.lexraa.com"+destination+"</loc>"),destination+" canonical sitemap");
 assert(!englishSitemapForRedirects.includes("<loc>https://www.lexraa.com"+source+"</loc>"),source+" no alias in sitemap");
}
console.log("PASS: 374 context recovery entries across 17 languages, references, search aliases, hreflang and 22 permanent redirects.");

for(const l of Object.keys(locales)){
 const prefix=l==='en'?'/':'/'+l+'/';
 const html=readFileSync(path.join(root,prefix,'guides/how-to-read-texting-abbreviations/index.html'),'utf8');
 for(const [heading,paragraph] of chatGuideSections[l])assert(html.includes(escapeHtml(heading))&&html.includes(escapeHtml(paragraph)),l+' comparison guide');
 for(const term of ['GN','GM','WTM','WTW','MB','NP','IIRC','IMO']){
  const e=entries.find(e=>e[0]===term);assert(e&&html.includes(prefix+e[1]+'/'),l+' guide link '+term);
 }
 if(l!=='en'){
  const gmPath=prefix+'what-does-gm-mean-in-text/';
  const gm=readFileSync(path.join(root,gmPath,'index.html'),'utf8');
  for(const copy of Object.values(contextRecoveryTranslations[l].GM))assert(gm.includes(escapeHtml(copy)),gmPath+' localized GM');
  assert(readFileSync(path.join(root,'sitemap-'+l+'.xml'),'utf8').includes('<loc>https://www.lexraa.com'+gmPath+'</loc>'),gmPath+' sitemap');
 }
 const safety=readFileSync(path.join(root,prefix,'doxxed-meaning-in-slang/index.html'),'utf8');
 assert(safety.includes('content="review-required"')&&!safety.includes('pagead2.googlesyndication.com/pagead/js/adsbygoogle.js'),l+' Doxxed review and ad exclusion');
}
console.log('PASS: 68 localized comparison sections, guide links, and Doxxed review safeguards.');

for(const l of Object.keys(locales)){
 const prefix=l==='en'?'/':'/'+l+'/';
 const lowPath=prefix+'low-key-meaning-slang/';
 const html=readFileSync(path.join(root,lowPath,'index.html'),'utf8');
 const data=JSON.parse(readFileSync(path.join(root,prefix,'search/index.html'),'utf8').match(/id="page-data" type="application\/json">(.*?)<\/script>/s)[1]);
 assert(html.includes(escapeHtml(lwkExample))&&html.includes(escapeHtml(lwkCopy[l])),lowPath+' explicit local LWK explanation');
 assert(html.includes('https://www.dexerto.com/entertainment/what-does-lwk-mean-on-tiktok-2166231/'),lowPath+' LWK source');
 assert(data.entries.some(e=>e.path===lowPath&&contextRecoveryAliases['Low-key'].every(a=>e.aliases.includes(a))),lowPath+' LWK aliases');
}
console.log('PASS: LWK explanation, sources and search aliases on all 17 low-key editions; exact historical variants consolidated.');
