(()=>{
'use strict';
const page=JSON.parse(document.getElementById('page-data').textContent),d=page.academy;if(!d)return;
const {kind,copy:c,vocab,verbs,spelling,grammarSheets,study:st}=d,t=page.ui,$=id=>document.getElementById('academy-'+id);
const node=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;return n;};
const on=(id,fn)=>$(id).addEventListener('click',fn);
const show=(id,yes=true)=>{$(id).hidden=!yes;};
const shuffle=(list,random=Math.random)=>{const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const rotate=(a,i)=>{const k=(i*3+1)%a.length;return [...a.slice(k),...a.slice(0,k)]};
if(kind===3){
 const draw=()=>{
  const mode=Number($('sheet').value),items=$('sheet-items'),answers=$('sheet-answer-list');items.replaceChildren();answers.replaceChildren();
  let qs;
  if(mode<3){
   $('sheet-title').textContent=c.vocab+' — '+[c.starter,c.developing,c.challenge][mode];$('sheet-instruction').textContent=c.vocabInstruction;
   qs=vocab.filter(q=>q.level===mode).map((q,i)=>({prompt:q.sentence,clue:rotate(q.options,i).join(' / '),answer:q.word}));
  }else if(mode===3){
   $('sheet-title').textContent=c.verbs;$('sheet-instruction').textContent=c.verbInstruction;
   qs=Array.from({length:10},(_,i)=>verbs[(i*4)+(i%2)]).map(q=>({prompt:q.sentence,clue:q.word+' · '+(q.form===1?c.past:c.participle),answer:q.word==='get'&&q.form===2?'got / gotten':q.options[0]}));
  }else if(mode===4){
   $('sheet-title').textContent=c.spelling;$('sheet-instruction').textContent=c.spellingInstruction;
   qs=spelling.slice(0,12).map(([word,bad])=>({prompt:bad.split(' / ')[0]+' → ____________________',answer:word}));
  }else{
   const sheet=grammarSheets[mode-5];
   $('sheet-title').textContent=sheet.title;$('sheet-instruction').textContent=c.vocabInstruction;
   qs=sheet.questions.map((q,i)=>({prompt:q.sentence,clue:rotate(q.options,i).join(' / '),answer:q.options[q.correct]}));
  }
  qs.forEach(q=>{const li=node('li',q.prompt);if(q.clue){li.append(document.createElement('br'),node('small',q.clue));}items.append(li);answers.append(node('li',q.answer));});
  show('sheet-answers',$('key').checked);
 };
 const keys=d.sheetKeys||[];
 const readHash=(scroll=false)=>{
  const hash=window.location?.hash||'',index=keys.findIndex(key=>hash==='#worksheet-'+key);
  if(index<0)return false;
  $('sheet').value=String(index);draw();
  if(scroll)$('sheet').scrollIntoView?.({block:'center'});
  return true;
 };
 $('sheet').addEventListener('change',()=>{draw();const key=keys[Number($('sheet').value)];if(key)window.history?.replaceState(null,'','#worksheet-'+key)});
 $('key').addEventListener('change',draw);on('print',()=>window.print());
 window.addEventListener?.('hashchange',()=>readHash(true));if(!readHash())draw();return;
}
if(kind===2&&d.verbTable?.length){
 show('verb-filter');
 const fold=value=>value.normalize('NFD').replace(/(\p{Script=Latin})\p{M}+/gu,'$1').toLowerCase().trim();
 const filter=()=>{
  const query=fold($('verb-search').value);let count=0;
  d.verbTable.forEach((cells,i)=>{const match=fold(cells.join(' ')).includes(query);show('verb-row-'+i,match);if(match)count++;});
  $('verb-count').textContent=t.results+' '+count+' / '+d.verbTable.length;
 };
 $('verb-search').addEventListener('input',filter);
}
let round=[],index=0,score=0,missed=[],locked=false,mode=0,dailyDate='';
function dailySet(){
 const date=new Date(),day=Math.floor(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000);
 let state=day>>>0;const random=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;};
 try{dailyDate=new Intl.DateTimeFormat(document.documentElement.lang,{dateStyle:'long'}).format(date);}catch{dailyDate=date.toLocaleDateString();}
 return shuffle([0,1,2].flatMap(i=>shuffle(vocab.filter(q=>q.level===i),random).slice(0,2)),random);
}
function questionSet(){
 if(kind===1)return dailySet();
 if(kind===0)return shuffle(vocab.filter(q=>q.level===mode));
 if(mode===1||mode===2)return shuffle(verbs.filter(q=>q.form===mode)).slice(0,10);
 // Pick ten distinct verbs, half past-simple and half past-participle.
 const bases=shuffle([...new Set(verbs.map(q=>q.word))]).slice(0,10);
 return shuffle(bases.map((word,i)=>verbs.find(q=>q.word===word&&q.form===(i<5?1:2))));
}
function begin(list){round=[...list];index=0;score=0;missed=[];show('setup',false);show('round');render();}
function render(){
 locked=false;show('next',false);show('review',false);show('restart',false);show('feedback',false);$('feedback').replaceChildren();$('options').replaceChildren();
 $('progress').max=round.length;$('progress').value=index;$('score').textContent=c.score+' '+score;$('count').textContent=Math.min(index+1,round.length)+' / '+round.length;
 if(index===round.length){
  locked=true;$('prompt-label').textContent=st.complete;$('prompt').textContent=score+' / '+round.length;$('prompt').removeAttribute('lang');$('prompt').removeAttribute('dir');show('restart');if(missed.length)show('review');return;
 }
 const q=round[index];$('prompt-label').textContent=kind===2?c.base+': '+q.word+' · '+(q.form===1?c.past:c.participle):kind===1?c.daily+' · '+dailyDate:[c.starter,c.developing,c.challenge][q.level];$('prompt').textContent=q.sentence;$('prompt').lang='en';$('prompt').dir='ltr';
 shuffle(q.options).forEach(option=>{const b=node('button',option);b.type='button';b.className='academy-choice';b.addEventListener('click',()=>answer(option));$('options').append(b);});
}
function answer(choice){
 if(locked)return;locked=true;const q=round[index],correct=q.options[0],right=choice===correct;
 if(right)score++;else missed.push(q);
 $('score').textContent=c.score+' '+score;$('progress').value=index+1;
 for(const b of $('options').children){b.disabled=true;if(b.textContent===correct)b.dataset.result='correct';else if(b.textContent===choice)b.dataset.result='wrong';}
 const sentence=node('p',q.sentence.replace('___',correct));sentence.lang='en';sentence.dir='ltr';
 const meaning=node('p',q.meaning);if(kind===2){meaning.lang='en';meaning.dir='ltr';}
 $('feedback').append(node('strong',(right?t.correct:st.wrong)+' · '+correct),sentence,meaning);show('feedback');show('next');
}
on('start',()=>{mode=Number($('mode').value);begin(questionSet());});
on('next',()=>{index++;render();$('prompt').focus();});
on('review',()=>{if(missed.length)begin(shuffle(missed));});
on('restart',()=>{if(kind===1){begin(questionSet());return;}show('round',false);show('setup');$('mode').focus();});
if(kind===1)begin(questionSet());
})();
