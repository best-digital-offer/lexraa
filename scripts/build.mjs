import {fragmentMappings,fragmentSections} from "../content/gsc-fragment-recovery.mjs";
import {marketPracticePaths,marketPracticeCopy} from "../content/market-practice-paths.mjs";
import {historicalIntentAliases,historicalIntentRefs,historicalIntentRevisions,sydLegacySections} from "../content/historical-intent-lessons.mjs";
import {contextRecoveryAliases} from "../content/legacy-context-recovery.mjs";
import {legacyRecoveryAliases} from "../content/legacy-indexing-recovery.mjs";
import {ctrContextAliases} from "../content/ctr-context-lessons.mjs";
import {gscRecoveryAliases} from "../content/gsc-historical-recovery.mjs";
import {homeValue} from "../content/home-value.mjs";
import {toolEditorial} from "../content/tool-editorial.mjs";
import {lookupTemplates,localeHome} from "../content/international-lookup.mjs";
import {authorityEvidence,authorityRevisions,evidenceScope} from "../content/authority-evidence.mjs";
import {qualityContext,contextNavigation,guideQualityTerms} from "../content/quality-context.mjs";
import {hubMetadata,glossarySearchSnippets,bwLocaleExamples} from "../content/seo-metadata.mjs";
import {bwLegacySections} from "../content/ctr-priority-lessons.mjs";
import {searchIntentLessons} from "../content/search-intent-lessons.mjs";
import {historicalChatSearchAliases} from "../content/historical-chat-search.mjs";
import {learningPaths,learningPathHeading} from "../content/learning-paths.mjs";
import {grammarWorksheets} from "../content/grammar-expansion.mjs";
import {worksheetHash} from "../content/worksheet-discovery.mjs";
import {citationInventory} from "./citation-audit.mjs";
import {followupPriority,followupEnglish,followupAliases} from "../content/citation-followup.mjs";
import {workplaceTopics,workplaceByTerm,workplaceRefs} from "../content/workplace-topics.mjs";
import {workplaceCopy,workplaceLabels} from "../content/workplace-local.mjs";
import {phraseTopics,phraseByTerm,phraseRefs} from "../content/phrase-expansion.mjs";
import {phraseCopy,phraseLabels} from "../content/phrase-expansion-local.mjs";
import {gapVocabularyKeys} from "../content/gap-vocabulary.mjs";
import {citationPriority as firstCitationPriority,citationPriorityAliases as firstCitationAliases} from "../content/citation-priority.mjs";
import {citationRemaining,citationRemainingAliases} from "../content/citation-remaining.mjs";
const citationPriority={...firstCitationPriority,...citationRemaining,...followupPriority};
const citationPriorityAliases={...firstCitationAliases,...citationRemainingAliases,...followupAliases};
import {publicRecoveryRefs,publicRecoveryEnglish,publicRecoveryAliases} from "../content/public-search-recovery.mjs";
import {academyPaths,academyMetadata,academySearch,academyCards,academyPage} from '../content/academy-pages.mjs';
import {studySlugs,studyMetadata,studySearch,studyCards,studyPage} from '../content/study-tools.mjs';
import {gameSlugs,idiomGuideSlug,gameMetadata,gameAliases,gamePage,idiomGuide,idiomPage} from "../content/games.mjs";
import {gameCopy} from "../content/game-local.mjs";
import {usageLabels,usageAliases} from "../content/usage-guides.mjs";
import {createHash} from 'node:crypto';
import {practiceCopy} from "../content/practice-local.mjs";
import {expressionLabels} from "../content/expression-guides.mjs";
import {synonymAliases,expressionAliases} from "../content/word-expression-search.mjs";
import {conversationLabels,conversationAliases} from "../content/conversation-guides.mjs";
import {learningEntryRefs} from "../content/language-learning-entries.mjs";
import {comparisonLabels,comparisonAliases} from "../content/comparison-guides.mjs";
import {languageLearningAliases} from "../content/language-learning-search.mjs";
import {regionalNativeRows,regionalNativeRefs} from "../content/regional-native-expansion.mjs";
import {regionalTitles,regionalGlobalRefs} from "../content/regional-titles.mjs";
import {priorityRefs} from "../content/priority-entries.mjs";
import {aiReferences,aiExtraEnglish} from "../content/ai-citation-expansion.mjs";
import {localeEntryEnhancements, researchReferences, localeResearchReferences} from "../content/seo-research-expansion.mjs";
import {mkdirSync,writeFileSync,readFileSync,rmSync,cpSync,existsSync} from 'node:fs';
import path from 'node:path';
import {entries,categories,preferred} from '../content/entries.mjs';
import {nativeEntries} from '../content/native-entries.mjs';
import {marketCopy} from '../content/market-guides.mjs';
import {recoveryReferences3} from '../content/historical-recovery-3.mjs';
import {entryReferences} from '../content/historical-expansion.mjs';
import {contextualReferences,reviewTerms,reviewLabels} from '../content/contextual-entries.mjs';
import {locales,categoryNames,toolsCopy} from '../content/locales.mjs';
import {translations} from '../content/translations.mjs';
import {toolSlugs,toolDescriptions,emojis} from '../content/tool-data.mjs';
import {guides,localGuides} from '../content/guides.mjs';
import {words,localizedWords} from '../content/thesaurus.mjs';
import {reverseCopy} from '../content/reverse-copy.mjs';
import {learningCopy,grammarQuestions,learningTools} from '../content/learning-copy.mjs';

// Version browser assets by their exact bytes, so new HTML never loads an old cached script.
const assetVersions=Object.fromEntries(['style.css','site.js','navigation.js','games.css','games.js','study.css','study.js','academy.css','academy.js'].map(name=>{
 const bytes=readFileSync(path.join('assets',name));
 const ext=path.extname(name),stem=path.basename(name,ext),hash=createHash('sha256').update(bytes).digest('hex').slice(0,16);
 return [name,{name:stem+'.'+hash+ext,bytes}];
}));
const assetUrl=name=>'/assets/'+assetVersions[name].name;
const root=path.resolve('dist'), base='https://www.lexraa.com', live=process.env.VERCEL_ENV==='production'||(!process.env.VERCEL_ENV&&process.env.LEXRAA_INDEXABLE!=='false');
const langs=Object.keys(locales), routes=new Map(), entriesByLang={}, wordsByLang={}, guideByLang={en:guides,...localGuides};
for(const l of langs)guideByLang[l]=[...guideByLang[l],idiomGuide(l)];
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const js=x=>JSON.stringify(x).replace(/</g,'\\u003c').replace(/>/g,'\\u003e').replace(/&/g,'\\u0026');
const p=(locale,slug='')=>'/'+(locale==='en'?'':locale+'/')+(slug?slug.replace(/^\/|\/$/g,'')+'/':'');
const href=(locale,slug)=>esc(p(locale,slug));
const catName=(l,c)=>categoryNames[l][categories.indexOf(c)];
const toolName=(l,i)=>toolsCopy[l][i];
const qTitle=(l,t,category)=>((l!=='en'&&marketCopy[l]?.[category])||locales[l].title).replace('{term}',t);
const guideSlug=g=>g.root?g.slug:'guides/'+g.slug;
const icons=['Aa','✦','@','↔','123','“ ”'];
const toolIcons=['Aa→','A–Z','☺','123','aA','?','≡'];
const available=(l,slug)=>routes.has(p(l,slug));
for(const l of langs){
 entriesByLang[l]=entries.flatMap(([term,slug,category,full,meaning,example,interpretation,note])=>{
 const tr=l==='en'?{meaning,interpretation,note}:translations[l]?.[term];
 return tr?[{term,slug,category,full,example,...tr,...(l==='en'?authorityRevisions[term]:{}),...(l==='en'?historicalIntentRevisions[term]:{}),reviewRequired:reviewTerms.has(term)||term==="FML",path:p(l,slug)}]:[];
 });
 entriesByLang[l].push(...(nativeEntries[l]||[]).map(e=>({...e,path:p(l,e.slug)})));
 wordsByLang[l]=words.flatMap(w=>l==='en'?[w]:localizedWords[l]?.[w.word]?[{...w,...localizedWords[l][w.word]}]:[]);
 // Register routes first; locale alternates only link to pages that exist.
 const add=(slug,type,key=null)=>routes.set(p(l,slug),{l,slug,type,key});
 add('','home'); add('dictionary','directory'); add('search','search'); add('tools','tools'); add('guides','guides'); add('thesaurus','thesaurus');
 for(const w of wordsByLang[l])add('thesaurus/'+w.word,'word',w.word);
 learningTools.forEach((slug,i)=>add('tools/'+slug,'learning-tool',i));
 practiceCopy[l].topics.forEach(topic=>add('tools/'+topic.slug,'practice-tool',topic.slug));
 add('tools/reverse-dictionary','reverse-tool');
 gameSlugs.forEach(s=>add('tools/'+s,'game',s));
 studySlugs.forEach(s=>add('tools/'+s,'study',s));
 academyPaths.forEach((s,i)=>add(s,i<4?'academy-tool':'academy-guide',i));
 for(const c of categories)if(entriesByLang[l].some(x=>x.category===c))add('dictionary/'+c,'category',c);
 for(const e of entriesByLang[l])add(e.slug,'entry',e.term);
 toolSlugs.forEach((s,i)=>add('tools/'+s,'tool',i));
 for(const g of guideByLang[l]||[])add(guideSlug(g),'guide',g.slug);
 if(l==='en') ['about','privacy','contact','editorial-policy','terms','cookies','advertising-disclosure'].forEach(s=>add(s,'info',s));
}
// Review-sensitive inventory: do not load the AdSense tag on these routes.
function needsAdReview(r){
 const list=entriesByLang[r.l]||[];
 if(r.type==='entry')return list.some(e=>e.term===r.key&&e.reviewRequired);
 if(['search','404','info'].includes(r.type))return true;
 // Index and navigation-heavy hubs, and localized utility-only screens, need an explicit editorial ad review.
 if(['directory','category','tools','guides','thesaurus'].includes(r.type))return true;
 if(r.l!=='en'&&['tool','learning-tool','reverse-tool'].includes(r.type))return true;
 if(r.type==='tool'&&(r.key===0||r.key===1))return list.some(e=>e.reviewRequired);
 if(r.type==='guide')return (guideByLang[r.l].find(g=>g.slug===r.key)?.terms||[]).some(t=>reviewTerms.has(t)||list.some(e=>e.term===t&&e.reviewRequired));
 return false;
}
const alternate=(l,slug)=>langs.filter(x=>available(x,slug));
const toAlternate=(x,slug)=>available(x,slug)?p(x,slug):p(x);
const languageLabel=(x,slug)=>locales[x].name+(available(x,slug)?'':' · '+localeHome[x]);
const canonical=(l,slug)=>base+p(l,slug);
const plain=(text)=>String(text).slice(0,155).trim();
const link=(url,label,cls='')=>'<a '+(cls?'class="'+cls+'" ':'')+'href="'+esc(url)+'">'+esc(label)+'</a>';
const brand=(l)=>'<a class="brand" href="'+p(l)+'" aria-label="Lexraa"><span class="brand-mark" aria-hidden="true">L<span>.</span></span>Lexraa</a>';
const searchForm=(l)=>'<form class="search-form" method="get" action="'+p(l,'search')+'"><input type="search" name="q" aria-label="'+esc(locales[l].search)+'" placeholder="'+esc(locales[l].placeholder)+'" required><button type="submit">'+esc(locales[l].search)+'</button></form>';
const sectionHead=(title,url,label)=>'<div class="section-head"><h2>'+esc(title)+'</h2>'+(url?link(url,label+' →','view-all'):'')+'</div>';
const entryList=(l,items)=>'<ul class="term-list">'+items.map(e=>'<li data-term="'+esc(e.term)+'" data-full="'+esc(e.full)+'" data-search="'+esc([e.term,e.full,e.meaning].join(' '))+'"><a href="'+esc(e.path)+'"><span class="term-chip" aria-hidden="true">'+esc(e.term.length>8?e.term.slice(0,4)+'…':e.term)+'</span><span><span class="term-name">'+esc(e.term)+'</span><span class="term-sub">'+esc(l==='en'?e.full:plain(e.meaning))+'</span></span><span class="term-arrow" aria-hidden="true">›</span></a></li>').join('')+'</ul>';
const learningCards=l=>learningTools.map((slug,i)=>'<a class="tool-card" href="'+p(l,'tools/'+slug)+'"><span class="tool-icon" aria-hidden="true">'+(i===0?'!?':'✓')+'</span><h3>'+esc(learningCopy[l][i===0?'checker':'grammar'])+'</h3><p>'+esc(learningCopy[l][i===0?'checkerDesc':'grammarDesc'])+'</p></a>').join('');
const practiceCards=l=>'<div class="practice-grid">'+practiceCopy[l].topics.map((t,i)=>'<a class="tool-card practice-card" href="'+p(l,'tools/'+t.slug)+'"><span class="tool-icon" aria-hidden="true">'+(['a/an','at/on','A↔B','↗','◷','-ing','have','if','can','A→P','“ ”','?','S+V','-ing','who','✓','&amp;','20'][i]||'Aa')+'</span><h3>'+esc(t.title)+'</h3><p>'+esc(t.desc)+'</p><span class="practice-length">'+esc(practiceCopy[l].length.replace('5',String(t.questions.length)))+' →</span></a>').join('')+'</div>';
const practiceSection=l=>'<section class="section" id="english-practice"><div class="wrap">'+sectionHead(practiceCopy[l].title,p(l,'tools/grammar-practice'),locales[l].more)+practiceCards(l)+'</div></section>';
const practiceLinks=(l,slug)=>practiceCopy[l].topics.filter(t=>t.guides.includes(slug)).map(t=>link(p(l,'tools/'+t.slug),t.title,'side-cta')).join('');
const practiceAliases=l=>[{term:practiceCopy[l].title,full:learningCopy[l].grammar,meaning:practiceCopy[l].desc,path:p(l,'tools/grammar-practice'),aliases:[practiceCopy[l].title,learningCopy[l].grammar,...(practiceCopy[l].aliases?.[0]||[])]},...practiceCopy[l].topics.map((t,i)=>({term:t.title,full:locales[l].tools,meaning:t.desc,path:p(l,'tools/'+t.slug),aliases:[t.title,practiceCopy.en.topics[i].title,...(practiceCopy[l].aliases?.[i+1]||[])]}))];
const toolCards=l=>'<div class="tool-grid">'+toolSlugs.map((s,i)=>'<a class="tool-card" href="'+p(l,'tools/'+s)+'"><span class="tool-icon" aria-hidden="true">'+esc(toolIcons[i])+'</span><h3>'+esc(toolName(l,i))+'</h3><p>'+esc(toolDescriptions[l][i])+'</p></a>').join('')+learningCards(l)+'<a class="tool-card" href="'+p(l,'tools/reverse-dictionary')+'"><span class="tool-icon" aria-hidden="true">?→Aa</span><h3>'+esc(reverseCopy[l].title)+'</h3><p>'+esc(reverseCopy[l].desc)+'</p></a></div>';
const gameCards=l=>'<div class="tool-grid">'+gameMetadata(l).map(([name,desc],i)=>'<a class="tool-card" href="'+p(l,'tools/'+gameSlugs[i])+'"><span class="tool-icon" aria-hidden="true">'+['◉','✦','“ ”'][i]+'</span><h3>'+esc(name)+'</h3><p>'+esc(desc)+'</p></a>').join('')+'</div>';
const gameSection=l=>'<section class="section" id="learning-games"><div class="wrap">'+sectionHead(gameCopy[l].section,p(l,'tools')+'#learning-games',locales[l].more)+gameCards(l)+studyCards(l,{esc,p})+academyCards(l,{esc,p})+guideCards(l,[idiomGuide(l)])+'</div></section>';
const gameSearch=l=>gameMetadata(l).map(([term,meaning],i)=>({term,meaning,full:gameCopy[l].section,path:p(l,'tools/'+gameSlugs[i]),aliases:[...gameAliases[l][i],...gameAliases.en[i]]}));
const guideCards=(l,gs)=>'<div class="guide-grid">'+gs.map(g=>'<a class="guide-card" href="'+p(l,guideSlug(g))+'"><h3>'+esc(g.title)+'</h3><p>'+esc(g.desc)+'</p><small>'+esc(locales[l].more)+' →</small></a>').join('')+'</div>';
const crumbs=(l,items)=>{
 const trail=[['Lexraa',p(l)],...items];
 const schema={"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:trail.map(([name,url],i)=>({"@type":"ListItem",position:i+1,name,...(url?{item:base+url}:{})}))};
 return '<nav class="breadcrumb" aria-label="'+esc(locales[l].dictionary)+'">'+link(p(l),'Lexraa')+items.map(([label,url])=>'<span aria-hidden="true">›</span>'+(url?link(url,label):'<span aria-current="page">'+esc(label)+'</span>')).join('')+'</nav><script type="application/ld+json">'+js(schema)+'</script>';
};
const localeLinks=(l,slug)=>'<div class="language-links">'+alternate(l,slug).map(x=>x===l?'<span aria-current="true">'+esc(locales[x].name)+'</span>':link(p(x,slug),locales[x].name)).join('')+'</div>';
function marketGuidePractice(l,key,body){
 const plan=marketPracticePaths[key],copy=marketPracticeCopy[l];
 if(!plan)return body;
 const rows=plan.targets.map(target=>{
  const [slug,fragment]=target.split('#'),url=p(l,slug)+(fragment?'#'+fragment:'');
  const guide=guideByLang[l].find(g=>guideSlug(g)===slug);
  const practice=practiceCopy[l].topics.find(t=>'tools/'+t.slug===slug);
  const studyIndex=studySlugs.findIndex(s=>'tools/'+s===slug),academyIndex=academyPaths.indexOf(slug);
  const label=guide?.title||practice?.title||(studyIndex>=0?studyMetadata(l)[studyIndex][0]:null)||(academyIndex>=0?academyMetadata(l)[academyIndex][0]:null)||(slug==='tools/punctuation-checker'?learningCopy[l].checker:null);
  if(!available(l,slug)||!label)throw Error('Invalid market practice destination: '+l+' '+target);
  return body.includes('href="'+esc(url)+'"')?'':'<li>'+link(url,label)+'</li>';
 }).filter(Boolean);
 if(!body.includes('<article class="article">')||!body.includes('</article>'))throw Error('Missing guide article: '+l+' '+key);
 const section='<section class="entry-reading market-practice-path"><h2>'+esc(copy.heading)+'</h2><p>'+esc(copy.tasks[key])+'</p><div class="context-box"><blockquote lang="en" dir="ltr">'+esc(plan.example)+'</blockquote></div>'+(rows.length?'<ul>'+rows.join('')+'</ul>':'')+'</section>';
 return body.replace('</article>',section+'</article>');
}
function shell(r,title,desc,body,structured=[],data={}){
 const {l,slug,type}=r,t=locales[l],url=canonical(l,slug),alt=alternate(l,slug);
 if(type==="guide"&&marketPracticePaths[r.key])body=marketGuidePractice(l,r.key,body);
 const dir=l==='ar'?'rtl':'ltr';
 const group=type==='home'?'':type==='search'?'search':type==='entry'||type==='directory'||type==='category'?'dictionary':type==='tool'||type==='learning-tool'||type==='practice-tool'||type==='reverse-tool'||type==='game'||type==='study'||type==='academy-tool'||type==='tools'?'tools':type==='word'||type==='thesaurus'?'thesaurus':type==='guide'||type==='academy-guide'||type==='guides'?'guides':'';
 const nav=[['dictionary',t.dictionary],['thesaurus',learningCopy[l].thesaurus],['tools',t.tools],['guides',t.guides],['search',t.search]].map(([s,label])=>'<a href="'+p(l,s)+'"'+(group===s?' aria-current="page"':'')+'>'+esc(label)+'</a>').join('');
 // Give hub pages distinct descriptions and keep complete source wording for entries.
 const copy=hubMetadata[l];
 if(type==='directory')desc=copy[0];
 if(type==='category'){
  const terms=entriesByLang[l].filter(e=>e.category===r.key).slice(0,3).map(e=>e.term).join(', ');
  desc=copy[1].replace('{category}',title).replace('{terms}',terms);
  title=t.dictionary+' — '+title;
 }
 if(type==='search')desc=copy[2];
 if(type==='guides'){desc=copy[3];if(l==='fr')title='Guides de langue anglaise';}
 if(type==='guide'&&r.key===idiomGuideSlug)desc=copy[4];
 if(l==='pt'&&slug==='imy-meaning-in-text')title='IMY: o que significa I miss you';
 if(l==='fil'&&['daily-vocabulary-challenge','english-conditionals-exercises','vocabulary-flashcards','grammar-practice','sentence-correction-exercises','slang-decoder','case-converter','text-cleaner','spelling-quiz','vocabulary-quiz'].some(s=>slug==='tools/'+s))title+=' — sa Filipino';
 const fullTitle=title+' | Lexraa',metaDesc=String(desc).replace(/\s+/gu,' ').trim();
 // Static articles need only the navigation script, not repeated translated tool UI data.
 const interactive=Boolean(Object.keys(data).length||['directory','category','thesaurus'].includes(type));
 const pagePayload=interactive?{ui:{...t,queryTitles:[marketCopy[l].text,marketCopy[l].social,marketCopy[l].gaming,...lookupTemplates[l]]},toolCopy:toolsCopy[l],...data}:{};

 const gameStyle=type==='game'||(type==='guide'&&slug==='guides/'+idiomGuideSlug);
 const noIndex=!live||type==='search'||type==='404';
 // Google Tag Manager is installed on all live pages, not preview deployments.
 const googleTag=live?`<!-- Google Tag Manager -->
<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-KLZT8RCT"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
</script>
<!-- End Google Tag Manager -->`:'';

 // Install the supplied publisher tag only on live pages outside the ad-review inventory.
 const adSenseTag=live&&!needsAdReview(r)?'<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1891499156174839" crossorigin="anonymous"></script>':'';
 // EdTechDir publisher-domain proof, restricted to the production canonical homepage.
 const edTechVerification=live&&l==='en'&&type==='home'?'<meta name="edtechdir-verification" content="edtechdir-58e48dc035dd6f4851ca919cc4bd0e4131d2">':'';
 const schema=[{"@context":"https://schema.org","@type":"WebSite",name:"Lexraa",url:base,inLanguage:l},...structured];
 const content='<!doctype html><html lang="'+l+'" dir="'+dir+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#102c30"><title>'+esc(fullTitle)+'</title><meta name="description" content="'+esc(metaDesc)+'"><link rel="canonical" href="'+url+'"><meta name="robots" content="'+(noIndex?'noindex, follow':'index, follow')+'"><meta property="og:title" content="'+esc(fullTitle)+'"><meta property="og:description" content="'+esc(metaDesc)+'"><meta property="og:url" content="'+url+'"><meta property="og:type" content="'+(type==='entry'||type==='guide'||type==='academy-guide'?'article':'website')+'"><meta property="og:site_name" content="Lexraa"><link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="'+assetUrl('style.css')+'">'+(gameStyle?'<link rel="stylesheet" href="'+assetUrl('games.css')+'">':'')+(type==='study'?'<link rel="stylesheet" href="'+assetUrl('study.css')+'">':'')+((type==='academy-tool'||type==='academy-guide')?'<link rel="stylesheet" href="'+assetUrl('academy.css')+'">':'')+alt.map(x=>'<link rel="alternate" hreflang="'+x+'" href="'+canonical(x,slug)+'">').join('')+(alt.includes('en')?'<link rel="alternate" hreflang="x-default" href="'+canonical('en',slug)+'">':'')+'<meta name="lexraa-ad-policy" content="'+(needsAdReview(r)?'review-required':'unreviewed')+'"><script type="application/ld+json">'+js(schema)+'</script>'+edTechVerification+googleTag+adSenseTag+'</head><body><a class="skip" href="#main">'+esc(t.browse)+'</a><header><div class="wrap head">'+brand(l)+'<nav class="topnav" id="topnav" aria-label="'+esc(t.dictionary)+'">'+nav+'</nav><div class="header-right"><label for="language-select" class="skip">'+esc(t.language)+'</label><select id="language-select" class="lang" aria-label="'+esc(t.language)+'">'+langs.map(x=>'<option value="'+esc(toAlternate(x,slug))+'"'+(x===l?' selected':'')+'>'+esc(languageLabel(x,slug))+'</option>').join('')+'</select><button class="menu-toggle" type="button" aria-controls="topnav" aria-expanded="false" aria-label="'+esc(t.categories)+'">☰</button></div></div></header><main id="main">'+body+'</main><footer class="site-footer"><div class="wrap"><div class="footer-row"><div>'+brand(l)+'<p>'+esc(t.footer)+'</p></div><div><h2>'+esc(t.dictionary)+'</h2><div class="footer-links">'+link(p(l,'dictionary'),t.all)+link(p(l,'thesaurus'),learningCopy[l].thesaurus)+link(p(l,'tools'),t.tools)+link(p(l,'guides'),t.guides)+'</div></div><div><h2>Lexraa</h2><div class="footer-links">'+link('/about/',t.about+(l==='en'?'':' (EN)'))+link('/privacy/',t.privacy+(l==='en'?'':' (EN)'))+link('/contact/',t.contact+(l==='en'?'':' (EN)'))+link('mailto:support@lexraa.com','support@lexraa.com','footer-email')+link('/terms/','Terms'+(l==='en'?'':' (EN)'))+link('/cookies/','Cookies'+(l==='en'?'':' (EN)'))+link('/advertising-disclosure/','Advertising disclosure'+(l==='en'?'':' (EN)'))+link(p(l)+'#home-faq',homeValue[l].title)+'</div></div></div><div class="footer-langs" aria-label="'+esc(t.language)+'">'+langs.map(x=>link(toAlternate(x,slug),languageLabel(x,slug))).join('')+'</div><div class="foot-bottom"><span>© 2026 Lexraa • NN Digitals</span>'+link('/editorial-policy/','Editorial policy (EN)')+'</div></div></footer><script id="page-data" type="application/json">'+js(pagePayload)+'</script><script src="'+assetUrl('navigation.js')+'" defer></script>'+(interactive?'<script src="'+assetUrl('site.js')+'" defer></script>':'')+(type==='game'?'<script src="'+assetUrl('games.js')+'" defer></script>':'')+(type==='study'?'<script src="'+assetUrl('study.js')+'" defer></script>':'')+(type==='academy-tool'?'<script src="'+assetUrl('academy.js')+'" defer></script>':'')+'</body></html>';
 return content;
}
function headerPage(l,title,desc,items){return '<section class="page-head"><div class="wrap">'+crumbs(l,items)+'<h1>'+esc(title)+'</h1><p>'+esc(desc)+'</p></div></section>'}
function relatedSide(l,items){const t=locales[l];return '<aside class="side"><h2>'+esc(t.related)+'</h2>'+items.map(x=>'<a href="'+x.path+'">'+esc(x.term)+' <small>'+esc(x.full)+'</small></a>').join('')+'<a class="side-cta" href="'+p(l,'tools/slang-decoder')+'">'+esc(toolName(l,0))+' →</a></aside>'}
function categoryCards(l,list){return '<div class="category-grid">'+categories.filter(c=>list.some(e=>e.category===c)).map(c=>'<a href="'+p(l,'dictionary/'+c)+'" class="category-card"><span class="cat-icon" aria-hidden="true">'+esc(icons[categories.indexOf(c)])+'</span><span>'+esc(catName(l,c))+'<small>'+list.filter(e=>e.category===c).length+' '+esc(locales[l].all)+'</small></span><span class="term-arrow" aria-hidden="true">›</span></a>').join('')+'</div>'}
const wordSearch=l=>wordsByLang[l].map(w=>({term:w.word,full:learningCopy[l].synonyms+': '+w.synonyms.join(', '),meaning:w.meaning,path:p(l,'thesaurus/'+w.word),search:w.antonyms.join(' ')+' '+w.note+' '+learningCopy[l].title,aliases:synonymAliases[l]?.[w.word]||languageLearningAliases[l]?.[w.word]}));
const guideSearch=l=>guideByLang[l].map(g=>({term:g.title,full:g.market?marketCopy[l].heading:locales[l].guides,meaning:g.desc,path:p(l,guideSlug(g)),search:g.market?g.sections.map(x=>x.join(' ')).join(' '):[...g.sections.map(([h])=>h),...g.terms].join(' '),aliases:g.aliases|| (g.idiomLesson?[...gameAliases[l][3],...gameAliases.en[3]]:usageAliases[l]?.[g.slug]||expressionAliases[l]?.[g.slug]||conversationAliases[l]?.[g.slug]||comparisonAliases[l]?.[g.slug]||languageLearningAliases[l]?.[g.slug])}));
const entryEnhancement=(l,e)=>e.native&&e.sections?{sections:e.sections,title:e.title}:localeEntryEnhancements[l]?.[e.term]||(l==='en'?(followupEnglish[e.term]||publicRecoveryEnglish[e.term]||aiExtraEnglish[e.term]):null)||{};
const entryTitle=(l,e,enh=entryEnhancement(l,e))=>enh.title||workplaceCopy[l]?.[e.term]?.title||phraseCopy[l]?.[e.term]?.title||e.title||regionalTitles[l]?.[e.term]||qTitle(l,e.term,e.category);
const pageData=(l,safe=false)=>({entries:entriesByLang[l].filter(e=>!safe||(!e.reviewRequired&&!reviewTerms.has(e.term))).map(e=>{
 const {term,full,meaning,path,title}=e;
 if(e.native&&e.sources)return {term,full,meaning,path,aliases:[...new Set([...(e.aliases||[]),entryTitle(l,e)])]};
 const previous=publicRecoveryAliases[term]?[...publicRecoveryAliases[term],...(title?[title]:[])]:term==="Hmm"&&l==="en"?["hm","hm meaning in text","hmm meaning in chat","hm vs hmm","hmm meaning in text"]:citationPriorityAliases[term]?[...citationPriorityAliases[term],...(title?[title]:[]),...(languageLearningAliases[l]?.[term]||[])]:languageLearningAliases[l]?.[term]||[];
 return {term,full,meaning,path,aliases:[...new Set([...previous,...(gscRecoveryAliases[term]||[]),...(legacyRecoveryAliases[term]||[]),...(contextRecoveryAliases[term]||[]),...(ctrContextAliases[l]?.[term]||[]),...(historicalIntentAliases[l]?.[term]||[]),...(searchIntentLessons[l]?.[term]?.title?[searchIntentLessons[l][term].title]:[]),...(historicalChatSearchAliases[l]?.[term]||[]),entryTitle(l,e)])]};
})});

function homeLesson(l){
 const c=homeValue[l],t=locales[l];
 return '<section class="section home-lesson" id="how-to-use"><div class="wrap"><h2>'+esc(c.learnTitle)+'</h2><p class="home-intro">'+esc(c.intro)+'</p><div class="home-step-grid">'+c.steps.map(([title,desc])=>'<article class="home-step"><h3>'+esc(title)+'</h3><p>'+esc(desc)+'</p></article>').join('')+'</div><div class="home-cta">'+link(p(l,'dictionary'),t.dictionary,'btn primary')+link(p(l,'tools/grammar-practice'),learningCopy[l].grammar,'btn')+link('#home-faq',c.title,'btn')+'</div></div></section>';
}
function faqLinkLabel(l,slug){
 if(slug==='dictionary')return locales[l].dictionary;
 if(slug==='tools')return locales[l].tools;
 if(slug==='tools/grammar-practice')return learningCopy[l].grammar;
 if(slug==='privacy')return locales[l].privacy+(l==='en'?'':' (EN)');
 if(slug==='contact')return locales[l].contact+(l==='en'?'':' (EN)');
 if(slug==='tools/slang-decoder')return toolsCopy[l][0];
 if(slug==='tools/picker-wheel')return gameMetadata(l)[0][0];
 return locales[l].more+' →';
}
function homeFAQ(l){
 const c=homeValue[l],t=locales[l];
 return '<section class="section home-faq" id="home-faq" aria-labelledby="home-faq-title"><div class="wrap"><div class="narrow"><h2 id="home-faq-title">'+esc(c.title)+'</h2><div id="home-faq-controls" class="faq-controls" hidden><label for="home-faq-search">'+esc(c.search)+'</label><div class="faq-search-row"><input type="search" id="home-faq-search" placeholder="'+esc(c.search)+'" autocomplete="off" aria-controls="home-faq-list"><button type="button" class="btn" id="home-faq-clear">'+esc(t.clear)+'</button></div><p id="home-faq-count" class="local-note" aria-live="polite">'+c.faq.length+' / '+c.faq.length+'</p></div><p id="home-faq-empty" class="empty" role="status" hidden>'+esc(c.empty)+'</p><div id="home-faq-list">'+c.faq.map(({q,a,slug},i)=>{const url=available(l,slug)?p(l,slug):p('en',slug);return '<details class="faq-item" id="faq-'+(i+1)+'"><summary>'+esc(q)+'</summary><div class="faq-answer"><p>'+esc(a)+'</p>'+link(url,faqLinkLabel(l,slug),'faq-link')+'</div></details>';}).join('')+'</div></div></div></section>';
}
function editorialToolSection(l,slug){
 if(l!=='en'||!toolEditorial[slug])return '';
 return '<section class="section tool-editorial"><div class="wrap narrow">'+toolEditorial[slug].map(([h,b])=>'<h2>'+esc(h)+'</h2><p>'+esc(b)+'</p>').join('')+'</div></section>';
}
function home(r){
const {l}=r,t=locales[l],list=entriesByLang[l], e=list.find(x=>x.term==='TLDR'&&!x.reviewRequired)||list.find(x=>!x.reviewRequired),popular=(l==='en'?preferred:['POV','GOAT','NPC','DM','FYP','TBH','ASAP','OOTD','GRWM',...preferred]).flatMap(term=>list.filter(x=>x.term===term&&!x.reviewRequired)).slice(0,9);
const hero='<section class="hero"><div class="wrap"><div><h1>'+esc(t.tagline)+'</h1><p>'+esc(t.intro)+'</p>'+searchForm(l)+'<div class="quick"><span>'+esc(t.popular)+'</span>'+(l==='en'?['JS','BW','TTYL','ISTG','WBU','TYT']:['POV','DM','GOAT','FYP',...(nativeEntries[l]||[]).map(e=>e.term)]).map(x=>list.find(e=>e.term===x&&!e.reviewRequired)).filter(Boolean).map(x=>link(x.path,x.term)).join('')+'</div></div><div class="entry-preview"><div class="overline">'+esc(t.dictionary)+'</div><div class="preview-term">'+esc(e.term)+'</div><div class="preview-full">'+esc(e.full)+'</div><p>'+esc(e.meaning)+'</p><div class="preview-chat"><span class="bubble" lang="en" dir="ltr">“'+esc(e.example)+'”</span></div>'+link(e.path,qTitle(l,e.term)+' →','preview-link')+'</div></div></section>';
const body=hero+homeLesson(l)+'<section class="section"><div class="wrap">'+sectionHead(t.popular,p(l,'dictionary'),t.more)+entryList(l,popular)+'</div></section><section class="section"><div class="wrap">'+sectionHead(t.categories,p(l,'dictionary'),t.more)+categoryCards(l,list)+'</div></section><section class="section"><div class="wrap">'+sectionHead(learningCopy[l].title,p(l,'thesaurus'),t.more)+wordCards(l,wordsByLang[l].slice(0,6))+'</div></section><section class="section"><div class="wrap">'+sectionHead(t.tools,p(l,'tools'),t.more)+toolCards(l)+'</div></section>'+gameSection(l)+practiceSection(l)+'<section class="section"><div class="wrap">' +sectionHead(t.guides,p(l,'guides'),t.more)+guideCards(l,[...guideByLang[l].filter(g=>g.market).slice(0,1),...guideByLang[l].filter(g=>['phrasal-verbs-with-examples','borrow-vs-lend','english-messages-making-plans'].includes(g.slug)).sort((a,b)=>Number(a.slug==='english-messages-making-plans')-Number(b.slug==='english-messages-making-plans'))])+'</div></section><section class="section"><div class="wrap">'+sectionHead(comparisonLabels[l].category,p(l,'guides')+'#confused-words',t.more)+guideCards(l,guideByLang[l].filter(g=>['say-vs-tell','since-vs-for','much-vs-many'].includes(g.slug)))+'</div></section>'+'<section class="section"><div class="wrap">'+sectionHead(conversationLabels[l].category,p(l,'guides')+'#everyday-english',t.more)+guideCards(l,guideByLang[l].filter(g=>g.conversation))+'</div></section>'+'<section class="section"><div class="wrap">'+sectionHead(expressionLabels[l].category,p(l,'guides')+'#alternative-expressions',t.more)+guideCards(l,guideByLang[l].filter(g=>g.expression))+'</div></section>'+'<section class="section"><div class="wrap">'+sectionHead(usageLabels[l].category,p(l,'guides')+'#word-usage',t.more)+guideCards(l,guideByLang[l].filter(g=>g.usageLesson))+'</div></section>';
return shell(r,t.tagline,t.intro,body+homeFAQ(l));
}
function directory(r){
 const {l,key}=r,t=locales[l],list=entriesByLang[l].filter(x=>!key||x.category===key).sort((a,b)=>a.term.localeCompare(b.term,l,{sensitivity:'base'})),letters=[...Array.from({length:26},(_,i)=>String.fromCharCode(65+i)),'0-9'],groupKey=x=>/^\d/.test(x.term)?'0-9':x.term[0].toUpperCase(),groups=list.reduce((a,x)=>{(a[groupKey(x)]??=[]).push(x);return a;},{});
 const title=key?catName(l,key):t.dictionary;
 const alphabet='<nav class="alphabet" aria-label="'+esc(t.dictionary)+'">'+[...letters,...Object.keys(groups).filter(x=>!letters.includes(x))].map(x=>groups[x]?link('#letter-'+x,x):'<span>'+x+'</span>').join('')+'</nav>';
 const listHtml=Object.entries(groups).map(([letter,items])=>'<section class="letter-section" id="letter-'+esc(letter)+'"><h2>'+esc(letter)+'</h2>'+entryList(l,items)+'</section>').join('');
 return shell(r,title,t.intro,headerPage(l,title,t.intro,[[t.dictionary,key?p(l,'dictionary'):null],...(key?[[title,null]]:[])])+'<section class="section"><div class="wrap"><div class="directory-tools">'+link(p(l,'dictionary'),t.all)+categories.filter(c=>entriesByLang[l].some(x=>x.category===c)).map(c=>link(p(l,'dictionary/'+c),catName(l,c))).join('')+'</div><div class="directory-search"><label class="skip" for="directory-filter">'+esc(t.search)+'</label><input type="search" id="directory-filter" placeholder="'+esc(t.placeholder)+'"></div>'+alphabet+'<p id="empty-directory" class="empty" hidden>'+esc(t.empty)+'</p>'+listHtml+'</div></section>');
}
const clusters=[
['Give up','Put off','Turn down','Look after','Figure out','Run out of'],
['BBL','BB','BRB','TTYL','AFK','GTG'],
['JP','JK','LOL','JS','XD'],
['Feral','Tweaking','Rizz','Brainrot','Based','Noob'],
['POV','FYP','GRWM','OOTD','NPC','GOAT','Rizz','DM','GC','OP'],
['ASAP','FYI','ICYMI','ETA','TBD','Keep me posted','Please find attached'],
['TMI','TBH','IMHO','WDYM','IKR','X','RD','THT','MK'],
['JS','TBH','IMHO','ISTG','STG','No cap','Based','LOL'],
['YH','MK','Bet','IGHT','FS','OFC','NTY','NVM','IDC'],
['WBU','WYD','WYA','WYT','HBY','WBY','HYD','HY','NM','NTM','NTN'],
['BRB','TTYL','AFK','GTG','TYT','LMK','HMB','HMU','DTTM'],
['OP','Moots','POV','TBT','TBR','DM','AMA','DNI','IG','OWO','OTP','WYLL'],
['QTY','ETA','FYI','TBD','TOC','COI','DLT','CM','MMS','Thank you for the update','Sorry for the inconvenience','Thank you for your concern'],
['Rizz','FOMO','GOAT','JIT','Nepo baby','Yellow flag','Low-key','My Roman Empire','Looksmaxxing','Sigma meme','Feening'],
['OP','Noob','AFK','YTP','GOAT'],
['NFS','WTV','DW','BTW','NVM','OTW','TYSM','IMY'],
['OG','OOMF','Brainrot','Drip','Chat','POV','Rizz','Sus'],
['OC','PSA','FYP','DM','NGL','Chat'],
['I wish you the best','If time permits','Token of appreciation','I appreciate it','Keep me posted'],
['Gabut','YTTA','CMIIW','NT','Worth it','Effort','Chill','Random','FOMO'],
['Mukbang','POV','FYP','OOTD','GRWM','ASMR','DM'],
['DFD','DMY','QTY','FYI','TBD','ETA'],
['PML','LOL','LMAO','XD','JK'],
['IMAO','IMHO','TBH','LOL','LMAO','TLDR'],
['EMA','DM','FYI','MMS','QTY','SSA','FMP'],
['CYC','DM','GC','FN','OP','AFK'],
['TLDR','PPL','IDK','FYI','TBH','JK','IMHO'],
['ION','IDK','NVM','YW','MBN','GTS'],
['HYB','HRU','HBY','WBU','WYD','YW'],
['SNM','FR','MHM','YW','MK','IGHT'],
['JW','WBU','WDYM','HRU','IDK'],
['CYA','TTYL','GTG','BRB','ILY'],
['XD','LOL','LMAO','JK','Sending me'],
['BO5','AFK','OP','Noob','NPC'],
['SB','PU','CFS','JSP','DM','IG','GC','GTS'],
['SFW','NSFW','DNI','WYLL','ASL','WYA','OTP','DM'],
['NTR','MILF','FUPA','Body count','DP','DSL','Smexy','NSFW'],
['Foid','Thot','JFC','FYM','STFU','Looksmaxxing'],
['Keep me posted','On the same page','Touch base','I appreciate it','Thank you for the update','Break the ice','Take your time','Please find attached','For your reference','I look forward to hearing from you','At your earliest convenience'],
['Give up','Put off','Get the hang of it','Call it a day','Break the ice','Spill the beans'],
['Under the weather','A piece of cake','Once in a blue moon','Hit the nail on the head','Spill the beans','The ball is in your court','Call it a day','Get the hang of it']
];
function relatedTerms(list,e) {
 if(!e.reviewRequired)list=list.filter(x=>!x.reviewRequired);
 const explicit=[...(contextNavigation[e.term]?.terms||[]),...(citationPriority[e.term]?.related||[]),...clusters.filter(c=>c.includes(e.term)).flat(),...Object.keys(citationPriority).filter(t=>citationPriority[t].related.includes(e.term))].filter(x=>x!==e.term);
 const named=[...new Set(explicit)].map(term=>list.find(x=>x.term===term)).filter(Boolean);
 const remainder=[...(e.native?list.filter(x=>x.native):[]),...list.filter(x=>x.category===e.category),...list].filter(x=>x.term!==e.term&&!named.some(y=>y.term===x.term));
 return [...named,...new Map(remainder.map(x=>[x.term,x])).values()].slice(0,7);
}
function sourceBlock(sources,locale='en'){
 if(!sources?.length)return '';
 return '<div class="sources"><p><strong>'+esc(marketCopy[locale].refs)+'</strong></p><ul>'+sources.map(([name,url])=>'<li>'+link(url,name)+'</li>').join('')+'</ul></div>';
}
function idiomEntryLink(l,slug){return idiomGuide(l).terms.some(term=>entriesByLang[l].some(e=>e.slug===slug&&e.term===term))?'<p>'+link(p(l,'guides/'+idiomGuideSlug),gameCopy[l].idiomTitle,'side-cta')+'</p>':'';}
// Use only published same-language destination titles. Skip links already
// in the article's curated related-guide list or its phrase-practice CTA.
function entryLearningPath(l,e,alreadyLinked){
 if(e.reviewRequired||!learningPaths[e.term])return '';
 const targets=learningPaths[e.term].filter(slug=>!alreadyLinked.has(slug));
 const items=targets.map(slug=>{
  const guide=guideByLang[l].find(g=>guideSlug(g)===slug);
  const practice=practiceCopy[l].topics.find(t=>'tools/'+t.slug===slug);
  const academyIndex=academyPaths.indexOf(slug);
  const title=guide?.title||practice?.title||(academyIndex>=0?academyMetadata(l)[academyIndex][0]:null);
  if(!title||!available(l,slug))throw Error('Invalid learning path: '+l+' '+e.term+' '+slug);
  return '<li>'+link(p(l,slug),title)+'</li>';
 });
 return items.length?'<section class="entry-reading learning-path"><h2>'+esc(learningPathHeading[l])+'</h2><ul>'+items.join('')+'</ul></section>':'';
}
// Attach legacy deep links to actual visible content, not duplicate articles.
function gscFragmentContent(body,e){
 const aliases=ids=>ids.slice(1).map(id=>'<span id="'+esc(id)+'"></span>').join('');
 for(const [heading,ids] of fragmentMappings[e.term]||[]){
  const marker=heading==='definition'?'<div class="definition">':'<h2>'+esc(heading)+'</h2>';
  if(body.split(marker).length!==2)throw Error('Historical fragment target is missing or duplicated: '+e.term+' '+heading);
  const replacement=heading==='definition'?'<div class="definition" id="'+esc(ids[0])+'">'+aliases(ids):'<h2 id="'+esc(ids[0])+'">'+aliases(ids)+esc(heading)+'</h2>';
  body=body.replace(marker,replacement);
 }
 return body;
}
function gscNewFragmentSections(e){
 const sections=fragmentSections[e.term]||[];
 return sections.length?'<section class="entry-reading historical-fragment-context">'+sections.map(([ids,heading,copy])=>'<h2 id="'+esc(ids[0])+'">'+ids.slice(1).map(id=>'<span id="'+esc(id)+'"></span>').join('')+esc(heading)+'</h2><p>'+esc(copy)+'</p>').join('')+'</section>':'';
}
function entry(r){
 const {l,key}=r,t=locales[l],list=entriesByLang[l], e=list.find(x=>x.term===key),enh=entryEnhancement(l,e),title=entryTitle(l,e,enh),links=relatedTerms(list,e);
 const generalTerms=new Set(['BW','FTF','TTYL','TLDR','WBU','BRB','LOL','AFK','FYI','TBT','TBH','WYD','LMK','IDK','OP','AMA','ILY','NVM','OFC','HMU','PPL','ETA','IRL','DM']);
 const nativeSource=e.native?(e.sources||(regionalNativeRows[l]?.some(x=>x[0]===e.term)?regionalNativeRefs[l]?.[e.term]||[]:null)):null;
 const baseRefs=nativeSource || localeResearchReferences[l]?.[e.term] || publicRecoveryRefs[e.term] || researchReferences[e.term] || aiReferences[e.term] || priorityRefs[e.term] || regionalGlobalRefs[e.term] || workplaceRefs[e.term] || phraseRefs[e.term] || learningEntryRefs[e.term] || (e.native?guideByLang[l].find(g=>g.market)?.sources:null) || recoveryReferences3[e.term] || contextualReferences[e.term] || entryReferences[e.term] || (generalTerms.has(e.term)?[['Webopedia — texting abbreviation reference','https://www.webopedia.com/reference/text-abbreviations/']]:[]);
 const evidence=e.native?null:authorityEvidence[e.term];
 const refs=e.native&&e.sources?e.sources:[...new Map([...(baseRefs||[]),...(citationPriority[e.term]?.refs||[]),...(qualityContext[e.term]?.refs||[]),...(evidence?.refs||[]),...(historicalIntentRefs[e.term]||[])].map(ref=>[ref[1],ref])).values()];
 const evidenceNote=evidence&&l==='en'&&evidence.note?'<section class="entry-reading authority-context" data-evidence="'+evidence.status+'"><h2>'+esc(evidence.status==='unresolved'?'Unresolved meaning':evidence.status==='limited'?'Evidence and context':'Usage detail')+'</h2><p>'+esc(evidence.note)+'</p></section>':evidence&&l!=='en'&&evidence.status==='limited'&&evidenceScope[l]?'<p class="authority-context" data-evidence="limited">'+esc(evidenceScope[l])+'</p>':'';
 const sources=(l==='en'?'<div class="sources"><p>Lexraa’s examples are original illustrations. Meanings can vary across communities. '+link('/editorial-policy/','How we write entries')+'.</p></div>':'')+sourceBlock(refs,l);
 const nav=e.native&&e.sources?null:contextNavigation[e.term],availableGuides=guideByLang[l]||[];
 const suggested=(nav?.guides||[]).map(slug=>availableGuides.find(g=>g.slug===slug)).filter(Boolean);
 const existing=availableGuides.filter(g=>g.terms.includes(e.term)||(e.native&&g.market)).sort((a,b)=>Number(!!b.market)-Number(!!a.market)||Number(b.slug==='phrasal-verbs-with-examples')-Number(a.slug==='phrasal-verbs-with-examples'));
 const usefulGuides=[...new Map([...suggested,...existing].map(g=>[g.slug,g])).values()].slice(0,2);
 const moreReading=usefulGuides.length?'<section class="entry-reading entry-guides"><h2>'+esc(t.guides)+'</h2><ul>'+usefulGuides.map(g=>'<li>'+link(p(l,guideSlug(g)),g.title)+'</li>').join('')+'</ul></section>':'';
 // In-article comparisons use only curated, existing same-locale destinations.
 const contextualTerms=(nav?.terms||[]).map(term=>list.find(x=>x.term===term&&!(x.native&&x.sources))).filter(x=>x&&x.term!==e.term&&(e.reviewRequired||!x.reviewRequired));
 const contextualReading=contextualTerms.length?'<section class="entry-reading contextual-links"><h2>'+esc(l==='en'?'Compare related terms':t.related)+'</h2><ul>'+contextualTerms.map(x=>'<li>'+link(x.path,x.term)+' <span lang="'+esc(x.fullLang||(x.native?l:'en'))+'" dir="'+((x.fullLang==='ar'||(x.native&&l==='ar'))?'rtl':'ltr')+'">— '+esc(x.full)+'</span></li>').join('')+'</ul></section>':'';
 const improved=l==='en'?qualityContext[e.term]:null;
 const qualityBody=improved?'<section class="entry-reading usage-examples"><h2>More examples in context</h2>'+improved.examples.map(([example,meaning])=>'<div class="context-box"><blockquote lang="en" dir="ltr">“'+esc(example)+'”</blockquote><p>'+esc(meaning)+'</p></div>').join('')+'<h2>'+esc(improved.answer[0])+'</h2><p>'+esc(improved.answer[1])+'</p></section>':'';

 const priority=l==='en'?citationPriority[e.term]:null;
 const priorityContent=priority?'<section class="entry-reading citation-context"><h2>Meaning in different contexts</h2>'+priority.contexts.map(([example,meaning])=>'<div class="context-box"><blockquote lang="en" dir="ltr">“'+esc(example)+'”</blockquote><p>'+esc(meaning)+'</p></div>').join('')+'<h2>'+esc(priority.answer[0])+'</h2><p>'+esc(priority.answer[1])+'</p></section>':'';
 const extraSections=(enh.sections||[]).map(([heading,copy])=>'<h2>'+esc(heading)+'</h2><p>'+esc(copy)+'</p>').join('');
 const phrase=workplaceByTerm[e.term]||phraseByTerm[e.term],copy=workplaceCopy[l]?.[e.term]||phraseCopy[l]?.[e.term],pc=phraseLabels[l],practiceSlug=phrase?.kind==='idiom'?'english-idioms-quiz':'phrasal-verbs-quiz';
 const phraseLesson=phrase&&copy?'<section class="entry-reading phrase-lesson"><h2>'+esc(pc.extra)+'</h2><div class="context-box"><blockquote lang="en" dir="ltr">'+esc(phrase.extra)+'</blockquote><p>'+esc(copy.extraGloss)+'</p></div><h2>'+esc(pc.check)+'</h2><p lang="en" dir="ltr">'+esc(phrase.question)+'</p><ol lang="en" dir="ltr">'+phrase.options.map(o=>'<li>'+esc(o)+'</li>').join('')+'</ol><details class="comparison-answer"><summary>'+esc(pc.reveal)+'</summary><p lang="en" dir="ltr"><strong>'+esc(phrase.options[phrase.answer])+'</strong></p><p>'+esc(copy.feedback)+'</p></details><p>'+(phrase.kind==='workplace'?link(p(l,'guides/professional-email-phrases'),guideByLang[l].find(g=>g.slug==='professional-email-phrases').title,'side-cta'):link(p(l,'tools/'+practiceSlug),phrase.kind==='idiom'?gameCopy[l].idiomQuiz:practiceCopy[l].topics.find(x=>x.slug===practiceSlug).title,'side-cta'))+'</p></section>':'';
 const existingLearningPaths=new Set(usefulGuides.map(guideSlug));
 if(phrase&&copy)existingLearningPaths.add(phrase.kind==='workplace'?'guides/professional-email-phrases':'tools/'+practiceSlug);
 if(idiomGuide(l).terms.includes(e.term))existingLearningPaths.add('guides/'+idiomGuideSlug);
 const learningPath=entryLearningPath(l,e,existingLearningPaths);
 const baseSeoTitle=enh.title|| (l==='en' && e.category==='text'?e.term+' meaning in text — '+e.full : l==='en' && (e.category==='slang'||e.category==='social'||e.category==='gaming')?e.term+' meaning — '+e.full:title);
 const snippet=e.native&&e.sources?null:glossarySearchSnippets[l]?.[e.term];
 const bwExample=e.term==='BW'?bwLocaleExamples[l]:null;
 const lesson=e.native&&e.sources?null:searchIntentLessons[l]?.[e.term];
 const seoTitle=lesson?.title||snippet?.[0]||bwExample?.[0]||baseSeoTitle;
 const seoDescription=lesson?.description||snippet?.[1]||e.meaning;
 const intentExamples=lesson?'<section class="entry-reading search-intent-examples"><h2>'+esc(lesson.heading)+'</h2>'+lesson.examples.map(([example,explanation])=>'<div class="context-box"><blockquote lang="en" dir="ltr">'+esc(example)+'</blockquote><p>'+esc(explanation)+'</p></div>').join('')+'</section>':'';
 const bwRecoveredSections=l==='en'&&e.term==='BW'?'<section class="entry-reading bw-context-sections">'+bwLegacySections.map(([id,heading,copy])=>'<h2 id="'+esc(id)+'">'+esc(heading)+'</h2><p>'+esc(copy)+'</p>').join('')+'</section>':'';
 const sydRecoveredSections=l==='en'&&e.term==='SYD'?'<section class="entry-reading syd-context-sections">'+sydLegacySections.map(([id,heading,copy])=>'<h2 id="'+esc(id)+'">'+esc(heading)+'</h2><p>'+esc(copy)+'</p>').join('')+'</section>':'';
 const variantExample=bwExample?'<section class="entry-reading"><h2>BW / B/W</h2><p>'+esc(bwExample[1])+'</p></section>':'';
 const body='<div class="wrap layout"><article class="article">'+crumbs(l,[[t.dictionary,p(l,'dictionary')],[catName(l,e.category),p(l,'dictionary/'+e.category)],[e.term,null]])+'<h1>'+esc(title)+'</h1><div class="metadata">'+link(p(l,'dictionary/'+e.category),catName(l,e.category))+'<span>•</span><span>'+esc(phrase?(phrase.kind==='workplace'?workplaceLabels[l]:pc[phrase.kind]):'Lexraa')+'</span></div>'+(e.reviewRequired?'<p class="usage-notice">'+esc(reviewLabels[l])+'</p>':'')+'<div class="definition"><strong lang="'+(e.fullLang||(e.native?l:'en'))+'" dir="'+((e.fullLang==='ar'||(e.native&&l==='ar'))?'rtl':'ltr')+'">'+esc(e.full)+'</strong><p>'+esc(e.meaning)+'</p></div><h2>'+esc(t.example)+'</h2><div class="context-box"><blockquote lang="'+(e.native||enh.example?l:'en')+'" dir="'+((e.native||enh.example)&&l==='ar'?'rtl':'ltr')+'">“'+esc(enh.example||e.example)+'”</blockquote><p>'+esc(enh.interpretation||e.interpretation)+'</p></div><h2>'+esc(t.usage)+'</h2><p>'+esc(e.note)+'</p>'+extraSections+variantExample+intentExamples+priorityContent+bwRecoveredSections+sydRecoveredSections+(l==='en'?gscNewFragmentSections(e):'')+qualityBody+evidenceNote+contextualReading+phraseLesson+learningPath+'<h2>'+esc(t.language)+'</h2>'+localeLinks(l,e.slug)+moreReading+(usefulGuides.some(g=>g.idiomLesson)?'':idiomEntryLink(l,e.slug))+sources+'</article>'+relatedSide(l,links)+'</div>';
 return shell(r,seoTitle,seoDescription,l==='en'?gscFragmentContent(body,e):body,[{"@context":"https://schema.org","@type":"DefinedTerm",name:e.term,description:e.meaning,inDefinedTermSet:base+p(l,'dictionary'),url:canonical(l,e.slug),inLanguage:l}]);
}
function search(r){const {l}=r,t=locales[l];return shell(r,t.search,t.intro,headerPage(l,t.search,t.intro,[[t.dictionary,p(l,'dictionary')],[t.search,null]])+'<section class="section"><div class="wrap narrow"><div class="tool-panel"><label for="dictionary-query">'+esc(t.search)+'</label><input id="dictionary-query" type="search" placeholder="'+esc(t.placeholder)+'"><ul id="query-results" class="search-results" aria-live="polite"></ul><noscript>'+link(p(l,'dictionary'),t.browse)+'</noscript></div></div></section>',[],{entries:[...pageData(l).entries,...wordSearch(l),...guideSearch(l),...practiceAliases(l),...gameSearch(l),...studySearch(l,p),...academySearch(l,p)]})}
const button=(id,cls,label,more='')=>'<button type="button" id="'+id+'" class="btn '+cls+'" '+more+'>'+esc(label)+'</button>';
function toolPage(r){
const {l,key}=r,t=locales[l],tc=toolsCopy[l],name=tc[key],desc=toolDescriptions[l][key],slug=toolSlugs[key];
const area='<label for="tool-input">'+esc(t.input)+'</label><textarea id="tool-input" placeholder="'+esc(t.input)+'"></textarea>';
const searchInput=(label)=>'<label for="tool-input">'+esc(label)+'</label><input id="tool-input" type="search" placeholder="'+esc(label)+'">';
const resultList='<ul class="search-results" id="tool-results" aria-live="polite"></ul>';
const clear=button('clear','',t.clear),copy=button('copy','primary',t.copy);
let panel='';
if(key===0)panel=area+'<div class="actions">'+clear+'</div><h2>'+esc(tc[7])+'</h2>'+resultList;
if(key===1)panel=searchInput(tc[17])+resultList;
if(key===2)panel=searchInput(tc[16])+'<div class="emoji-grid">'+emojis[l].map(([symbol,meaning])=>'<div class="emoji-cell" data-emoji="'+esc(symbol+' '+meaning)+'"><button type="button" data-copy-emoji="'+esc(symbol)+'" aria-label="'+esc(t.copy+' '+symbol)+'">'+esc(symbol)+'</button><span>'+esc(meaning)+'</span></div>').join('')+'</div><div class="empty" id="emoji-empty" hidden>'+esc(t.empty)+'</div>';
if(key===3)panel=area+'<div class="actions">'+clear+'</div><div class="metrics">'+[['words',tc[8]],['chars',tc[9]],['lines',tc[10]],['time',tc[20]]].map(([id,label])=>'<div class="metric"><strong id="count-'+id+'">0</strong><small>'+esc(label)+'</small></div>').join('')+'</div>';
if(key===4||key===6)panel=area+'<div class="actions">'+(key===4?['upper','lower','title','sentence'].map((s,i)=>button('mode-'+s,i===0?'primary':'',tc[11+i],'data-mode="'+s+'"')).join(''):button('mode-clean','primary',tc[15],'data-mode="clean"'))+clear+'</div><div id="tool-output" class="output" aria-live="polite"></div><div class="actions">'+copy+'</div>';
if(key===5)panel='<p class="quiz-meta" id="quiz-status"></p><p class="quiz-term" id="quiz-term"></p><p>'+esc(tc[18])+'</p><div id="quiz-choices"></div><p id="quiz-feedback" class="feedback" aria-live="polite"></p>'+button('quiz-next','primary',t.next,'disabled');
const others='<aside class="side"><h2>'+esc(t.tools)+'</h2>'+toolSlugs.map((s,i)=>i===key?'':link(p(l,'tools/'+s),tc[i])).join('')+'</aside>';
return shell(r,name,desc,headerPage(l,name,desc,[[t.tools,p(l,'tools')],[name,null]])+'<section class="section"><div class="wrap tool-layout"><div class="tool-panel">'+panel+'<p class="local-note">'+esc(t.local)+'</p><noscript><p>JavaScript is required for interactive tools.</p></noscript></div>'+others+'</div></section>'+editorialToolSection(l,slug),[],{...([0,1,5].includes(key)?pageData(l,key===5):{}),tool:slug});
}
const wordCards=(l,items)=>'<div class="word-grid">'+items.map(w=>'<a class="word-card" href="'+p(l,'thesaurus/'+w.word)+'" data-word="'+esc([w.word,w.meaning,...w.synonyms,...w.antonyms].join(' '))+'"><h3 lang="en">'+esc(w.word)+'</h3><p>'+esc(w.meaning)+'</p><small lang="en">'+esc(w.synonyms.slice(0,3).join(' · '))+'</small></a>').join('')+'</div>';
function thesaurusPage(r){
 const {l}=r,t=locales[l],c=learningCopy[l],list=wordsByLang[l];
 const body=headerPage(l,c.title,c.desc,[[c.thesaurus,null]])+'<section class="section"><div class="wrap"><label for="word-filter">'+esc(c.find)+'</label><input type="search" id="word-filter" placeholder="'+esc(c.find)+'"><p id="word-empty" hidden>'+esc(t.empty)+'</p>'+wordCards(l,list)+(l==='en'?'<p>'+link('/guides/how-to-choose-the-right-synonym/','How to choose the right synonym')+'</p>':'')+'</div></section>';
 return shell(r,c.title,c.desc,body);
}
// Topic-specific cross-links between guides and thesaurus entries.
const guideWordLinks={
 "phrasal-verbs-with-examples":["start","finish","continue","explain","forgo"],
 "borrow-vs-lend":["contact","explain"],
 "its-called-or-it-called":["explain","choose"],
 "too-many-or-to-many":["choose"],
 "reschedule-to-or-reschedule-for":["reschedule","contact","reply"],
 "so-far-vs-thus-far":["continue","explain"],
 "forgo-vs-forego":["forgo","choose","reschedule"],
 "in-which-vs-where":["explain"],
 "keep-in-touch-vs-stay-in-touch":["contact","reply"],
 "time-slot-or-timeslot":["reschedule","choose"],
 "how-to-choose-the-right-synonym":["choose","explain","continue","envision","savor","anywhere","deregister"]
};
const linkedWords=(l,slug)=>(guideWordLinks[slug]||[]).filter(w=>available(l,'thesaurus/'+w));
const linkedGuides=(l,word)=>guideByLang[l].filter(g=>(guideWordLinks[g.slug]||[]).includes(word)||g.expression?.words.includes(word)||g.usageLesson?.words.includes(word));
function wordPage(r){
 const {l,key}=r,t=locales[l],c=learningCopy[l],w=wordsByLang[l].find(x=>x.word===key),title=gapVocabularyKeys.includes(w.word)?(l==='en'?w.word[0].toUpperCase()+w.word.slice(1)+' meaning, synonyms and antonyms':w.word+' — '+t.meaning+', '+c.synonyms+' / '+c.antonyms):(l==='en'?w.word[0].toUpperCase()+w.word.slice(1)+' synonyms and antonyms':w.word+' — '+c.synonyms+' / '+c.antonyms);
 const chips=(items)=>'<ul class="word-chips" lang="en" dir="ltr">'+items.map(v=>'<li>'+(wordsByLang[l].some(x=>x.word===v)?link(p(l,'thesaurus/'+v),v):esc(v))+'</li>').join('')+'</ul>';
 const richerExamples=w.examples?'<section class="word-example-set"><h2>'+esc(conversationLabels[l].phrases)+'</h2><ol class="conversation-phrases">'+w.examples.map(x=>'<li class="conversation-line"><div><strong class="synonym-example-word" lang="en" dir="ltr">'+esc(x.word)+'</strong><p class="conversation-english" lang="en" dir="ltr">'+esc(x.sentence)+'</p><p class="conversation-meaning">'+esc(x.gloss)+'</p></div></li>').join('')+'</ol></section>':'';
 const other=wordsByLang[l].filter(x=>x.word!==w.word).sort((a,b)=>Number(w.related?.includes(b.word)||w.synonyms.includes(b.word)||w.antonyms.includes(b.word))-Number(w.related?.includes(a.word)||w.synonyms.includes(a.word)||w.antonyms.includes(a.word))).slice(0,6);
 const body='<div class="wrap layout"><article class="article">'+crumbs(l,[[c.thesaurus,p(l,'thesaurus')],[w.word,null]])+'<h1>'+esc(title)+'</h1><div class="metadata" lang="en">'+esc(w.pos)+'</div><div class="definition"><p>'+esc(w.meaning)+'</p></div><h2>'+esc(c.synonyms)+'</h2>'+chips(w.synonyms)+'<h2>'+esc(c.antonyms)+'</h2>'+chips(w.antonyms)+'<h2>'+esc(c.example)+'</h2><div class="context-box"><blockquote lang="en" dir="ltr">'+esc(w.example)+'</blockquote></div><h2>'+esc(c.usage)+'</h2><p>'+esc(w.note)+'</p>'+richerExamples+sourceBlock(w.sources,l)+(linkedGuides(l,w.word).length?'<section class="entry-reading"><h2>'+esc(t.guides)+'</h2><ul>'+linkedGuides(l,w.word).map(g=>'<li>'+link(p(l,'guides/'+g.slug),g.title)+'</li>').join('')+'</ul></section>':'')+localeLinks(l,r.slug)+'</article><aside class="side"><h2>'+esc(c.words)+'</h2>'+other.map(x=>link(p(l,'thesaurus/'+x.word),x.word)).join('')+link(p(l,'thesaurus'),c.thesaurus,'side-cta')+link(p(l,'tools/vocabulary-flashcards'),studyMetadata(l)[1][0])+link(p(l,'tools/synonyms-antonyms-game'),studyMetadata(l)[2][0])+'</aside></div>';
 return shell(r,title,w.meaning,body,[{"@context":"https://schema.org","@type":"DefinedTerm",name:w.word,description:w.meaning,inLanguage:l,inDefinedTermSet:canonical(l,'thesaurus'),url:canonical(l,r.slug)}]);
}
function learningToolPage(r){
 const {l,key}=r,t=locales[l],c=learningCopy[l],title=c[key===0?'checker':'grammar'],desc=c[key===0?'checkerDesc':'grammarDesc'];
 let panel;
 if(key===0)panel='<label for="tool-input">'+esc(t.input)+'</label><textarea id="tool-input" placeholder="'+esc(t.input)+'"></textarea><label class="check-option"><input id="english-spacing" type="checkbox"'+(l==='en'?' checked':'')+'> '+esc(c.englishSpacing)+'</label><div class="actions">'+button('punct-check','primary',c.check)+button('clear','',t.clear)+'</div><h2>'+esc(c.suggestions)+'</h2><ul id="punct-results" class="search-results" aria-live="polite"></ul>';
 else panel='<p class="quiz-meta" id="grammar-status"></p><p id="grammar-sentence" class="quiz-term" lang="en" dir="ltr"></p><div id="grammar-choices" lang="en" dir="ltr"></div><p id="grammar-feedback" class="feedback" aria-live="polite"></p>'+button('grammar-next','primary',t.next,'disabled');
 const side='<aside class="side"><h2>'+esc(t.tools)+'</h2>'+link(p(l,'thesaurus'),c.thesaurus)+learningTools.filter((s,i)=>i!==key).map(s=>link(p(l,'tools/'+s),c[key===0?'grammar':'checker'])).join('')+link(p(l,'tools'),t.more)+(l==='en'?link('/guides/common-english-grammar-confusions/','Six common English grammar confusions'):'')+'</aside>';
 const body=headerPage(l,title,desc,[[t.tools,p(l,'tools')],[title,null]])+'<section class="section"><div class="wrap tool-layout"><div class="tool-panel">'+panel+'<p class="local-note">'+esc(t.local)+'</p></div>'+side+'</div></section>'+editorialToolSection(l,learningTools[key])+(key===1?gameSection(l)+practiceSection(l):'');
 return shell(r,title,desc,body,[],{tool:learningTools[key],learning:c,...(key===1?{questions:grammarQuestions[l]}:{})});
}
function practiceToolPage(r){
 const {l,key}=r,t=locales[l],c=practiceCopy[l],topic=c.topics.find(x=>x.slug===key);
 const others=c.topics.filter(x=>x.slug!==key);
 const guides=topic.guides.map(slug=>guideByLang[l].find(g=>g.slug===slug)).filter(Boolean);
 const sources=[...new Map([topic.source,...(key==="english-prepositions-quiz"?[["Cambridge Dictionary — For or since?","https://dictionary.cambridge.org/grammar/british-grammar/for-or-since"]]:[]),...(key==="confusing-english-words-quiz"?guides.flatMap(g=>g.sources||[]):[])].map(x=>[x[1],x])).values()];
 const answers='<noscript><p>'+esc(c.choose)+'</p><ol lang="en" dir="ltr">'+topic.questions.map(q=>'<li>'+esc(q.sentence)+' — '+esc(q.options.join(' / '))+'</li>').join('')+'</ol></noscript><details class="practice-review"><summary>'+esc(c.review)+'</summary><ol>'+topic.questions.map(q=>'<li><p lang="en" dir="ltr">'+esc(q.sentence)+'</p><p lang="en" dir="ltr" class="practice-static-answer">'+esc(q.answer)+'</p><p>'+esc(q.note)+'</p></li>').join('')+'</ol></details>';
 const panel='<div class="practice-interactive" id="practice-interactive" hidden><div class="practice-topline"><span id="practice-status" class="quiz-meta" aria-live="polite"></span><span id="practice-score" class="quiz-meta"></span></div><progress id="practice-progress" max="'+topic.questions.length+'" value="0" aria-label="'+esc(c.question)+'"></progress><p id="practice-question" class="practice-question" tabindex="-1" lang="en" dir="ltr"></p><p id="practice-instruction">'+esc(c.choose)+'</p><div id="practice-options" lang="en" dir="ltr"></div><div class="practice-feedback" id="practice-feedback" role="status" aria-live="polite"></div><div class="actions">'+button('practice-next','primary',t.next,'disabled')+button('practice-missed','',c.missed,'hidden')+button('practice-restart','',c.restart,'hidden')+'</div></div>'+answers;
 const side='<aside class="side"><h2>'+esc(c.title)+'</h2>'+link(p(l,'tools/grammar-practice'),learningCopy[l].grammar)+others.map(x=>link(p(l,'tools/'+x.slug),x.title)).join('')+'<h2>'+esc(t.guides)+'</h2>'+guides.map(g=>link(p(l,guideSlug(g)),g.title)).join('')+guideByLang[l].filter(g=>g.usageLesson?.tools.includes(key)).map(g=>link(p(l,guideSlug(g)),g.title)).join('')+(key==='phrasal-verbs-quiz'?phraseTopics.filter(x=>x.kind==='phrasal').map(x=>link(p(l,x.slug),x.term)).join(''):'')+'</aside>';
 const body=headerPage(l,topic.title,topic.desc,[[t.tools,p(l,'tools')],[c.title,p(l,'tools/grammar-practice')],[topic.title,null]])+'<section class="section"><div class="wrap tool-layout"><div class="tool-panel practice-panel">'+(topic.lesson?'<p class="grammar-overview">'+esc(topic.lesson)+'</p>':'')+panel+sourceBlock(sources,l)+'<p>'+link(p(l,'tools/printable-english-worksheets')+(grammarWorksheets(l).some(w=>w.slug===key)?worksheetHash(key):['present-simple-vs-present-continuous-exercises','past-simple-vs-present-perfect-exercises'].includes(key)?worksheetHash('english-tenses-quiz'):''),academyMetadata(l)[3][0])+'</p>'+'</div>'+side+'</div></section>';
 return shell(r,topic.title,topic.desc,body,[],{tool:'topic-practice',questions:topic.questions,practice:{review:c.review,score:c.score,missed:c.missed,restart:c.restart,choose:c.choose,wrong:c.wrong,question:c.question,correctCount:c.correctCount}});
}
function reverseToolPage(r){
 const {l}=r,t=locales[l],c=reverseCopy[l];
 const panel='<label for="tool-input">'+esc(c.label)+'</label><textarea id="tool-input" placeholder="'+esc(c.example)+'" rows="3" maxlength="400"></textarea><div class="actions">'+button('clear','',t.clear)+'</div><ul id="tool-results" class="search-results" aria-live="polite"></ul><p class="local-note">'+esc(c.note)+'</p><p class="local-note">'+esc(t.local)+'</p>';
 const side='<aside class="side"><h2>'+esc(t.tools)+'</h2>'+link(p(l,'thesaurus'),learningCopy[l].thesaurus)+link(p(l,'tools/acronym-finder'),toolName(l,1))+link(p(l,'dictionary'),t.dictionary)+'</aside>';
 const body=headerPage(l,c.title,c.desc,[[t.tools,p(l,'tools')],[c.title,null]])+'<section class="section"><div class="wrap tool-layout"><div class="tool-panel">'+panel+'</div>'+side+'</div></section>';
 return shell(r,c.title,c.desc,body+editorialToolSection(l,'reverse-dictionary'),[],{tool:'reverse-dictionary',reverseCopy:c,entries:[...pageData(l,true).entries,...wordSearch(l)]});
}
function toolsPage(r){const {l}=r,t=locales[l];return shell(r,t.tools,t.local,headerPage(l,t.tools,t.local,[[t.tools,null]])+'<section class="section"><div class="wrap">'+toolCards(l)+'</div></section>'+gameSection(l)+practiceSection(l))}
const regionalHubLabels={en:"Regional slang",fr:"Argot régional",de:"Regionaler Slang",es:"Jerga regional",pt:"Gírias regionais",nl:"Regionale slang",it:"Slang regionale",hi:"क्षेत्रीय स्लैंग",id:"Slang daerah",tr:"Bölgesel argo",ar:"العامية الإقليمية",ja:"地域別スラング",zh:"地域俚语",ru:"Региональный сленг",ko:"지역별 슬랭",fi:"Alueellinen slangi",fil:"Rehiyonal na slang"};
function guidesPage(r){
 const {l}=r,t=locales[l],gs=guideByLang[l],regional=gs.filter(g=>g.root&&g.regional!==false),other=gs.filter(g=>(!g.root||g.regional===false)&&!g.cluster&&!g.market),c=reverseCopy[l];
 const section=(items,title='',id='')=>items.length?'<section class="section"'+(id?' id="'+esc(id)+'"':'')+'><div class="wrap">'+(title?sectionHead(title):'')+guideCards(l,items)+'</div></section>':'';
 return shell(r,t.guides,t.intro,headerPage(l,t.guides,t.intro,[[t.guides,null]])+section(gs.filter(g=>g.market),marketCopy[l].heading)+section(gs.filter(g=>g.comparison),comparisonLabels[l].category,'confused-words')+section(gs.filter(g=>g.conversation),conversationLabels[l].category,'everyday-english')+section(gs.filter(g=>g.expression),expressionLabels[l].category,'alternative-expressions')+section(gs.filter(g=>g.usageLesson),usageLabels[l].category,'word-usage')+['figurative','writing','grammar'].map(k=>section(gs.filter(g=>!g.root&&!g.comparison&&g.cluster===k),c[k])).join('')+section(other)+section(regional,regionalHubLabels[l])+practiceSection(l)+gameSection(l));
}
function comparisonGuidePage(r,g){
 const {l}=r,t=locales[l],c=comparisonLabels[l],q=g.comparison,gs=guideByLang[l];
 const related=q.related.map(slug=>{const guide=gs.find(x=>x.slug===slug);if(guide)return guide;const i=academyPaths.indexOf("guides/"+slug);return i>=0?{slug,title:academyMetadata(l)[i][0]}:null;}).filter(Boolean);
 const section=q.words.map((word,i)=>'<section class="comparison-word"><h2 lang="en" dir="ltr">'+esc(word)+'</h2><p>'+esc(q.explanations[i])+'</p><ul class="comparison-examples" lang="en" dir="ltr">'+q.examples[i].map(example=>'<li>'+esc(example)+'</li>').join('')+'</ul></section>').join('');
 const practice='<section class="comparison-practice"><h2>'+esc(c.practice)+'</h2><ol lang="en" dir="ltr">'+q.questions.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol><details class="comparison-answer"><summary>'+esc(c.reveal)+'</summary><ol lang="en" dir="ltr">'+q.answers.map(x=>'<li><strong>'+esc(x)+'</strong></li>').join('')+'</ol><p>'+esc(q.feedback)+'</p></details></section>';
 const aside='<aside class="side"><h2>'+esc(c.category)+'</h2>'+gs.filter(x=>x.comparison&&x.slug!==g.slug).map(x=>link(p(l,guideSlug(x)),x.title)).join('')+link(p(l,'tools/grammar-practice'),c.grammar,'side-cta')+practiceLinks(l,g.slug)+'</aside>';
 const body='<div class="wrap layout"><article class="article">'+crumbs(l,[[t.guides,p(l,'guides')],[c.category,p(l,'guides')+'#confused-words'],[g.title,null]])+'<h1>'+esc(g.title)+'</h1><div class="metadata">Lexraa</div><p>'+esc(g.desc)+'</p><div class="comparison-grid">'+section+'</div><h2>'+esc(c.choose)+'</h2><p>'+esc(q.distinction)+'</p>'+practice+sourceBlock(g.sources,l)+localeLinks(l,r.slug)+(related.length?'<section class="entry-reading"><h2>'+esc(t.related)+'</h2><ul>'+related.map(x=>'<li>'+link(p(l,guideSlug(x)),x.title)+'</li>').join('')+'</ul></section>':'')+conversationBacklinks(l,g.slug)+usageBacklinks(l,g.slug)+qualityGuideReading(l,g)+'</article>'+aside+'</div>';
 return shell(r,g.title,g.desc,body,[{"@context":"https://schema.org","@type":"Article",headline:g.title,description:g.desc,inLanguage:l,mainEntityOfPage:canonical(l,r.slug),publisher:{"@type":"Organization",name:"Lexraa"}}]);
}
function comparisonBacklinks(l,slug){
 const related=guideByLang[l].filter(g=>g.comparison?.related.includes(slug));
 return related.length?'<section class="entry-reading"><h2>'+esc(comparisonLabels[l].category)+'</h2><ul>'+related.map(g=>'<li>'+link(p(l,guideSlug(g)),g.title)+'</li>').join('')+'</ul></section>':'';
}
function conversationBacklinks(l,slug){
 const related=guideByLang[l].filter(g=>g.conversation?.related.includes(slug));
 return related.length?'<section class="entry-reading"><h2>'+esc(conversationLabels[l].category)+'</h2><ul>'+related.map(g=>'<li>'+link(p(l,guideSlug(g)),g.title)+'</li>').join('')+'</ul></section>':'';
}
function expressionBacklinks(l,slug){
 const related=guideByLang[l].filter(g=>g.expression?.related.includes(slug));
 return related.length?'<section class="entry-reading"><h2>'+esc(expressionLabels[l].category)+'</h2><ul>'+related.map(g=>'<li>'+link(p(l,guideSlug(g)),g.title)+'</li>').join('')+'</ul></section>':'';
}
function conversationGuidePage(r,g){
 const {l}=r,t=locales[l],isExpression=!!g.expression,c=isExpression?expressionLabels[l]:conversationLabels[l],q=g.expression||g.conversation,gs=guideByLang[l],anchor=isExpression?"alternative-expressions":"everyday-english";
 const related=q.related.map(slug=>gs.find(x=>x.slug===slug)).filter(Boolean);
 const phrases='<ol class="conversation-phrases">'+q.phrases.map((phrase,i)=>'<li class="conversation-line">'+(q.speakers?'<span class="conversation-speaker" lang="en" dir="ltr">'+esc(q.speakers[i%2])+'</span>':'')+'<div><p class="conversation-english" lang="en" dir="ltr">'+esc(phrase)+'</p><p class="conversation-meaning">'+esc(q.meanings[i])+'</p></div></li>').join('')+'</ol>';
 const practice='<section class="comparison-practice"><h2>'+esc(c.practice)+'</h2><p>'+esc(q.prompt)+'</p><details class="comparison-answer"><summary>'+esc(c.reveal)+'</summary><ol lang="en" dir="ltr">'+q.answers.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol></details></section>';
 const aside='<aside class="side"><h2>'+esc(c.category)+'</h2>'+gs.filter(x=>(isExpression?x.expression:x.conversation)&&x.slug!==g.slug).map(x=>link(p(l,guideSlug(x)),x.title)).join('')+link(p(l,'guides')+'#'+anchor,t.guides,'side-cta')+link(p(l,'tools/grammar-practice'),learningCopy[l].grammar)+practiceLinks(l,g.slug)+'</aside>';
 const body='<div class="wrap layout"><article class="article">'+crumbs(l,[[t.guides,p(l,'guides')],[c.category,p(l,'guides')+'#'+anchor],[g.title,null]])+'<h1>'+esc(g.title)+'</h1><div class="metadata">Lexraa</div><p>'+esc(g.desc)+'</p><h2>'+esc(c.phrases)+'</h2>'+phrases+'<h2>'+esc(c.usage)+'</h2><p>'+esc(q.usage)+'</p>'+practice+sourceBlock(g.sources,l)+(q.words?.length?'<section class="entry-reading"><h2>'+esc(learningCopy[l].thesaurus)+'</h2><ul>'+q.words.filter(w=>available(l,'thesaurus/'+w)).map(w=>'<li>'+link(p(l,'thesaurus/'+w),w)+'</li>').join('')+'</ul></section>':'')+localeLinks(l,r.slug)+(related.length?'<section class="entry-reading"><h2>'+esc(t.related)+'</h2><ul>'+related.map(x=>'<li>'+link(p(l,guideSlug(x)),x.title)+'</li>').join('')+'</ul></section>':'')+(isExpression?'':expressionBacklinks(l,g.slug))+usageBacklinks(l,g.slug)+qualityGuideReading(l,g)+'</article>'+aside+'</div>';
 return shell(r,g.title,g.desc,body,[{"@context":"https://schema.org","@type":"Article",headline:g.title,description:g.desc,inLanguage:l,mainEntityOfPage:canonical(l,r.slug),publisher:{"@type":"Organization",name:"Lexraa"}}]);
}
function usageBacklinks(l,slug){
 const related=guideByLang[l].filter(g=>g.usageLesson?.related.includes(slug));
 return related.length?'<section class="entry-reading"><h2>'+esc(usageLabels[l].category)+'</h2><ul>'+related.map(g=>'<li>'+link(p(l,guideSlug(g)),g.title)+'</li>').join('')+'</ul></section>':'';
}
function usageGuidePage(r,g){
 const {l}=r,t=locales[l],c=usageLabels[l],q=g.usageLesson,gs=guideByLang[l];
 const related=q.related.map(slug=>gs.find(x=>x.slug===slug)).filter(Boolean);
 const words=q.words.filter(w=>available(l,'thesaurus/'+w));
 const english=(value,extra='')=>'<p class="usage-english '+extra+'" lang="en" dir="ltr">'+esc(value)+'</p>';
 const list='<ol class="usage-lesson-list">'+q.examples.map(ex=>'<li class="usage-example">'+(ex.formal?'<div class="usage-register-pair"><div><p class="usage-register-label">'+esc(c.casual)+'</p>'+english(ex.sentence)+'</div><div><p class="usage-register-label">'+esc(c.formal)+'</p>'+english(ex.formal)+'</div></div>':'<h3 lang="en" dir="ltr">'+esc(ex.label)+'</h3>'+english(ex.sentence))+'<p class="usage-local-meaning">'+esc(ex.meaning)+'</p></li>').join('')+'</ol>';
 const exercise='<section class="comparison-practice"><h2>'+esc(c.practice)+'</h2><p>'+esc(q.prompt)+'</p><ol lang="en" dir="ltr">'+q.questions.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol><details class="comparison-answer"><summary>'+esc(c.reveal)+'</summary><ol lang="en" dir="ltr">'+q.answers.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol></details></section>';
 const quizzes='<section class="entry-reading"><h2>'+esc(practiceCopy[l].title)+'</h2><ul>'+q.tools.map(s=>'<li>'+link(p(l,'tools/'+s),practiceCopy[l].topics.find(x=>x.slug===s).title)+'</li>').join('')+'</ul></section>';
 const aside='<aside class="side"><h2>'+esc(c.category)+'</h2>'+gs.filter(x=>x.usageLesson&&x.slug!==g.slug).map(x=>link(p(l,guideSlug(x)),x.title)).join('')+link(p(l,'guides')+'#word-usage',t.guides,'side-cta')+link(p(l,'tools/grammar-practice'),learningCopy[l].grammar)+'</aside>';
 const body='<div class="wrap layout"><article class="article">'+crumbs(l,[[t.guides,p(l,'guides')],[c.category,p(l,'guides')+'#word-usage'],[g.title,null]])+'<h1>'+esc(g.title)+'</h1><div class="metadata">Lexraa</div><p>'+esc(g.desc)+'</p><h2>'+esc(c.phrases)+'</h2>'+list+'<h2>'+esc(c.usage)+'</h2><p>'+esc(q.usage)+'</p>'+exercise+quizzes+sourceBlock(g.sources,l)+(words.length?'<section class="entry-reading"><h2>'+esc(learningCopy[l].thesaurus)+'</h2><ul>'+words.map(w=>'<li>'+link(p(l,'thesaurus/'+w),w)+'</li>').join('')+'</ul></section>':'')+localeLinks(l,r.slug)+'<section class="entry-reading"><h2>'+esc(t.related)+'</h2><ul>'+related.map(x=>'<li>'+link(p(l,guideSlug(x)),x.title)+'</li>').join('')+'</ul></section></article>'+aside+'</div>';
 return shell(r,g.title,g.desc,body,[{"@context":"https://schema.org","@type":"Article",headline:g.title,description:g.desc,inLanguage:l,mainEntityOfPage:canonical(l,r.slug),publisher:{"@type":"Organization",name:"Lexraa"}}]);
}
function relatedGuideLinks(l,g){const related=guideByLang[l].filter(x=>(g.relatedGuides||[]).includes(x.slug)||(x.relatedGuides||[]).includes(g.slug));const slangDirectory=g.slug==='slang-words-meanings'?link(p(l,'dictionary/slang'),locales[l].dictionary,'side-cta'):'';return related.length?'<section class="entry-reading"><h2>'+esc(locales[l].related)+'</h2>'+guideCards(l,related)+slangDirectory+'</section>':'';}
function workplaceGuideContent(l,g){
 if(!g.workplaceLesson)return '';
 const m=g.workplaceLesson,other=guideByLang[l].find(x=>x.slug===m.other);
 return '<section class="entry-reading workplace-email"><h2>'+esc(m.title)+'</h2><div class="context-box" lang="en" dir="ltr">'+m.lines.map((line,i)=>'<p>'+(i===0?'<strong>'+esc(line)+'</strong>':esc(line))+'</p>').join('')+'</div><p>'+esc(m.note)+'</p><p>'+link(p(l,'guides/'+other.slug),other.title,'side-cta')+'</p></section>';
}
function qualityGuideReading(l,g){
 const terms=(guideQualityTerms[g.slug]||[]).map(term=>entriesByLang[l].find(e=>e.term===term&&!e.reviewRequired)).filter(Boolean);
 return terms.length?'<section class="entry-reading quality-guide-links"><h2>'+esc(l==='en'?'Explore these terms':locales[l].related)+'</h2><ul>'+terms.map(e=>'<li>'+link(e.path,e.term)+' <span lang="'+esc(e.fullLang||(e.native?l:'en'))+'" dir="'+((e.fullLang==='ar'||(e.native&&l==='ar'))?'rtl':'ltr')+'">— '+esc(e.full)+'</span></li>').join('')+'</ul></section>':'';
}
function guidePage(r){const {l,key}=r,t=locales[l],g=guideByLang[l].find(x=>x.slug===key);if(g.idiomLesson)return idiomPage(r,{esc,p,link,crumbs,shell,available,sourceBlock});if(g.usageLesson)return usageGuidePage(r,g);if(g.conversation||g.expression)return conversationGuidePage(r,g);if(g.comparison)return comparisonGuidePage(r,g);const terms=[...(g.market?entriesByLang[l].filter(e=>e.native):[]),...g.terms.flatMap(x=>entriesByLang[l].filter(e=>e.term===x))];return shell(r,g.title,g.desc,'<div class="wrap layout"><article class="article">'+crumbs(l,[[t.guides,p(l,'guides')],[g.title,null]])+'<h1>'+esc(g.title)+'</h1><div class="metadata">Lexraa</div><p>'+esc(g.desc)+'</p>'+g.sections.map(([h,b],i)=>(h&&!(i===0&&h===g.title)?'<h2>'+esc(h)+'</h2>':'')+'<p>'+esc(b)+'</p>').join('')+workplaceGuideContent(l,g)+(linkedWords(l,g.slug).length?'<section class="entry-reading"><h2>'+esc(learningCopy[l].thesaurus)+'</h2><ul>'+linkedWords(l,g.slug).map(w=>'<li>'+link(p(l,'thesaurus/'+w),w)+'</li>').join('')+'</ul></section>':'')+'<div class="language-links">'+localeLinks(l,r.slug)+'</div>'+(g.links?'<section class="entry-reading"><h2>'+esc(t.related)+'</h2><ul>'+g.links.map(([name,url])=>'<li>'+link(url,name)+'</li>').join('')+'</ul></section>':'')+(g.cluster&&guideByLang[l].some(x=>x.cluster===g.cluster&&x.slug!==g.slug)?'<section class="entry-reading"><h2>'+esc(reverseCopy[l][g.cluster]||t.guides)+'</h2>'+guideCards(l,guideByLang[l].filter(x=>x.cluster===g.cluster&&x.slug!==g.slug).sort((a,b)=>Number((guideWordLinks[b.slug]||[]).some(w=>(guideWordLinks[g.slug]||[]).includes(w)))-Number((guideWordLinks[a.slug]||[]).some(w=>(guideWordLinks[g.slug]||[]).includes(w)))).slice(0,6))+link(p(l,'guides'),t.guides,'side-cta')+'</section>':'') +comparisonBacklinks(l,g.slug)+conversationBacklinks(l,g.slug)+expressionBacklinks(l,g.slug)+usageBacklinks(l,g.slug)+relatedGuideLinks(l,g)+sourceBlock(g.sources,l)+practiceLinks(l,g.slug)+qualityGuideReading(l,g)+'</article>'+relatedSide(l,terms)+'</div>',[{"@context":"https://schema.org","@type":"Article",headline:g.title,description:g.desc,inLanguage:l,mainEntityOfPage:canonical(l,r.slug),publisher:{"@type":"Organization",name:"Lexraa"}}])}
const infos={
about:{title:"About Lexraa",desc:"An independent dictionary and language toolkit for readers navigating online conversation.",sections:[["Why Lexraa exists","We want to make online language easier to understand, whether you are learning English, reading a discussion thread, or figuring out an abbreviation in a message. Lexraa describes everyday usage, uncertainty and context instead of assuming a single meaning for every set of letters."],["What you will find","Our dictionary explains common terms through original sample sentences and practical notes. Tools help you explore abbreviations, emoji meanings, word counts and text formatting. Our multilingual editions are built with localized definitions, not merely translated navigation."],["An independent project","Lexraa is a new NN Digitals project. It is not affiliated with social-media platforms or represented as a continuation of the previous domain owner’s publication."],["How to use it","Search the dictionary and evaluate the meaning against the context of your own message. If it remains unclear, ask the sender. See our editorial policy for our approach to definitions and corrections."]]},
privacy:{title:"Privacy",desc:"How the current Lexraa website handles text and browsing data.",sections:[["Text and interactive tools","Our current text utilities process your text directly in your browser. We do not provide an account, database for submitted text, or server endpoint that receives pasted tool input. The picker wheel holds choices and results only in the active tab; they are cleared on reload. The grammar game does not request or store ages. Search using the website's search form includes the search query in the address bar, so avoid entering private information."],["Hosting and logs","The hosting provider may process information needed to deliver and secure the site, such as IP addresses, request URLs, and browser information. See Vercel’s privacy policy for its practices."],["Analytics and advertising","Lexraa loads Google Tag Manager to manage website tags. Depending on the tags configured and applicable consent settings, Google may receive browsing information such as page URLs, IP addresses and browser or device information, and tags may use cookies or similar technologies. See Google’s privacy policy for details. Please avoid entering private information into search URLs. Consent requirements must be addressed before serving ads or enabling tags that require consent."],["Advertising and choices","Lexraa includes the Google AdSense connection tag on selected pages. Google and other participating vendors may use cookies or similar technologies for advertising and measurement based on visits to Lexraa and other sites, subject to applicable consent requirements. Google's advertising cookies help Google and its partners show ads based on browsing activity. Users can control personalized ads through Google My Ad Center or industry opt-out tools. See our Cookies and Advertising disclosure pages for details. We will identify any additional advertising vendors and their privacy choices when they are used."],["Questions and corrections","For privacy questions or corrections, email support@lexraa.com or visit the Contact page. Avoid posting personal or sensitive information in a public feedback request."]]},
contact:{title:"Contact and corrections",desc:"Tell Lexraa about unclear meanings, typos or a tool that is not working.",sections:[["Send feedback","If you've found a potential error, include the page URL, the term being discussed, and helpful context. Do not provide private messages with identifying information."],["Email support","Contact support@lexraa.com for help with Lexraa, corrections, accessibility issues, or privacy questions. Include the relevant page URL and a brief description of the issue. Avoid sending confidential information."],["Public technical issues","The public Lexraa repository’s issue tracker is also available for technical bug reports and non-sensitive corrections. Please do not include sensitive information in a public issue."]]},
terms:{title:"Terms of use",desc:"Scope and responsible use of Lexraa’s free language reference and learning tools.",sections:[["Using Lexraa","Lexraa is operated by NN Digitals as an independent online language reference and collection of browser-based learning tools. Use the glossary and games for informational and educational purposes. No account or payment is required for the tools in this release."],["Accuracy and interpretation","Definitions describe common or documented uses; language changes, and some terms are ambiguous. Examples are illustrations, not evidence of another person's intention. Lexraa is not an official language qualification or a certified translation service. Verify important communications with the writer or an appropriate professional."],["Responsible use","Use the site lawfully and respect others' privacy and intellectual property. Do not enter private messages, confidential information or personal data into search fields or public issue reports. Do not misuse the service, disrupt access or falsely represent Lexraa as endorsing another product."],["Content and availability","Lexraa contains original editorial explanations, activities and examples. External references are provided for context and belong to their respective owners. The site may be updated or corrected as language and browser support change."],["Questions and corrections","See the Contact page for how to report a problem or suggest an improvement. The Editorial policy explains our approach to examples and corrections."]]},
cookies:{title:"Cookie and browser storage information",desc:"Understand browser storage, Google Tag Manager and optional advertising cookies.",sections:[["Browser storage and tools","Lexraa's text utilities calculate results in the browser. The picker wheel keeps its choices and results in the current tab's session memory. The browser may cache static files to improve loading; browser controls can clear stored data. Search terms can appear in a page URL."],["Google Tag Manager","Lexraa loads Google's tag management container. The actual cookies and browsing data involved depend on the tags configured and applicable consent settings. The Privacy page describes the information that hosting and tag services may process."],["Possible advertising cookies","If Google advertising is enabled, Google and other participating advertising vendors may use cookies to select advertisements based on previous visits to this or other websites, and to measure ad performance. Google and its partners can use advertising cookies for that purpose. Lexraa includes a Google AdSense connection tag on selected pages; installation does not mean Google has approved the site or that ads are being served."],["Your choices","Browser settings let you review or clear cookies and restrict storage. For personalized Google ads, use Google My Ad Center. Industry opt-out resources may also offer choices for participating third-party vendors. Where required, use the consent controls offered before advertising is activated."],["Further information","See the Privacy and Advertising disclosure pages for the current scope of these services and the external resources below."]] },
"advertising-disclosure":{title:"Advertising disclosure",desc:"How Lexraa handles advertising, editorial independence and advertising choices.",sections:[["Current status","Lexraa provides dictionary and educational tools and has installed a Google AdSense connection tag on selected pages. Installation does not mean that Google has approved Lexraa or that ads are being served. Google Tag Manager is also installed for managing tags."],["Future advertising","If advertising is introduced, ads will be kept distinguishable from Lexraa's definitions, exercise buttons and navigation. Third-party advertising providers may use cookies and browsing activity to select or measure advertisements, subject to applicable choices and consent."],["Editorial independence","Language definitions, examples, references and quiz explanations are prepared to help readers. Advertisements are not definitions, evidence for a meaning or answers to quiz questions. Do not click advertisements to support the site."],["Sensitive and low-content screens","The site uses an internal review manifest to identify sensitive definitions, mixed-content directories, search and other non-editorial screens that must be excluded or manually reviewed before ads are placed. This review is not an assertion that Google has approved any page."],["Privacy and choices","Read our Privacy and Cookies pages for information about Google advertising cookies and user choices. Additional vendors and opt-out links will be disclosed if they are used."]] },
"editorial-policy":{title:"Editorial policy",desc:"How Lexraa builds and maintains useful dictionary entries.",sections:[["Clear and evidence-aware","Our dictionary differentiates established abbreviations from emerging or context-specific shorthand. When an expansion is uncertain, we say so rather than claiming a universal meaning. We use reference dictionaries, public terminology resources and context to inform descriptions."],["Original examples","Sample conversations are written for illustration and are not presented as real private messages. We do not reproduce previous domain content or claim expertise, testing or personal experience we cannot substantiate."],["Translation and correction","Localized pages provide explanations in the reader’s language and retain English sample messages where relevant. Language usage varies, and translations may need revision. Corrections are welcome."],["Sensitive terms and advertising","We explain sensitive slang to help readers recognize its meaning, tone and context, not to promote offensive or adult material. We use neutral examples and usage notices, avoid graphic descriptions, and exclude flagged terms from vocabulary quizzes. We mark relevant inventory for manual review before any future advertising. We may omit historical URLs whose meanings cannot be established or whose subject does not fit the dictionary."]]}
};
function info(r){
 const i=infos[r.key];
 const privacyLinks=['privacy','cookies','advertising-disclosure'].includes(r.key)?(r.key==='privacy'?'<p>'+link('mailto:support@lexraa.com','support@lexraa.com','view-all')+'</p>':'')+'<p>'+link('https://vercel.com/legal/privacy-policy','Vercel privacy policy','view-all')+'</p><p>'+link('https://policies.google.com/privacy','Google privacy policy','view-all')+' · '+link('https://myadcenter.google.com/','Google My Ad Center','view-all')+' · '+link('https://optout.aboutads.info/','Industry ad choices','view-all')+'</p><p>'+link('/cookies/','Cookie information','view-all')+' · '+link('/advertising-disclosure/','Advertising disclosure','view-all')+' · '+link('/privacy/','Privacy policy','view-all')+'</p>':'';
 const links=r.key==='contact'?'<p>'+link('mailto:support@lexraa.com','Email support@lexraa.com','btn primary')+'</p><p>'+link('https://github.com/best-digital-offer/lexraa/issues','Open Lexraa issue tracker','view-all')+'</p>':privacyLinks||(r.key==='about'||r.key==='terms'?'<p>'+link('/editorial-policy/','Read our editorial policy','view-all')+' · '+link('/contact/','Contact Lexraa','view-all')+'</p>':'');
 return shell(r,i.title,i.desc,'<div class="wrap layout"><article class="article">'+crumbs('en',[[i.title,null]])+'<h1>'+esc(i.title)+'</h1><p>'+esc(i.desc)+'</p>'+i.sections.map(([h,b])=>'<h2>'+esc(h)+'</h2><p>'+esc(b)+'</p>').join('')+links+'</article><aside class="side"><h2>Lexraa</h2>'+Object.keys(infos).map(s=>link('/'+s+'/',infos[s].title)).join('')+'</aside></div>');
}
const pages={'academy-tool':r=>academyPage(r,{esc,p,link,headerPage,shell}),'academy-guide':r=>academyPage(r,{esc,p,link,headerPage,shell}),study:r=>studyPage(r,{esc,p,link,headerPage,shell}),game:r=>gamePage(r,{esc,p,link,headerPage,shell,assetUrl,available}),home,directory,category:directory,entry,search,tool:toolPage,'learning-tool':learningToolPage,'practice-tool':practiceToolPage,'reverse-tool':reverseToolPage,thesaurus:thesaurusPage,word:wordPage,tools:toolsPage,guides:guidesPage,guide:guidePage,info};
rmSync(root,{recursive:true,force:true});mkdirSync(root,{recursive:true});cpSync('assets',path.join(root,'assets'),{recursive:true});
for(const a of Object.values(assetVersions))writeFileSync(path.join(root,'assets',a.name),a.bytes);
for(const [url,r] of routes){const dest=path.join(root,url.slice(1),'index.html');mkdirSync(path.dirname(dest),{recursive:true});writeFileSync(dest,pages[r.type](r));}
writeFileSync(path.join(root,'404.html'),shell({l:'en',slug:'404',type:'404'},'Page not found','Find another dictionary entry or tool.','<section class="section"><div class="wrap narrow"><h1>Page not found</h1><p>The requested page is unavailable. Search Lexraa or explore the dictionary.</p>'+searchForm('en')+'<p>'+link('/dictionary/','Explore dictionary')+'</p></div></section>'));
const xmlHeader='<?xml version="1.0" encoding="UTF-8"?>';
for(const l of langs){const urls=[...routes.entries()].filter(([_,r])=>r.l===l&&r.type!=='search');writeFileSync(path.join(root,'sitemap-'+l+'.xml'),xmlHeader+'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'+urls.map(([url,r])=>'<url><loc>'+base+url+'</loc>'+alternate(l,r.slug).map(x=>'<xhtml:link rel="alternate" hreflang="'+x+'" href="'+canonical(x,r.slug)+'"/>').join('')+(available('en',r.slug)?'<xhtml:link rel="alternate" hreflang="x-default" href="'+canonical('en',r.slug)+'"/>':'')+'</url>').join('')+'</urlset>');}
writeFileSync(path.join(root,'sitemap.xml'),xmlHeader+'<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+langs.map(l=>'<sitemap><loc>'+base+'/sitemap-'+l+'.xml</loc></sitemap>').join('')+'</sitemapindex>');
// Optional machine-readable editorial directory; no claims about AI indexing.
if(live){
 const recoveredReferenceEntries=[...new Set(citationInventory.filter(x=>x.status!=='deferred').map(x=>x.destination||x.path))].map(url=>entries.find(e=>'/'+e[1]+'/'===url)).filter(e=>e&&!reviewTerms.has(e[0])&&routes.has('/'+e[1]+'/'));
 const aiDirectory=['# Lexraa','> Original language reference: texting abbreviations, everyday English and regional language learning. Examples are editorial illustrations; context matters.','## Core reference','- [Dictionary]('+base+'/dictionary/): Definitions and original examples.','- [Learning guides]('+base+'/guides/): Grammar, word choice and practical explanations.','- [Editorial policy]('+base+'/editorial-policy/): Scope, corrections and source practices.','## Selected contextual definitions',...['ion-meaning-in-text','yw-meaning-in-text','sb-meaning-in-text','hyb-meaning-in-text','pu-mean-on-snapchat','snm-meaning-in-text','fr-meaning-in-text','cya-meaning-in-text','bev-meaning','imao-on-tiktok','ema-meaning-slang','cyc-mean-in-slang','tldr-meaning-in-text','what-does-qty-mean','mukbang-meaning','dfd-meaning-in-slang-explained'].map(slug=>'- ['+entries.find(e=>e[1]===slug)[0]+']('+canonical('en',slug)+')'),'## Regional Spanish vocabulary',...guideByLang.en.filter(g=>['dominican-slang','spanish-slang'].includes(g.slug)).map(g=>'- ['+g.title+']('+canonical('en',guideSlug(g))+')'),'## Additional language references',...recoveredReferenceEntries.map(e=>'- ['+e[0]+']('+canonical('en',e[1])+')'),'## Grammar and vocabulary','- [Naming things in English]('+canonical('en','guides/its-called-or-it-called')+')','- [Too many or to many]('+canonical('en','guides/too-many-or-to-many')+')','- [Scheduling messages]('+canonical('en','guides/reschedule-to-or-reschedule-for')+')','- [Advice or advise]('+canonical('en','guides/advice-vs-advise')+')','- [Since or for]('+canonical('en','guides/since-vs-for')+')','- [Much or many]('+canonical('en','guides/much-vs-many')+')','- [Phrasal verbs]('+canonical('en','guides/phrasal-verbs-with-examples')+')','- [Borrow versus lend]('+canonical('en','guides/borrow-vs-lend')+')','- [Thesaurus]('+canonical('en','thesaurus')+')','## Everyday English conversation','- [Daily-use sentences]('+canonical('en','guides/daily-use-english-sentences')+')','- [Beginner dialogues]('+canonical('en','guides/english-conversation-for-beginners')+')','- [Asking for directions]('+canonical('en','guides/asking-for-directions-in-english')+')','- [Ordering food]('+canonical('en','guides/ordering-food-in-english')+')','## Alternatives and word choice','- [Happy synonyms]('+canonical('en','thesaurus/happy')+')','- [Beautiful synonyms]('+canonical('en','thesaurus/beautiful')+')','- [Ways to say thank you]('+canonical('en','guides/different-ways-to-say-thank-you')+')','- [Ways to say sorry]('+canonical('en','guides/other-ways-to-say-sorry')+')','- [Morning greetings]('+canonical('en','guides/other-ways-to-say-good-morning')+')','## Phrasal verbs and idioms',...phraseTopics.map(t=>'- ['+t.term+']('+canonical('en',t.slug)+')'),'## Professional English and email',...workplaceTopics.map(t=>'- ['+t.term+']('+canonical('en',t.slug)+')'),'- [Professional email phrases]('+canonical('en','guides/professional-email-phrases')+')','- [Polite ways to ask for an update]('+canonical('en','guides/polite-ways-to-ask-for-an-update')+')','## English vocabulary and register',...gapVocabularyKeys.map(word=>'- ['+word+' meaning and synonyms]('+canonical('en','thesaurus/'+word)+')'),...guideByLang.en.filter(g=>g.usageLesson).map(g=>'- ['+g.title+']('+canonical('en',guideSlug(g))+')'),'## Interactive English practice',...practiceCopy.en.topics.map(t=>'- ['+t.title+']('+canonical('en','tools/'+t.slug)+')'),'## Learning games and classroom tools',...gameMetadata('en').map(([name],i)=>'- ['+name+']('+canonical('en','tools/'+gameSlugs[i])+')'),...studyMetadata('en').map(([name],i)=>'- ['+name+']('+canonical('en','tools/'+studySlugs[i])+')'),...academyMetadata('en').map(([name],i)=>'- ['+name+']('+canonical('en',academyPaths[i])+')'),'- ['+gameCopy.en.idiomTitle+']('+canonical('en','guides/'+idiomGuideSlug)+')','## Language editions',...langs.map(l=>'- ['+locales[l].name+']('+canonical(l,'dictionary')+'): Language-specific reference pages.'),'## Sitemap','- [Main XML sitemap]('+base+'/sitemap.xml)'];
 writeFileSync(path.join(root,'llms.txt'),[...new Set(aiDirectory)].join('\n')+'\n');
}
if(live)writeFileSync(path.join(root,'ads.txt'),readFileSync('ads.txt'));
// IndexNow key file: served from the site root so search engines can verify the domain.
const indexNowKeyFile='58e452c8bdc045dc89b725e40dfcb592.txt';
cpSync(indexNowKeyFile,path.join(root,indexNowKeyFile));
// Explicitly permit Bingbot as well as all other crawlers. The allow rules
// cover the sitemap index, every language sitemap, and public pages.
writeFileSync(path.join(root,'robots.txt'),'User-agent: bingbot\nAllow: /\n\nUser-agent: *\nAllow: /\n\n'+(live?'Sitemap: '+base+'/sitemap.xml\n':''));
writeFileSync(path.join(root,'ad-review.json'),JSON.stringify({policy:'The supplied AdSense connection tag is installed only on live pages not listed in this inventory. Search, 404, policy, sensitive, mixed-content, navigation-heavy and utility-only URLs here have no AdSense tag and need exclusion or manual review. Other URLs are unreviewed, not guaranteed eligible. Keep Auto ads off until policy and consent review; configure actual platform exclusions as appropriate.',paths:[...routes.entries()].filter(([_,r])=>needsAdReview(r)).map(([url])=>url).concat('/404.html')},null,2));
writeFileSync(path.join(root,'build-report.json'),JSON.stringify({routes:routes.size,terms:entries.length,locales:langs,localizedEntries:Object.fromEntries(langs.map(l=>[l,entriesByLang[l].length])),tools:toolSlugs.length+learningTools.length+1+practiceCopy.en.topics.length+gameSlugs.length+studySlugs.length+4,thesaurusWords:words.length,localizedThesaurus:Object.fromEntries(langs.map(l=>[l,wordsByLang[l].length])),guides:guideByLang.en.length+2,localizedGuides:Object.fromEntries(langs.map(l=>[l,guideByLang[l].length+2])),nativeEntries:Object.fromEntries(langs.map(l=>[l,nativeEntries[l]?.length||0])),live},null,2));
console.log('Built',routes.size,'routes;',entries.length,'English entries; languages:',langs.length,'; indexable:',live);
