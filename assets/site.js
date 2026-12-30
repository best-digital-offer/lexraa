"use strict";
const q=(s)=>document.querySelector(s),qa=(s)=>[...document.querySelectorAll(s)], locale=document.documentElement.lang;
const data=JSON.parse(q("#page-data")?.textContent||"{}"), ui=data.ui||{}, tool=data.toolCopy||[];
const normalize=s=>String(s).normalize("NFKC").toLowerCase().replace(/\u0307/g,"").replace(/ı/g,"i").trim();
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const tidy=s=>normalize(s).replace(/[?¿!¡？。！؟"“”‘’]+/gu," ").trim().replace(/\s+/gu," ");
// Specific wrappers first, so a short generic phrase cannot consume a longer localized query.
const queryWrappers=[...(ui.queryTitles||[]),ui.title||""].map(template=>String(template).split("{term}")).filter(p=>p.length===2).map(p=>p.map(tidy)).filter(([a,b])=>a||b).sort((a,b)=>(b[0].length+b[1].length)-(a[0].length+a[1].length));
let lastQuery,lastCore;
function queryCore(query){
 if(query===lastQuery&&lastCore!==undefined)return lastCore;
 let value=tidy(query);
 for(const [prefix,suffix] of queryWrappers){
  if((!prefix||value.startsWith(prefix))&&(!suffix||value.endsWith(suffix))){
   const candidate=value.slice(prefix.length,suffix?value.length-suffix.length:undefined).trim();
   if(candidate){value=candidate;break;}
  }
 }
 value=value.replace(/^(?:synonyms? (?:for|of)\s+|antonyms? (?:for|of)\s+|what does\s+|what is\s+|meaning of\s+)/i,"").replace(/\s+(?:meaning(?: in text(?:ing)?| in chat| in slang)?|mean(?: in text(?:ing)?| in chat| in slang)?|full form|stands for|synonyms?|antonyms?)$/i,"").trim();
 lastQuery=query;lastCore=value;return value;
}
function rank(x,query){
 const raw=tidy(query),core=queryCore(query),term=tidy(x.term),full=tidy(x.full),body=tidy((x.meaning||"")+" "+(x.search||""));
 if(!raw)return 1;
 if(term===raw||term===core)return 100;
 if(full===raw||full===core)return 85;
 if((x.aliases||[]).some(a=>tidy(a)===raw||tidy(a)===core))return 82;
 if(core&&term.startsWith(core))return 60;
 if(/^[a-z0-9-]{2,12}$/.test(term)&&new RegExp("(^|[^a-z0-9])"+term.replace(/[-]/g,"\\-")+"([^a-z0-9]|$)","i").test(raw))return 50;
 if(raw&&full.includes(raw)||core&&full.includes(core))return 35;
 if(raw&&body.includes(raw)||core&&core.length>2&&body.includes(core))return 20;
 if(core&&term.includes(core))return 12;
 return 0;
}
const match=(x,query)=>rank(x,query)>0;
const ranked=(query)=> (data.entries||[]).map((x,i)=>({x,i,score:rank(x,query)})).filter(y=>y.score>0).sort((a,b)=>b.score-a.score||a.i-b.i).map(y=>y.x);
async function copy(text,button){try{await navigator.clipboard.writeText(text);}catch{const area=document.createElement("textarea");area.value=text;area.style.position="fixed";area.style.opacity="0";document.body.append(area);area.select();document.execCommand("copy");area.remove();}if(button){const previous=button.textContent;button.textContent="✓";setTimeout(()=>button.textContent=previous,1300);}}
q("#language-select")?.addEventListener("change",e=>location.assign(e.target.value));
q(".menu-toggle")?.addEventListener("click",e=>{const nav=q(".topnav");nav.classList.toggle("open");e.currentTarget.setAttribute("aria-expanded",nav.classList.contains("open"));});
q("#directory-filter")?.addEventListener("input",e=>{const v=e.target.value;qa("[data-search]").forEach(n=>n.hidden=!rank({term:n.dataset.term||"",full:n.dataset.full||"",meaning:n.dataset.search||""},v));qa(".letter-section").forEach(n=>n.hidden=!n.querySelector("[data-search]:not([hidden])"));q("#empty-directory").hidden=qa("[data-search]:not([hidden])").length>0;});
const query=new URLSearchParams(location.search).get("q");
if(q("#dictionary-query")){const input=q("#dictionary-query"),res=q("#query-results");const render=()=>{const query=input.value.trim();const items=ranked(query);res.innerHTML=items.length?items.map(x=>'<li><a href="'+esc(x.path)+'">'+esc(x.term)+' — '+esc(x.full)+'</a><p>'+esc(x.meaning)+'</p></li>').join(""):'<li>'+esc(ui.empty)+'</li>';};input.value=query||"";input.addEventListener("input",render);render();}
const slug=data.tool;
if(slug){
const text=q("#tool-input"),output=q("#tool-output"),results=q("#tool-results");
if(slug==="slang-decoder"){
const render=()=>{const words=new Set((text.value.match(/[A-Za-z][A-Za-z0-9;'-]*/g)||[]).map(x=>x.replace(/;/g,"").toUpperCase()));
const hits=(data.entries||[]).filter(x=>words.has(x.term.replace(/;/g,"").toUpperCase())&&x.term.length>1&&/^[A-Z]+$/.test(x.term));
results.innerHTML=hits.length?hits.map(x=>'<li><a href="'+esc(x.path)+'">'+esc(x.term)+' — '+esc(x.full)+'</a><p>'+esc(x.meaning)+'</p></li>').join(""):(text.value.trim()?'<li>'+esc(ui.empty)+'</li>':"");};
text.addEventListener("input",render);q("#clear")?.addEventListener("click",()=>{text.value="";render();text.focus();});render();
}
if(slug==="acronym-finder"){const render=()=>{const v=text.value;const hits=ranked(v);results.innerHTML=hits.length?hits.map(x=>'<li><a href="'+esc(x.path)+'">'+esc(x.term)+' — '+esc(x.full)+'</a><p>'+esc(x.meaning)+'</p></li>').join(""):'<li>'+esc(ui.empty)+'</li>';};text.addEventListener("input",render);render();}
if(slug==="emoji-dictionary"){const render=()=>{const v=normalize(text.value);qa(".emoji-cell").forEach(el=>el.hidden=!normalize(el.dataset.emoji).includes(v));q("#emoji-empty").hidden=qa(".emoji-cell:not([hidden])").length>0;};text.addEventListener("input",render);qa("[data-copy-emoji]").forEach(btn=>btn.addEventListener("click",()=>copy(btn.dataset.copyEmoji,btn)));render();}
if(slug==="word-counter"){const render=()=>{const val=text.value;let words=0;try{words=[...new Intl.Segmenter(locale,{granularity:"word"}).segment(val)].filter(x=>x.isWordLike).length;}catch{words=val.trim()?val.trim().split(/\s+/u).length:0;}let chars;try{chars=[...new Intl.Segmenter(locale,{granularity:"grapheme"}).segment(val)].length}catch{chars=[...val].length}q("#count-words").textContent=words;q("#count-chars").textContent=chars;q("#count-lines").textContent=val?val.split(/\r\n|\n|\r/).length:0;q("#count-time").textContent=(words?Math.max(1,Math.ceil(words/200)):0)+" min";};text.addEventListener("input",render);q("#clear").addEventListener("click",()=>{text.value="";render();text.focus();});render();}
if(slug==="case-converter"||slug==="text-cleaner"){const lower=s=>s.toLocaleLowerCase(locale),upper=s=>s.toLocaleUpperCase(locale);
const transform=mode=>{let s=text.value;if(mode==="upper")s=upper(s);if(mode==="lower")s=lower(s);if(mode==="title")s=lower(s).replace(/\p{L}[^\s\-]*/gu,x=>upper(x[0])+x.slice(1));if(mode==="sentence")s=lower(s).replace(/(^|[.!?]\s+)(\p{L})/gu,(_,a,b)=>a+upper(b));if(mode==="clean")s=s.replace(/\r\n?/g,"\n").split("\n").map(line=>line.replace(/[\t \u00a0]+/g," ").trim()).join("\n").replace(/\n{3,}/g,"\n\n").trim();output.textContent=s;};
let mode=slug==="text-cleaner"?"clean":"upper";qa("[data-mode]").forEach(btn=>btn.addEventListener("click",()=>{mode=btn.dataset.mode;transform(mode);}));text.addEventListener("input",()=>transform(mode));q("#copy").addEventListener("click",e=>copy(output.textContent,e.currentTarget));q("#clear").addEventListener("click",()=>{text.value="";transform(mode);text.focus();});}
if(slug==="vocabulary-quiz"){
const stableTerms=new Set(["QTY","YH","TTYL","TBR","TLDR","WBU","PPL","WYD","TBT","BRB","LOL","ILY","AFK","AMA","FYI","IMHO","NTY","TBH","IDK","LMK","POV","GOAT","DM","IRL","NVM","TBD","MMS","XO","FOMO","OFC","HMU","BIL","DNI","WYM","HYD","HBY","WBY","GM","JK","ETA","ISTG","TYT","WYLL","IDC","TLC","PDA","DWAI","SCUBA","STG"]);
const list=(data.entries||[]).filter(x=>stableTerms.has(x.term)&&!x.full.includes(";"));
function shuffle(items){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a}
let round=shuffle(list),idx=0,score=0,answered=false;
const render=()=>{answered=false;if(idx>=round.length){round=shuffle(list);idx=0;score=0;}const item=round[idx],opts=shuffle([item,...shuffle(list.filter(x=>x!==item&&x.full!==item.full)).slice(0,3)]);
q("#quiz-term").textContent=item.term;q("#quiz-status").textContent=(idx+1)+"/"+round.length+" · "+score+" ✓";q("#quiz-choices").innerHTML=opts.map((x,i)=>'<button class="choice" type="button" data-choice="'+i+'">'+esc(x.full)+'</button>').join("");q("#quiz-feedback").textContent="";q("#quiz-next").disabled=true;
qa(".choice").forEach(b=>b.addEventListener("click",()=>{if(answered)return;answered=true;const selected=opts[Number(b.dataset.choice)];const correct=selected===item;if(correct)score++;b.classList.add(correct?"correct":"wrong");qa(".choice").forEach((btn,i)=>{if(opts[i]===item)btn.classList.add("correct");btn.disabled=true;});q("#quiz-feedback").textContent=(correct?ui.correct:ui.retry)+" "+item.meaning;q("#quiz-next").disabled=false;}));};
q("#quiz-next").addEventListener("click",()=>{idx++;render();});render();}
}

// Small curated thesaurus: filter across English words, their alternatives and local descriptions.
if(q("#word-filter")){
 const input=q("#word-filter"),items=qa("[data-word]"),empty=q("#word-empty");
 const render=()=>{const v=queryCore(input.value);let count=0;for(const el of items){el.hidden=!!v&&!tidy(el.dataset.word).includes(v);if(!el.hidden)count++;}empty.hidden=count!==0;};
 input.addEventListener("input",render);render();
}
// Review patterns rather than asserting grammatical correctness.
function punctuationPatterns(value,english){
 const found=[],push=(kind,index,length=1)=>found.push({kind,index,length});
 for(const m of value.matchAll(/\S([ \t]{2,})(?=\S)/gu))push("spaces",m.index+1,m[1].length);
 const open={"(":")","[":"]","{":"}","（":"）","［":"］","【":"】","「":"」","『":"』","《":"》","〈":"〉"};
 const closing=new Set(Object.values(open)),stack=[];
 for(let i=0;i<value.length;i++){
  const ch=value[i];
  if(open[ch])stack.push({ch,i});
  else if(closing.has(ch)){
   if(stack.length&&open[stack[stack.length-1].ch]===ch)stack.pop();
   else push("brackets",i);
  }
 }
 for(const x of stack)push("brackets",x.i);
 if(english){
  for(const m of value.matchAll(/[^\s]([ \t]+)(?=[,;:!?\.])/gu))push("before",m.index+1,m[1].length);
  // Conservative: no missing-space rule for dots, colons, URLs, numbers or acronyms.
  for(const m of value.matchAll(/[a-zA-Z]([,;!?])(?=[a-zA-Z])/g))push("after",m.index+1);
 }
 return found.sort((a,b)=>a.index-b.index);
}
if(data.tool==="punctuation-checker"){
 const input=q("#tool-input"),english=q("#english-spacing"),out=q("#punct-results"),c=data.learning;
 const render=()=>{
  const value=input.value;
  if(!value.trim()){out.innerHTML="";return;}
  const issues=punctuationPatterns(value,english.checked);
  out.innerHTML=issues.length?issues.slice(0,100).map(o=>{
    const a=Math.max(0,o.index-16),b=Math.min(value.length,o.index+o.length+16);
    const excerpt=value.slice(a,b).replace(/[\n\r]/g,"↵").replace(/ /g,"·").replace(/\t/g,"→");
    return '<li><strong>'+esc(c[o.kind])+'</strong> <small>· '+(o.index+1)+'</small><p dir="auto">'+esc(excerpt)+'</p></li>';
  }).join("")+(issues.length>100?'<li>100 / '+issues.length+'</li>':""):'<li>'+esc(c.clean)+'</li>';
 };
 input.addEventListener("input",render);english.addEventListener("change",render);
 q("#punct-check").addEventListener("click",render);
 q("#clear").addEventListener("click",()=>{input.value="";render();input.focus();});render();
}
if(data.tool==="grammar-practice"){
 const questions=data.questions||[],c=data.learning,status=q("#grammar-status"),sentence=q("#grammar-sentence"),choices=q("#grammar-choices"),feedback=q("#grammar-feedback"),next=q("#grammar-next");
 let idx=0,score=0,answered=false;
 const render=()=>{
  answered=false;
  if(idx>=questions.length){status.textContent=score+" / "+questions.length+" ✓";sentence.textContent="";choices.innerHTML="";feedback.textContent="";next.textContent=c.retry;next.disabled=false;return;}
  const item=questions[idx];
  status.textContent=(idx+1)+" / "+questions.length+" · "+score+" ✓";sentence.textContent=item.sentence;feedback.textContent="";
  choices.innerHTML=item.options.map((x,i)=>'<button class="choice" type="button" data-choice="'+i+'">'+esc(x)+'</button>').join("");
  next.disabled=true;next.textContent=ui.next;
  qa("#grammar-choices .choice").forEach(b=>b.addEventListener("click",()=>{
   if(answered)return;answered=true;const correct=Number(b.dataset.choice)===item.correct;if(correct)score++;
   qa("#grammar-choices .choice").forEach(btn=>{btn.disabled=true;if(Number(btn.dataset.choice)===item.correct)btn.classList.add("correct");else if(btn.dataset.choice===b.dataset.choice)btn.classList.add("wrong");});
   feedback.textContent=(correct?ui.correct:ui.retry)+" "+item.note;next.disabled=false;
  }));
 };
 next.addEventListener("click",()=>{if(idx>=questions.length){idx=0;score=0;}else if(answered)idx++;render();});render();
}
if(data.tool==="reverse-dictionary"){
 const input=q("#tool-input"),out=q("#tool-results"),c=data.reverseCopy;
 const stop=new Set("a an the is are to of in for or what which that it be and with as on from by this i you".split(" "));
 const segmenter=typeof Intl.Segmenter==="function"?new Intl.Segmenter(locale,{granularity:"word"}):null;
 const tokens=s=>[...new Set((segmenter?[...segmenter.segment(normalize(s))].filter(x=>x.isWordLike).map(x=>x.segment):normalize(s).match(/[\p{L}\p{N}\p{M}]+/gu)||[]).filter(x=>!stop.has(x)))];
 const indexed=(data.entries||[]).map(e=>({e,meaning:normalize(e.meaning),full:normalize(e.full),words:new Set(tokens(e.meaning+" "+e.full+" "+e.term))}));
 const render=()=>{
  const phrase=normalize(input.value).replace(/^[\p{P}\s]+|[\p{P}\s]+$/gu,""),query=tokens(phrase);
  if(!phrase){out.innerHTML="";return;}
  const hits=indexed.map(({e,meaning,full,words})=>{
   const count=query.filter(x=>words.has(x)).length;
   const exact=full===phrase||meaning===phrase?100:0;
   const contains=phrase.length>1&&(full.includes(phrase)||meaning.includes(phrase))?40:0;
   const score=exact+contains+(query.length&&count>=Math.ceil(query.length*.6)?count*5+count/query.length*15:0);
   return {e,score};
  }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score||a.e.term.localeCompare(b.e.term)).slice(0,12);
  out.innerHTML=hits.length?hits.map(({e})=>'<li><a href="'+esc(e.path)+'">'+esc(e.term)+'</a><p>'+esc(e.meaning)+'</p></li>').join(""):'<li>'+esc(c.empty)+'</li>';
 };
 input.addEventListener("input",render);q("#clear").addEventListener("click",()=>{input.value="";render();input.focus();});render();
}

// Topic quizzes: the retry round contains only the answers missed in that round.
if(data.tool==="topic-practice"){
 const c=data.practice,all=data.questions;
 const panel=q("#practice-interactive"),status=q("#practice-status"),scoreLabel=q("#practice-score"),progress=q("#practice-progress"),question=q("#practice-question"),instruction=q("#practice-instruction"),options=q("#practice-options"),feedback=q("#practice-feedback"),next=q("#practice-next"),missedButton=q("#practice-missed"),restart=q("#practice-restart");
 let round=[...all],index=0,score=0,missed=[],answered=false;
 function render(focus=false){
  const finished=index===round.length;
  answered=false;
  status.textContent=finished?c.score:c.question+" "+(index+1)+" / "+round.length;
  scoreLabel.textContent=c.correctCount+": "+score+" / "+round.length;
  progress.max=round.length;progress.value=index;
  question.textContent=finished?c.score+": "+score+" / "+round.length:round[index].sentence;
  question.lang=finished?locale:"en";question.dir=finished?"auto":"ltr";
  instruction.hidden=finished;options.innerHTML="";feedback.textContent="";
  next.hidden=finished;next.disabled=true;missedButton.hidden=!finished||missed.length===0;restart.hidden=!finished;
  if(!finished){
   const item=round[index];
   options.innerHTML=item.options.map((word,i)=>'<button class="choice" type="button" data-choice="'+i+'">'+esc(word)+'</button>').join("");
   const buttons=qa("#practice-options .choice");
   buttons.forEach(btn=>btn.addEventListener("click",()=>{
    if(answered)return;
    answered=true;const chosen=Number(btn.dataset.choice),correct=chosen===item.correct;
    if(correct)score++;else missed.push(item);
    buttons.forEach((b,i)=>{b.disabled=true;if(i===item.correct)b.classList.add("correct");else if(i===chosen)b.classList.add("wrong");});
    scoreLabel.textContent=c.correctCount+": "+score+" / "+round.length;progress.value=index+1;
    feedback.innerHTML='<p><strong>'+esc(correct?ui.correct:c.wrong)+'</strong></p><p lang="en" dir="ltr" class="practice-static-answer">'+esc(item.answer)+'</p><p>'+esc(item.note)+'</p>';
    next.disabled=false;next.focus();
   }));
  }
  if(focus)question.focus();
 }
 function start(items){round=[...items];index=0;score=0;missed=[];render(true);}
 next.addEventListener("click",()=>{if(answered&&index<round.length){index++;render(true);}});
 missedButton.addEventListener("click",()=>{if(index===round.length&&missed.length)start(missed);});
 restart.addEventListener("click",()=>start(all));
 panel.hidden=false;render();
}

// Filter the static FAQ in the current browser; never submit the query to a server.
if(q("#home-faq-search")){
 const input=q("#home-faq-search"),clear=q("#home-faq-clear"),counter=q("#home-faq-count"),empty=q("#home-faq-empty");
 const items=qa(".faq-item");
 const key=s=>normalize(s).normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[^\p{L}\p{N}\p{M}]+/gu," ").trim();
 const searchable=items.map(item=>({item,haystack:key(item.textContent)}));
 function filter(){
  const terms=key(input.value).split(/\s+/).filter(Boolean);
  let count=0,match=null;
  for(const {item,haystack} of searchable){
   const visible=terms.every(term=>haystack.includes(term));item.hidden=!visible;
   if(visible){count++;match=item;}
   if(!terms.length)item.open=false;
  }
  counter.textContent=count+" / "+items.length;
  empty.hidden=count!==0;
  if(terms.length&&count===1)match.open=true;
 }
 input.addEventListener("input",filter);
 clear.addEventListener("click",()=>{input.value="";filter();input.focus();});
 q("#home-faq-controls").hidden=false;
 filter();
}
