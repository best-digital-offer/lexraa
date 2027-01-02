(()=> {
'use strict';
const page=JSON.parse(document.getElementById('page-data').textContent),s=page.study;if(!s)return;
const {kind,copy:c,items}=s,t=page.ui,$=id=>document.getElementById('study-'+id);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const el=(tag,txt)=>{const n=document.createElement(tag);n.textContent=txt;return n;};
const show=(id,yes=true)=>{$(id).hidden=!yes;};
const on=(id,fn)=>$(id).addEventListener('click',fn);
if(kind===4){
 let teams=[];
 const generate=()=>{
  const names=$('names').value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean),count=Number($('count').value);
  $('teams').replaceChildren();show('copy',false);teams=[];
  if(names.length<2||names.length>200||names.some(n=>n.length>120)||!Number.isInteger(count)||count<2||count>names.length){$('status').textContent=c.invalid;return;}
  teams=Array.from({length:count},()=>[]);shuffle(names).forEach((name,i)=>teams[i%count].push(name));
  teams.forEach((members,i)=>{const card=el('section','');card.className='study-team';card.append(el('h3',c.team+' '+(i+1)+' ('+members.length+')'));const ol=el('ol','');members.forEach(n=>ol.append(el('li',n)));card.append(ol);$('teams').append(card);});
  $('status').textContent=t.results+' · '+names.length+' / '+count;show('copy');
 };
 on('generate',generate);
 const reset=()=>{teams=[];$('teams').replaceChildren();$('status').textContent='';show('copy',false);};
 $('names').addEventListener('input',reset);$('count').addEventListener('input',reset);
 on('copy',async()=>{if(!teams.length)return;const text=teams.map((m,i)=>c.team+' '+(i+1)+'\n'+m.join('\n')).join('\n\n');try{await navigator.clipboard.writeText(text);$('status').textContent=c.copied;}catch{const area=el('textarea',text);area.value=text;$('teams').prepend(area);area.select();}});
 return;
}
let round=[],pos=0,score=0,missed=[],locked=false,solution='',question=null;
const hideActions=()=>['hint','skip','reveal','known','review','next','missed','restart'].forEach(id=>show(id,false));
const begin=list=>{round=shuffle(list);pos=0;score=0;missed=[];render();};
const update=()=>{$('progress-label').textContent=Math.min(pos+1,round.length)+' / '+round.length;$('progress').max=round.length;$('progress').value=pos;$('score').textContent=(kind===1?c.known:t.correct)+' '+score;};
const addExample=w=>{const line=el('p',w.example);line.lang='en';line.dir='ltr';$('feedback').append(line);};
const explain=(w,prefix)=>{$('feedback').replaceChildren(el('strong',prefix),el('p',w.word+' — '+w.meaning));addExample(w);if(kind===2)$('feedback').append(el('p',w.note));show('feedback');};
const render=()=>{
 hideActions();locked=false;$('options').replaceChildren();$('feedback').replaceChildren();show('feedback',false);$('clue').replaceChildren();show('form',false);$('answer').value='';$('answer').disabled=false;$('form').querySelector('button').disabled=false;
 update();
 if(pos>=round.length){
  locked=true;$('progress').value=round.length;$('prompt-label').textContent=c.complete;$('prompt').textContent=score+' / '+round.length;$('prompt').removeAttribute('lang');$('prompt').removeAttribute('dir');show('restart');if(missed.length)show('missed');return;
 }
 question=round[pos];const w=question;
 $('prompt').removeAttribute('lang');$('prompt').removeAttribute('dir');$('prompt-label').textContent=t.meaning;
 if(kind===0){
  let letters=shuffle([...w.word]).join('');if(letters===w.word)letters=w.word.slice(1)+w.word[0];
  $('prompt').textContent=w.meaning;const line=el('span',letters.toUpperCase());line.className='study-letters';line.lang='en';line.dir='ltr';$('clue').append(line);solution=w.word;show('form');show('hint');show('skip');return;
 }
 if(kind===1){
  $('prompt-label').textContent='';$('prompt').textContent=w.word;$('prompt').lang='en';$('prompt').dir='ltr';show('reveal');return;
 }
 let options;
 if(kind===2){
  const opposite=w.opposite&&pos%2===1;solution=opposite?w.opposite:w.synonym;$('prompt-label').textContent=opposite?c.opposite:c.synonym;$('prompt').textContent=w.word;$('prompt').lang='en';$('prompt').dir='ltr';$('clue').textContent=w.meaning;options=[solution,...w.distractors];
 }else{
  solution=w.word;$('prompt-label').textContent=c.spelling;$('prompt').textContent=w.meaning;options=[solution,...w.spellings];
 }
 shuffle(options).forEach(value=>{const b=el('button',value);b.type='button';b.className='study-option';b.addEventListener('click',()=>grade(value));$('options').append(b);});show('skip');
};
const grade=value=>{
 if(locked)return;
 locked=true;const right=value.trim().toLowerCase()===solution.toLowerCase();
 if(right)score++;else missed.push(question);
 $('score').textContent=t.correct+' '+score;$('progress').value=pos+1;
 $('answer').disabled=true;$('form').querySelector('button').disabled=true;
 for(const b of $('options').children){b.disabled=true;if(b.textContent===solution)b.dataset.result='correct';else if(b.textContent===value)b.dataset.result='wrong';}
 hideActions();explain(question,(right?t.correct:c.wrong)+' · '+solution);show('next');
};
$('form').addEventListener('submit',e=>{e.preventDefault();if($('answer').value.trim())grade($('answer').value);});
on('hint',()=>{if(!locked){$('feedback').textContent=c.hint+': '+question.word[0].toUpperCase()+'… ('+question.word.length+')';show('feedback');}});
on('skip',()=>grade(''));
on('next',()=>{pos++;render();});
on('reveal',()=>{if(locked||kind!==1)return;explain(question,t.meaning);show('reveal',false);show('known');show('review');});
function mark(known){if(locked||kind!==1||$('known').hidden)return;locked=true;if(known)score++;else missed.push(question);pos++;render();}
on('known',()=>mark(true));on('review',()=>mark(false));
const selectedItems=()=>kind===1&&['0','1','2'].includes($('deck').value)?items.filter(w=>w.level===Number($('deck').value)):items;
if(kind===1)$('deck').addEventListener('change',()=>begin(selectedItems()));
on('restart',()=>begin(selectedItems()));on('missed',()=>{if(missed.length)begin(missed);});
begin(selectedItems());
})();
