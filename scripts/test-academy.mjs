import fs from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {createHash} from 'node:crypto';
import {academyPaths,academySearch} from '../content/academy-pages.mjs';
import {academyCopy,verbTips} from '../content/academy-local.mjs';
import {vocabulary,verbs,verbQuestions,spellingRows} from '../content/academy-data.mjs';
import {verbGlosses,studyIntent} from '../content/study-discovery.mjs';
import {locales} from '../content/locales.mjs';
import {worksheetDiscovery,worksheetHash} from '../content/worksheet-discovery.mjs';
const code=fs.readFileSync('assets/academy.js','utf8'),langs=Object.keys(locales);
const read=(l,s)=>fs.readFileSync('dist/'+(l==='en'?'':l+'/')+(s?s+'/':'')+'index.html','utf8');
const data=html=>JSON.parse(html.match(/id="page-data" type="application\/json">(.*?)<\/script>/s)[1]);
const el=()=>({textContent:'',children:[],hidden:false,disabled:false,value:'0',checked:false,dataset:{},listeners:{},append(...e){this.children.push(...e)},replaceChildren(...e){this.children=e;this.textContent=''},addEventListener(k,f){this.listeners[k]=f},removeAttribute(k){delete this[k]},focus(){}});
function run(d,l,date='2026-12-28T08:00:00Z',hash=''){
 const map=new Map(),get=id=>{if(!map.has(id))map.set(id,el());return map.get(id)},$=id=>get('academy-'+id);
 get('page-data').textContent=JSON.stringify(d);let prints=0;const location={hash},events={};
 class TestDate extends Date{constructor(...args){super(...(args.length?args:[date]))}}
 vm.runInNewContext(code,{document:{getElementById:get,createElement:el,documentElement:{lang:l}},Date:TestDate,Intl,Math,window:{location,history:{replaceState(_state,_title,url){location.hash=url}},addEventListener(k,fn){events[k]=fn},print(){prints++}}});
 return {$,click:id=>$(id).listeners.click(),change:id=>$(id).listeners.change(),location,hashChange:hash=>{location.hash=hash;events.hashchange()},get prints(){return prints}};
}
function checkQuiz(x,qs,length,wrongFirst=false){
 const prompts=[];
 for(let i=0;i<length;i++){
  const prompt=x.$('prompt').textContent,q=qs.find(q=>q.sentence===prompt);assert(q,prompt);prompts.push(prompt);
  assert.equal(x.$('options').children.length,4);
  const correct=q.options[0],choice=x.$('options').children.find(b=>wrongFirst&&i===0?b.textContent!==correct:b.textContent===correct);assert(choice);choice.listeners.click();assert.equal(choice.dataset.result,wrongFirst&&i===0?'wrong':'correct');assert(!x.$('feedback').hidden);assert(x.$('feedback').children[1].textContent.includes(correct));x.click('next');
 }
 assert.equal(x.$('prompt').textContent,(length-(wrongFirst?1:0))+' / '+length);assert(!x.$('restart').hidden);assert.equal(new Set(prompts).size,length);
 return prompts;
}
let pageCount=0;
assert.equal(verbs.length,28);assert.equal(verbQuestions().length,56);assert.equal(spellingRows.length,18);
for(const l of langs){
 const c=academyCopy[l],v=vocabulary(l),qv=verbQuestions(),pre=l==='en'?'':'/'+l;
 assert(c.titles.length===6&&c.descs.length===6&&c.tips.length===4&&c.games.length===4);assert(verbTips[l]);
 assert.equal(v.length,30);assert.equal(new Set(v.map(x=>x.word)).size,30);
 for(const q of [...v,...qv]){assert(q.meaning&&q.sentence.includes('___')&&q.options.length===4);assert.equal(new Set(q.options).size,4);}
 for(let i=0;i<3;i++)assert.equal(v.filter(q=>q.level===i).length,10);
 const search=data(read(l,'search')).entries,links=academySearch(l,(lang,s)=>pre+'/'+s+'/');
 for(const [i,slug] of academyPaths.entries()){
  const html=read(l,slug),url=pre+'/'+slug+'/';assert(html.includes('rel="canonical" href="https://www.lexraa.com'+url+'"'));
  for(const alt of langs)assert(html.includes('hreflang="'+alt+'" href="https://www.lexraa.com'+(alt==='en'?'':'/'+alt)+'/'+slug+'/"'));
  assert(read(l,'').includes('href="'+url+'"'));assert(read(l,'tools').includes('href="'+url+'"'));assert(read(l,'guides').includes('href="'+url+'"'));
  const entry=search.find(e=>e.path===url);assert(entry);for(const alias of links[i].aliases)assert(entry.aliases.includes(alias));
  assert(fs.readFileSync('dist/sitemap-'+l+'.xml','utf8').includes('<loc>https://www.lexraa.com'+url+'</loc>'));
  const hash=createHash('sha256').update(fs.readFileSync('assets/academy.css')).digest('hex').slice(0,16);assert(html.includes('/assets/academy.'+hash+'.css'));
  if(i<4){
   assert(html.includes('WebApplication'));const d=data(html),x=run(d,l);
   if(i===0){
    for(let level=0;level<3;level++){
     x.$('mode').value=String(level);x.click('start');checkQuiz(x,v.filter(q=>q.level===level),10,level===0);
     if(level===0){assert(!x.$('review').hidden);x.click('review');checkQuiz(x,v,1);}
     x.click('restart');
    }
   }else if(i===1){
    const prompts=checkQuiz(x,v,6);const same=checkQuiz(run(d,l),v,6);
    assert.deepEqual(prompts,same);const tomorrow=checkQuiz(run(d,l,'2026-12-29T08:00:00Z'),v,6);assert.notDeepEqual(prompts,tomorrow);
   }else if(i===2){
    for(let mode=0;mode<3;mode++){
     x.$('mode').value=String(mode);x.click('start');const prompts=checkQuiz(x,mode?qv.filter(q=>q.form===mode):qv,10);
     if(!mode)assert.equal(new Set(prompts.map(p=>qv.find(q=>q.sentence===p).word)).size,10);x.click('restart');
    }
    assert(html.includes('was / were')&&html.includes('got / gotten'));
    assert.equal(verbGlosses(l).length,28);assert(verbGlosses(l).every(Boolean));assert.equal(d.academy.verbTable.length,28);
    assert.equal((html.match(/id="academy-verb-row-/g)||[]).length,28);assert(html.includes('href="'+pre+'/tools/printable-english-worksheets/#worksheet-irregular-verbs"'));
    assert(!x.$('verb-filter').hidden);
    for(const query of ['went',verbGlosses(l)[0],'zzzzzzzz','']){
     x.$('verb-search').value=query;x.$('verb-search').listeners.input();
     const visible=d.academy.verbTable.filter((_,k)=>!x.$('verb-row-'+k).hidden);
     if(query==='went')assert(visible.some(row=>row[0]==='go'));
     else if(query===verbGlosses(l)[0])assert(visible.some(row=>row[0]==='be'));
     else assert.equal(visible.length,query?0:28);
     assert(x.$('verb-count').textContent.endsWith(visible.length+' / 28'));
    }
    for(const alias of studyIntent[l][1].split(';'))assert(entry.aliases.includes(alias));
   }else{
    for(let mode=0;mode<17;mode++){x.$('sheet').value=String(mode);x.change('sheet');assert.equal(x.$('sheet-items').children.length,mode===4?12:10);assert.equal(x.$('sheet-answer-list').children.length,mode===4?12:10);assert(x.$('sheet-answers').hidden);if(mode===3)assert(x.$('sheet-answer-list').children.some(n=>n.textContent==='got / gotten'));if(mode>=5){const sheet=d.academy.grammarSheets[mode-5];assert.equal(sheet.questions.length,10);assert.equal(new Set(sheet.questions.map(q=>q.sentence)).size,10);assert(html.includes('href="'+pre+'/tools/'+sheet.slug+'/"'));assert.equal(x.$('sheet-title').textContent,sheet.title);assert.deepEqual(x.$('sheet-answer-list').children.map(n=>n.textContent),sheet.questions.map(q=>q.options[q.correct]));}}
    assert.equal(d.academy.sheetKeys.length,17);
    assert.equal(new Set(d.academy.sheetKeys).size,17);
    assert(html.includes('class="academy-worksheet-catalog academy-print-settings"'));
    assert(html.includes(worksheetDiscovery[l].heading.replaceAll('&','&amp;').replaceAll("'","&#39;")));
    const catalog=html.split('class="academy-worksheet-catalog academy-print-settings"')[1].split('</section>')[0];
    for(const [mode,key] of d.academy.sheetKeys.entries()){
     const hash=worksheetHash(key),direct=run(d,l,'2026-12-28T08:00:00Z',hash);
     assert(catalog.includes('href="'+hash+'"'),l+' '+key);
     assert.equal(direct.$('sheet').value,String(mode));
     assert.equal(direct.$('sheet-items').children.length,mode===4?12:10);
     if(mode>=5){
      const sheet=d.academy.grammarSheets[mode-5];
      assert.equal(direct.$('sheet-title').textContent,sheet.title);
      assert(direct.$('sheet-items').children[0].textContent===sheet.questions[0].sentence);
      assert(read(l,'tools/'+sheet.slug).includes('href="'+url+hash+'"'),l+' exercise to specific worksheet');
     }
    }
    for(const slug of ['present-simple-vs-present-continuous-exercises','past-simple-vs-present-perfect-exercises'])assert(read(l,'tools/'+slug).includes('href="'+url+worksheetHash('english-tenses-quiz')+'"'));
    const invalid=run(d,l,'2026-12-28T08:00:00Z','#worksheet-invalid');assert.equal(invalid.$('sheet').value,'0');
    x.hashChange(worksheetHash('modal-verbs-exercises'));assert.equal(x.$('sheet-title').textContent,d.academy.grammarSheets.find(w=>w.slug==='modal-verbs-exercises').title);
    x.$('sheet').value='4';x.change('sheet');assert.equal(x.location.hash,worksheetHash('spelling'));
    x.$('key').checked=true;x.change('key');assert(!x.$('sheet-answers').hidden);x.click('print');assert.equal(x.prints,1);
   }
  }else{
   assert(html.includes('"@type":"Article"'));assert(!html.includes('/assets/academy.'+createHash('sha256').update(code).digest('hex').slice(0,16)+'.js'));
   if(i===4)for(const [word] of spellingRows)assert(html.includes(word));
   else assert.equal((html.match(/class="academy-activity"/g)||[]).length,4);
  }
  pageCount++;
 }
}
assert.equal(pageCount,102);
console.log('PASS: 102 learning pages across 17 languages, 30 vocabulary items, 56 verb forms, deterministic daily practice, seventeen printable worksheets, 18 spellings, four activities, canonicals, local search aliases, links and sitemaps; 289 shareable worksheet selections and 238 topic-specific worksheet links.');
