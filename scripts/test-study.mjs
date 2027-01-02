import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
import {locales} from '../content/locales.mjs';import {studySlugs,studyData} from '../content/study-tools.mjs';import {vocabulary} from '../content/academy-data.mjs';import {studyIntent} from '../content/study-discovery.mjs';
import {studyCopy} from '../content/study-local.mjs';
const code=fs.readFileSync('assets/study.js','utf8'),langs=Object.keys(locales);
const read=(l,s)=>fs.readFileSync('dist/'+(l==='en'?'':l+'/')+(s?s+'/':'')+'index.html','utf8');
const data=html=>JSON.parse(html.match(/id="page-data" type="application\/json">(.*?)<\/script>/s)[1]);
const element=()=>({textContent:'',children:[],hidden:false,disabled:false,value:'',dataset:{},listeners:{},append(...e){this.children.push(...e)},prepend(e){this.children.unshift(e)},replaceChildren(...e){this.children=e;this.textContent=''},addEventListener(k,f){this.listeners[k]=f},removeAttribute(k){delete this[k]},querySelector(){return this.button??=element()},select(){}});
function run(d){
 const map=new Map(),get=id=>{if(!map.has(id))map.set(id,element());return map.get(id)},$=id=>get('study-'+id);
 get('page-data').textContent=JSON.stringify(d);let copied='';
 const ctx={document:{getElementById:get,createElement:element},navigator:{clipboard:{async writeText(x){copied=x}}},Math};
 vm.runInNewContext(code,ctx);
 return {$,click:id=>$(id).listeners.click(),submit:()=>$('form').listeners.submit({preventDefault(){}}),get copied(){return copied}};
}
let pages=0;
for(const l of langs){
 assert.equal(studyCopy[l].titles.length,5);assert.equal(studyCopy[l].descs.length,5);
 assert(studyData(l).every(w=>w.meaning&&w.note&&w.example&&w.spellings.length===3&&w.distractors.length===3));assert.equal(studyData(l).length,18);
 const search=data(read(l,'search')).entries,pre=l==='en'?'':'/'+l;
 for(const [i,slug] of studySlugs.entries()){
  const html=read(l,'tools/'+slug),url=pre+'/tools/'+slug+'/',d=data(html);
  assert.equal(d.study.kind,i);assert.equal(d.study.items.length,i===1?30:18);
  assert(html.includes('rel="canonical" href="https://www.lexraa.com'+url+'"'));
  for(const alt of langs)assert(html.includes('hreflang="'+alt+'" href="https://www.lexraa.com'+(alt==='en'?'':'/'+alt)+'/tools/'+slug+'/"'));
  assert(html.includes('/assets/study.')&&html.includes('WebApplication'));
  assert(read(l,'').includes('href="'+url+'"'));assert(read(l,'tools').includes('href="'+url+'"'));
  assert(search.some(e=>e.path===url));assert(fs.readFileSync('dist/sitemap-'+l+'.xml','utf8').includes('<loc>https://www.lexraa.com'+url+'</loc>'));
  const {$,click,submit}=run(d);
  if(i===0){
   const w=d.study.items.find(w=>w.meaning===$('prompt').textContent);assert(w);assert.notEqual($('clue').children[0].textContent,w.word.toUpperCase());assert.equal([...$('clue').children[0].textContent.toLowerCase()].sort().join(''),[...w.word].sort().join(''));
   click('hint');assert(!$('feedback').hidden);$('answer').value=w.word;submit();assert($('feedback').children[0].textContent.includes(d.ui.correct));assert(!$('next').hidden);click('next');
  }else if(i===1){
   const w=$('prompt').textContent;click('reveal');assert(!$('known').hidden);assert($('feedback').children.length>=3);click('known');assert.notEqual($('prompt').textContent,w);click('reveal');click('review');
   assert.equal(d.study.items.length,30);assert.deepEqual(d.study.items.map(w=>w.word),vocabulary(l).map(w=>w.word));assert(html.includes('id="study-deck"'));
   for(const alias of studyIntent[l][0].split(';'))assert(search.some(e=>e.path===url&&e.aliases.includes(alias)));
   for(const [k,key] of ['starter','developing','challenge'].entries()){
    $('deck').value=String(k);$('deck').listeners.change();assert.equal($('progress-label').textContent,'1 / 10');
    const seen=new Set();
    for(let n=0;n<10;n++){const word=$('prompt').textContent,card=d.study.items.find(w=>w.word===word);assert.equal(card.level,k);seen.add(word);click('reveal');assert.equal($('feedback').children[2].textContent,card.example);click(n===0?'review':'known');}
    assert.equal(seen.size,10);assert.equal($('prompt').textContent,'9 / 10');click('missed');assert.equal($('progress-label').textContent,'1 / 1');click('reveal');click('known');click('restart');assert.equal($('progress-label').textContent,'1 / 10');
    assert(html.includes('href="'+pre+'/tools/printable-english-worksheets/#worksheet-vocabulary-'+key+'"'));
   }
   $('deck').value='all';$('deck').listeners.change();assert.equal($('progress-label').textContent,'1 / 30');
  }else if(i===2||i===3){
   for(let j=0;j<18;j++){
    const w=i===2?d.study.items.find(w=>w.word===$('prompt').textContent):d.study.items.find(w=>w.meaning===$('prompt').textContent);
    assert(w);const correct=i===3?w.word:($('prompt-label').textContent===d.study.copy.opposite?w.opposite:w.synonym);
    assert.equal($('options').children.length,4);const b=$('options').children.find(b=>b.textContent===correct);assert(b);b.listeners.click();assert.equal(b.dataset.result,'correct');click('next');
   }
   assert.equal($('prompt').textContent,'18 / 18');assert(!$('restart').hidden);click('restart');
  }else{
   $('names').value='Alex\nSam\nAlex\n<imaginary>\nJordan';$('count').value='3';click('generate');const teams=$('teams').children;assert.equal(teams.length,3);const sizes=teams.map(t=>t.children[1].children.length);assert.equal(Math.max(...sizes)-Math.min(...sizes),1);const all=teams.flatMap(t=>t.children[1].children.map(n=>n.textContent));assert.equal(all.filter(n=>n==='Alex').length,2);assert(all.includes('<imaginary>'));assert.equal(all.length,5);
   $('count').value='6';click('generate');assert.equal($('teams').children.length,0);assert($('copy').hidden);
  }
  pages++;
 }
}
assert.equal(pages,85);
console.log('PASS: 85 study tool routes, 17 languages, locale metadata, search, linking, sitemap and game behavior, including balanced teams and duplicate names.');
