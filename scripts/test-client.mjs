import vm from 'node:vm';import fs from 'node:fs';import assert from 'node:assert/strict';
const js=fs.readFileSync('assets/site.js','utf8');
function run(slug,lang='en'){
 const html=fs.readFileSync('dist/'+(lang==='en'?'':lang+'/')+'tools/'+slug+'/index.html','utf8');
 const data=JSON.parse(html.match(/id="page-data" type="application\/json">(.*?)<\/script>/s)[1]);
 const el=()=>({value:'',textContent:'',innerHTML:'',hidden:false,dataset:{},disabled:false,handlers:{},addEventListener(k,fn){this.handlers[k]=fn;},focus(){},setAttribute(){},classList:{add(){},toggle(){},contains(){return false}}});
 const map={};for(const k of ['tool-input','tool-output','tool-results','clear','copy','count-words','count-chars','count-lines','count-time','quiz-term','quiz-status','quiz-choices','quiz-feedback','quiz-next','emoji-empty','page-data','english-spacing','punct-check','punct-results','grammar-status','grammar-sentence','grammar-choices','grammar-feedback','grammar-next','practice-interactive','practice-status','practice-score','practice-progress','practice-question','practice-instruction','practice-options','practice-feedback','practice-next','practice-missed','practice-restart'])map['#'+k]=el();
 map['#page-data'].textContent=JSON.stringify(data);
 const mode=['upper','lower','title','sentence','clean'].map(k=>({...el(),dataset:{mode:k}}));
 const emojis=[{...el(),dataset:{emoji:'🤔 Thinking'}},{...el(),dataset:{emoji:'❤️ Love'}}];
 let choices=[];
 const ctx={Intl, URLSearchParams,console,location:{search:''},document:{documentElement:{lang},querySelector(s){return map[s]||null;},querySelectorAll(s){if(s==='[data-mode]')return mode;if(s==='.emoji-cell')return emojis;if(s==='.emoji-cell:not([hidden])')return emojis.filter(x=>!x.hidden);if(s==='.choice'||s==='#grammar-choices .choice'||s==='#practice-options .choice'){choices=Array.from(map[s==='.choice'?'#quiz-choices':s==='#practice-options .choice'?'#practice-options':'#grammar-choices'].innerHTML.matchAll(/data-choice="(\d+)"/g),m=>({...el(),dataset:{choice:m[1]}}));return choices}return [];}}};
 vm.runInNewContext(js,ctx);
 const input=v=>{map['#tool-input'].value=v;map['#tool-input'].handlers.input?.({target:map['#tool-input']});};
 return {map,mode,emojis,input,get choices(){return choices}};
}
let x=run('slang-decoder');x.input('BRB, TTYL');assert(x.map['#tool-results'].innerHTML.includes('Be right back'));assert(x.map['#tool-results'].innerHTML.includes('Talk to you later'));
x=run('acronym-finder');x.input('face to face');assert(x.map['#tool-results'].innerHTML.includes('FTF'));
x=run('emoji-dictionary');x.input('thinking');assert.equal(x.emojis.filter(e=>!e.hidden).length,1);
x=run('word-counter');x.input('one two three\nnew line');assert.equal(x.map['#count-words'].textContent,5);assert.equal(x.map['#count-lines'].textContent,2);
x=run('word-counter','hi');x.input('नमस्ते दुनिया');assert.equal(x.map['#count-words'].textContent,2);
x=run('case-converter');x.input('hello World');assert.equal(x.map['#tool-output'].textContent,'HELLO WORLD');x.mode[1].handlers.click();assert.equal(x.map['#tool-output'].textContent,'hello world');
x=run('text-cleaner');x.input('  hello   there\n\n\n world  ');assert.equal(x.map['#tool-output'].textContent,'hello there\n\nworld');
x=run('vocabulary-quiz');assert.equal(x.choices.length,4);x.choices[0].handlers.click();assert.equal(x.map['#quiz-next'].disabled,false);x.map['#quiz-next'].handlers.click();
for(const l of ['fr','de','es','pt','nl','it','hi','id','tr','ar','ja','zh','ru','ko','fi','fil']){x=run('word-counter',l);x.input('one two');assert.equal(x.map['#count-words'].textContent,2);x=run('vocabulary-quiz',l);assert.equal(x.choices.length,4)}
// Exercise dictionary and acronym search with complete phrases and locale-aware terms.
const searches=[
 ['en','what does JS mean in text','JS'],
 ['en','ISTG meaning in text','ISTG'],
 ['de','Was bedeutet JS?','JS'],
 ['fr','Que signifie TBR ?','TBR'],
 ['hi','WYD का मतलब क्या है?','WYD'],
 ['ar','ما معنى FYI؟','FYI'],
 ['zh','ISTG 是什么意思？','ISTG'],
 ['tr','istg ne demek?','ISTG'],
 ['fil','Ano ang ibig sabihin ng TYT?','TYT']
];
for(const [l,v,term] of searches){
 const client=run('acronym-finder',l);client.input(v);
 const first=client.map['#tool-results'].innerHTML.match(/<a href="[^"]+">([^<]+)</)?.[1]||'';
 assert(first.startsWith(term+' — '),l+' '+v+' expected '+term+' first, got '+first);
}
console.log('PASS: ranked full-phrase search across nine languages.');
console.log('PASS: client logic for all seven tools and word counter + quiz in all 17 languages (mock DOM, not a real browser).');

for(const l of ['en','fr','de','es','pt','nl','it','hi','id','tr','ar','ja','zh','ru','ko','fi','fil']){
 let client=run('punctuation-checker',l);
 client.map['#english-spacing'].checked=true;
 client.input('Hello  there (world');
 assert(client.map['#punct-results'].innerHTML.includes('·'));
 assert.equal((client.map['#punct-results'].innerHTML.match(/<li>/g)||[]).length,2,l+' whitespace + bracket');
 client.input('Hi,there');assert.equal((client.map['#punct-results'].innerHTML.match(/<li>/g)||[]).length,1);
 client.map['#english-spacing'].checked=false;client.input('Hi,there');assert(!client.map['#punct-results'].innerHTML.includes('<strong>'));
 client.input('【例】');assert(!client.map['#punct-results'].innerHTML.includes('<strong>'));
 client=run('grammar-practice',l);
 assert(client.map['#grammar-sentence'].textContent.includes('weather'));
 client.choices[0].handlers.click();assert.equal(client.map['#grammar-next'].disabled,false);
 assert(client.map['#grammar-feedback'].textContent.length>10);
 client.map['#grammar-next'].handlers.click();assert(client.map['#grammar-sentence'].textContent.includes('report'));
 const answers=[2,1,0,0,1];
 for(const i of answers){client.choices[i].handlers.click();client.map['#grammar-next'].handlers.click();}
 assert.equal(client.map['#grammar-status'].textContent,'6 / 6 ✓');
 client.map['#grammar-next'].handlers.click();assert(client.map['#grammar-sentence'].textContent.includes('weather'));
}
console.log('PASS: punctuation review and complete grammar practice with score/reset across 17 languages (mock DOM).');
function runReference(lang,query,kind){
 const prefix='dist/'+(lang==='en'?'':lang+'/');
 const html=fs.readFileSync(prefix+(kind==='search'?'search':'thesaurus')+'/index.html','utf8');
 const data=JSON.parse(html.match(/id="page-data" type="application\/json">(.*?)<\/script>/s)[1]);
 const element=()=>({value:"",innerHTML:"",textContent:"",hidden:false,dataset:{},handlers:{},addEventListener(k,fn){this.handlers[k]=fn}});
 const nodes={"#page-data":{textContent:JSON.stringify(data)}};
 if(kind==='search'){nodes["#dictionary-query"]=element();nodes["#query-results"]=element();}
 else{nodes["#word-filter"]=element();nodes["#word-empty"]=element();}
 const cards=kind==='search'?[]:[...html.matchAll(/data-word="([^"]+)"/g)].map(m=>({...element(),dataset:{word:m[1]}}));
 vm.runInNewContext(js,{Intl,URLSearchParams,console,location:{search:kind==='search'?'?q='+encodeURIComponent(query):''},document:{documentElement:{lang},querySelector(s){return nodes[s]||null},querySelectorAll(s){return s==='[data-word]'?cards:[]}}});
 if(kind==='search')return nodes["#query-results"].innerHTML;
 nodes["#word-filter"].value=query;nodes["#word-filter"].handlers.input();return cards.filter(c=>!c.hidden);
}
assert(runReference('en','synonym for happy','search').startsWith('<li><a href="/thesaurus/happy/">'));
assert(runReference('hi','happy','search').startsWith('<li><a href="/hi/thesaurus/happy/">'));
assert(runReference('ja','満足','thesaurus').length>=1);
assert.equal(runReference('en','brave','thesaurus').length,1);
console.log('PASS: global thesaurus search and localized thesaurus filtering.');

for(const l of ['en','fr','de','es','pt','nl','it','hi','id','tr','ar','ja','zh','ru','ko','fi','fil']){
 const client=run('reverse-dictionary',l);client.input('be right back');assert(client.map['#tool-results'].innerHTML.includes('>BRB<'),l+' reverse BRB');
 client.input('zzzxqvzznonword');assert(!client.map['#tool-results'].innerHTML.includes('<a href='));client.map['#clear'].handlers.click();assert.equal(client.map['#tool-results'].innerHTML,'');
}
const reverse=run('reverse-dictionary','en');reverse.input('feeling pleased');assert(reverse.map['#tool-results'].innerHTML.includes('>happy<'));
console.log('PASS: reverse dictionary phrase lookup, no match and clear across all 17 locales.');

for(const [l,query,route] of [['es','¿Qué significa TQM en chat?','tqm-significado'],['id','Apa arti GPP dalam chat?','arti-gpp'],['ja','チャットで りょ とは？意味と使い方','ryo-imi'],['zh','yyds','yyds-shenme-yisi'],['de','Was bedeutet POV auf Social Media?','pov-meaning'],['hi','DM का सोशल मीडिया पर क्या मतलब है?','dm-meaning']]){
 const hits=runReference(l,query,'search');assert(hits.startsWith('<li><a href="/'+l+'/'+route+'/">'),l+' first search result: '+hits.slice(0,140));
}
console.log('PASS: localized search queries resolve to native-language entries and localized social definitions.');

import {languageLearningAliases} from '../content/language-learning-search.mjs';
import {phraseTopics} from '../content/phrase-expansion.mjs';
import {workplaceTopics} from "../content/workplace-topics.mjs";
const learningSearchPaths={...Object.fromEntries(workplaceTopics.map(t=>[t.term,t.slug])),...Object.fromEntries(phraseTopics.map(t=>[t.term,t.slug])),"Break the ice":"break-the-ice-meaning","Spill the beans":"spill-the-beans-meaning","Give up":"give-up-meaning","Put off":"put-off-meaning","borrow-vs-lend":"guides/borrow-vs-lend","phrasal-verbs-with-examples":"guides/phrasal-verbs-with-examples","start":"thesaurus/start","finish":"thesaurus/finish"};
let languageQueries=0;
for(const [l,aliases] of Object.entries(languageLearningAliases))for(const [id,queries] of Object.entries(aliases))for(const query of queries){
 const href=(l==='en'?'/':'/'+l+'/')+learningSearchPaths[id]+'/';
 const hits=runReference(l,query,'search');
 assert(hits.startsWith('<li><a href="'+href+'">'),l+' query '+query+' expected '+href+' first, got '+hits.slice(0,160));languageQueries++;
}
console.log('PASS: '+languageQueries+' researched or editorial learning-query forms resolve to the intended first result across all 17 languages.');

// Both researched local wording and a simple English pair navigate to the intended comparison lesson.
import {comparisonAliases} from '../content/comparison-guides.mjs';
let comparisonQueries=0;
for(const [l,topics] of Object.entries(comparisonAliases))for(const [slug,queries] of Object.entries(topics))for(const query of queries){
 const href=(l==='en'?'/':'/'+l+'/')+'guides/'+slug+'/';
 const hits=runReference(l,query,'search');
 assert(hits.startsWith('<li><a href="'+href+'">'),l+' query '+query+' expected '+href+' first, got '+hits.slice(0,160));
 comparisonQueries++;
}
console.log('PASS: '+comparisonQueries+' local and English comparison-query forms return the intended first site-search result.');
for(const query of ['hm','hm meaning in text','hm vs hmm','hmm meaning in text']){
 const hits=runReference('en',query,'search');
 assert(hits.startsWith('<li><a href="/hmm-meaning-in-chat/">'),'HM alias: '+query+' '+hits.slice(0,170));
}
console.log('PASS: four historical HM search phrases lead to the consolidated HMM entry.');


import {conversationAliases} from '../content/conversation-guides.mjs';
let conversationQueries=0;
for(const [l,topics] of Object.entries(conversationAliases))for(const [slug,queries] of Object.entries(topics))for(const query of queries){
 const href=(l==='en'?'/':'/'+l+'/')+'guides/'+slug+'/';
 const hits=runReference(l,query,'search');
 assert(hits.startsWith('<li><a href="'+href+'">'),l+' conversation query '+query+' expected '+href+' first, got '+hits.slice(0,150));
 conversationQueries++;
}
console.log('PASS: '+conversationQueries+' conversation keyword forms return their intended first internal-search result.');

import {synonymAliases,expressionAliases} from '../content/word-expression-search.mjs';
let wordExpressionQueries=0;
for(const [l,topics] of Object.entries(synonymAliases))for(const [word,queries] of Object.entries(topics))for(const query of queries){
 const href=(l==='en'?'/':'/'+l+'/')+'thesaurus/'+word+'/';
 const hits=runReference(l,query,'search');
 assert(hits.startsWith('<li><a href="'+href+'">'),l+' synonym query '+query+' expected '+href+' first, got '+hits.slice(0,150));wordExpressionQueries++;
}
for(const [l,topics] of Object.entries(expressionAliases))for(const [slug,queries] of Object.entries(topics))for(const query of queries){
 const href=(l==='en'?'/':'/'+l+'/')+'guides/'+slug+'/';
 const hits=runReference(l,query,'search');
 assert(hits.startsWith('<li><a href="'+href+'">'),l+' expression query '+query+' expected '+href+' first, got '+hits.slice(0,150));wordExpressionQueries++;
}
console.log('PASS: '+wordExpressionQueries+' local and English word-choice search forms return their intended first internal-search result.');

import {practiceCopy} from '../content/practice-local.mjs';
let quizzes=0,practiceSearchQueries=0;
for(const [l,c] of Object.entries(practiceCopy)){
 for(const [i,t] of c.topics.entries()){
  const client=run(t.slug,l),m=client.map;
  const next=m['#practice-next'],retry=m['#practice-missed'],restart=m['#practice-restart'];
  assert.equal(m['#practice-interactive'].hidden,false);
  assert(next.disabled);assert.equal(m['#practice-question'].textContent,t.questions[0].sentence);
  const first=t.questions[0];client.choices[(first.correct+1)%first.options.length].handlers.click();
  assert(m['#practice-feedback'].innerHTML.includes(c.wrong));
  assert(!next.disabled);
  // Attempting another answer after submitting must not raise the score.
  client.choices[first.correct].handlers.click();
  assert(m['#practice-score'].textContent.endsWith('0 / '+t.questions.length));
  next.handlers.click();
  for(const item of t.questions.slice(1)){
   assert.equal(m['#practice-question'].textContent,item.sentence);assert(next.disabled);
   client.choices[item.correct].handlers.click();
   assert(m['#practice-feedback'].innerHTML.includes(item.note.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')));
   next.handlers.click();
  }
  assert(m['#practice-question'].textContent.endsWith((t.questions.length-1)+' / '+t.questions.length));assert.equal(m['#practice-progress'].value,t.questions.length);
  assert(next.hidden&&!retry.hidden&&!restart.hidden);
  retry.handlers.click();assert.equal(m['#practice-question'].textContent,first.sentence);assert.equal(m['#practice-progress'].max,1);
  client.choices[first.correct].handlers.click();next.handlers.click();
  assert(m['#practice-question'].textContent.endsWith('1 / 1'));assert(retry.hidden);
  restart.handlers.click();assert.equal(m['#practice-question'].textContent,first.sentence);assert.equal(m['#practice-progress'].max,t.questions.length);
  quizzes++;
  const path=(l==='en'?'/':'/'+l+'/')+'tools/'+t.slug+'/';
  for(const a of [...c.aliases[i+1],practiceCopy.en.topics[i].title]){
   const hits=runReference(l,a,'search');assert(hits.startsWith('<li><a href="'+path+'">'),l+' '+a+' first '+hits.slice(0,160));practiceSearchQueries++;
  }
 }
 for(const a of c.aliases[0]){
  const path=(l==='en'?'/':'/'+l+'/')+'tools/grammar-practice/';
  const hits=runReference(l,a,'search');assert(hits.startsWith('<li><a href="'+path+'">'),l+' '+a+' first '+hits.slice(0,160));practiceSearchQueries++;
 }
}
console.log('PASS: '+quizzes+' topic quizzes with wrong answer, score, missed-only retry and restart; '+practiceSearchQueries+' localized practice search forms.');

import {usageAliases} from '../content/usage-guides.mjs';
let usageQueryCount=0;
for(const [l,topics] of Object.entries(usageAliases))for(const [slug,queries] of Object.entries(topics))for(const a of queries){
 const href=(l==='en'?'/':'/'+l+'/')+'guides/'+slug+'/';
 const hits=runReference(l,a,'search');assert(hits.startsWith('<li><a href="'+href+'">'),l+' usage '+a+' first '+hits.slice(0,160));usageQueryCount++;
}
console.log('PASS: '+usageQueryCount+' native and English word-usage query forms lead to the intended internal search result.');

import {gameAliases,gameSlugs,idiomGuideSlug} from '../content/games.mjs';
import {gameCopy} from '../content/game-local.mjs';
let gameQueryCount=0;
for(const [l,groups] of Object.entries(gameAliases))for(const [i,aliases] of groups.entries())for(const a of aliases){
 const route=(l==='en'?'/':'/'+l+'/')+(i===3?'guides/'+idiomGuideSlug:'tools/'+gameSlugs[i])+'/';
 const hits=runReference(l,a,'search');assert(hits.startsWith('<li><a href="'+route+'">'),l+' game '+a+' first '+hits.slice(0,150));gameQueryCount++;
}
const gameScript=fs.readFileSync('assets/games.js','utf8');
function simulateGame(slug,l){
 const html=fs.readFileSync('dist/'+(l==='en'?'':l+'/')+'tools/'+slug+'/index.html','utf8'),data=JSON.parse(html.match(/id="page-data" type="application\/json">(.*?)<\/script>/s)[1]);
 function element(tag='div'){
  const e={tag,children:[],dataset:{},style:{setProperty(){}},classes:new Set(),value:'',textContent:'',hidden:false,disabled:false,checked:false,handlers:{},append(...xs){this.children.push(...xs)},replaceChildren(...xs){this.children=xs},focus(){},remove(){},setAttribute(){},addEventListener(k,f){this.handlers[k]=f},classList:{add(c){e.classes.add(c)}}};return e;
 }
 const nodes=Object.fromEntries([...html.matchAll(/id="([^"]+)"/g)].map(m=>['#'+m[1],element()]));
 nodes['#page-data'].textContent=JSON.stringify(data);
 const cvs=new Proxy({}, {get:(o,k)=>o[k]||(()=>{}),set:(o,k,v)=>(o[k]=v,true)});
 if(slug==='picker-wheel'){
  nodes['#picker-canvas'].getContext=()=>cvs;nodes['#wheel-items'].value='Alex\nSam';nodes['#wheel-colors'].value='0';nodes['#wheel-time'].value='3';
 }
 const levels=(data.game.levels||[]).map((_,i)=>({...element('button'),dataset:{level:String(i)}}));
 const root={querySelector:s=>nodes[s]||null,querySelectorAll:s=>s==='[data-level]'?levels:[],requestFullscreen(){}};
 vm.runInNewContext(gameScript,{document:{documentElement:{lang:l},querySelector:s=>s==='[data-game]'?root:nodes[s]||null,createElement:element},matchMedia:()=>({matches:true}),crypto:{getRandomValues(a){a.fill(0);return a}},setTimeout:()=>{},performance:{now:()=>0},console});
 return {nodes,levels,data};
}
for(const l of Object.keys(gameAliases)){
 let {nodes:m}=simulateGame('picker-wheel',l);
 m['#wheel-items'].value='Alpha *3\nBeta';m['#wheel-items'].handlers.input();m['#wheel-spin'].onclick();
 assert.equal(m['#wheel-winner'].textContent,'Alpha');assert.equal(m['#wheel-history'].children.length,1);
 m['#wheel-drop'].onclick();assert.equal(m['#wheel-items'].value,'Beta');assert(m['#wheel-spin'].disabled);
 m['#wheel-presets'].handlers.change({target:{value:'yesno'}});assert(m['#wheel-items'].value.includes(gameCopy[l].yesno[0]));m['#wheel-remove'].checked=true;m['#wheel-spin'].onclick();assert.equal(m['#wheel-items'].value.split('\n').length,1);m['#wheel-wipe'].onclick();assert.equal(m['#wheel-history'].children.length,0);
 m['#wheel-presets'].handlers.change({target:{value:'letters'}});assert.equal(m['#wheel-items'].value.split('\n').length,26);m['#wheel-presets'].handlers.change({target:{value:'days'}});assert.equal(m['#wheel-items'].value.split('\n').length,7);m['#wheel-presets'].handlers.change({target:{value:'idioms'}});assert.equal(m['#wheel-items'].value.split('\n').length,8);m['#wheel-mystery'].checked=true;m['#wheel-mystery'].handlers.change();
 for(const slug of ['grammar-fireworks','english-idioms-quiz']){
  const c=simulateGame(slug,l),n=c.nodes;c.levels[0].onclick();
  const questions=c.data.game.levels[0].questions;
  for(let i=0;i<8;i++){const q=questions.find(q=>q.sentence===n['#game-question'].textContent);assert(q);const item=n['#game-options'].children.find(b=>Number(b.dataset.index)===(i===0?(q.correct+1)%q.options.length:q.correct));item.onclick();assert(!n['#game-next'].disabled);n['#game-next'].onclick()}
  assert.equal(n['#game-final-score'].textContent,'7 / 8');n['#game-missed'].onclick();const q=questions.find(q=>q.sentence===n['#game-question'].textContent);n['#game-options'].children.find(b=>Number(b.dataset.index)===q.correct).onclick();n['#game-next'].onclick();assert.equal(n['#game-final-score'].textContent,'1 / 1');
 }
}
console.log('PASS: '+gameQueryCount+' localized game search forms; picker removal/history/presets, quiz scoring and missed-only retry across all 17 locales (mock DOM).');

import {publicRecoveryEntries,publicRecoveryAliases} from '../content/public-search-recovery.mjs';
import {publicRecoveryTranslations} from '../content/public-search-local.mjs';
let publicQueryCount=0;
for(const l of Object.keys(publicRecoveryTranslations).concat('en')){
 const prefix=l==='en'?'/':'/'+l+'/';
 for(const [term,slug] of publicRecoveryEntries){
  const queries=[...publicRecoveryAliases[term],...(l==='en'?[]:[publicRecoveryTranslations[l][term].title])];
  for(const query of queries){
   const hits=runReference(l,query,'search');
   assert(hits.startsWith('<li><a href="'+prefix+slug+'/">'),l+' '+query+' expected '+slug+' got '+hits.slice(0,180));
   publicQueryCount++;
  }
 }
}
console.log('PASS: '+publicQueryCount+' new dictionary query forms lead to intended first internal search result.');

import {followupEntries,followupAliases} from "../content/citation-followup.mjs";
import {followupTranslations} from "../content/citation-followup-local.mjs";
let followupQueries=0;
for(const l of Object.keys(followupTranslations).concat("en")){
 const prefix=l==="en"?"/":"/"+l+"/";
 for(const [term,slug] of [...followupEntries.map(e=>e.slice(0,2)),["TLC","tlc-meaning-in-text"]]){
  if(l!=="en"&&!followupTranslations[l]?.[term])continue;
  for(const query of [...followupAliases[term],...(l==="en"?[]:[followupTranslations[l][term].title])]){
   const hits=runReference(l,query,"search");
   assert(hits.startsWith('<li><a href="'+prefix+slug+'/">'),l+" "+query+" expected "+slug+" got "+hits.slice(0,180));followupQueries++;
  }
 }
}
console.log("PASS: "+followupQueries+" citation follow-up search forms resolve to their canonical reference.");

import {worksheetDiscovery} from '../content/worksheet-discovery.mjs';
let worksheetQueries=0;
for(const [l,copy] of Object.entries(worksheetDiscovery)){
 const href=(l==='en'?'':"/"+l)+"/tools/printable-english-worksheets/";
 for(const query of [copy.title,...copy.aliases]){
  const hits=runReference(l,query,'search');assert(hits.startsWith('<li><a href="'+href+'">'),l+" worksheet intent "+query+" "+hits.slice(0,140));
  worksheetQueries++;
 }
}
console.log("PASS: "+worksheetQueries+" localized printable worksheet search forms.");
