"use strict";
const q=(s)=>document.querySelector(s),qa=(s)=>[...document.querySelectorAll(s)], locale=document.documentElement.lang;
const data=JSON.parse(q("#page-data")?.textContent||"{}"), ui=data.ui||{}, tool=data.toolCopy||[];
const normalize=s=>String(s).normalize("NFKC").toLocaleLowerCase(locale).trim();
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const match=(x,query)=>normalize([x.term,x.full,x.meaning].join(" ")).includes(normalize(query));
async function copy(text,button){try{await navigator.clipboard.writeText(text);}catch{const area=document.createElement("textarea");area.value=text;area.style.position="fixed";area.style.opacity="0";document.body.append(area);area.select();document.execCommand("copy");area.remove();}if(button){const previous=button.textContent;button.textContent="✓";setTimeout(()=>button.textContent=previous,1300);}}
q("#language-select")?.addEventListener("change",e=>location.assign(e.target.value));
q(".menu-toggle")?.addEventListener("click",e=>{const nav=q(".topnav");nav.classList.toggle("open");e.currentTarget.setAttribute("aria-expanded",nav.classList.contains("open"));});
q("#directory-filter")?.addEventListener("input",e=>{const v=normalize(e.target.value);qa("[data-search]").forEach(n=>n.hidden=!normalize(n.dataset.search).includes(v));qa(".letter-section").forEach(n=>n.hidden=!n.querySelector("[data-search]:not([hidden])"));q("#empty-directory").hidden=qa("[data-search]:not([hidden])").length>0;});
const query=new URLSearchParams(location.search).get("q");
if(q("#dictionary-query")){const input=q("#dictionary-query"),res=q("#query-results");const render=()=>{const query=input.value.trim();const items=(data.entries||[]).filter(x=>!query||match(x,query));res.innerHTML=items.length?items.map(x=>'<li><a href="'+esc(x.path)+'">'+esc(x.term)+' — '+esc(x.full)+'</a><p>'+esc(x.meaning)+'</p></li>').join(""):'<li>'+esc(ui.empty)+'</li>';};input.value=query||"";input.addEventListener("input",render);render();}
const slug=data.tool;
if(slug){
const text=q("#tool-input"),output=q("#tool-output"),results=q("#tool-results");
if(slug==="slang-decoder"){
const render=()=>{const words=new Set((text.value.match(/[A-Za-z][A-Za-z0-9;'-]*/g)||[]).map(x=>x.replace(/;/g,"").toUpperCase()));
const hits=(data.entries||[]).filter(x=>words.has(x.term.replace(/;/g,"").toUpperCase())&&x.term.length>1&&/^[A-Z]+$/.test(x.term));
results.innerHTML=hits.length?hits.map(x=>'<li><a href="'+esc(x.path)+'">'+esc(x.term)+' — '+esc(x.full)+'</a><p>'+esc(x.meaning)+'</p></li>').join(""):(text.value.trim()?'<li>'+esc(ui.empty)+'</li>':"");};
text.addEventListener("input",render);q("#clear")?.addEventListener("click",()=>{text.value="";render();text.focus();});render();
}
if(slug==="acronym-finder"){const render=()=>{const v=text.value;const hits=(data.entries||[]).filter(x=>!v.trim()||match(x,v));results.innerHTML=hits.length?hits.map(x=>'<li><a href="'+esc(x.path)+'">'+esc(x.term)+' — '+esc(x.full)+'</a><p>'+esc(x.meaning)+'</p></li>').join(""):'<li>'+esc(ui.empty)+'</li>';};text.addEventListener("input",render);render();}
if(slug==="emoji-dictionary"){const render=()=>{const v=normalize(text.value);qa(".emoji-cell").forEach(el=>el.hidden=!normalize(el.dataset.emoji).includes(v));q("#emoji-empty").hidden=qa(".emoji-cell:not([hidden])").length>0;};text.addEventListener("input",render);qa("[data-copy-emoji]").forEach(btn=>btn.addEventListener("click",()=>copy(btn.dataset.copyEmoji,btn)));render();}
if(slug==="word-counter"){const render=()=>{const val=text.value;let words=0;try{words=[...new Intl.Segmenter(locale,{granularity:"word"}).segment(val)].filter(x=>x.isWordLike).length;}catch{words=val.trim()?val.trim().split(/\s+/u).length:0;}let chars;try{chars=[...new Intl.Segmenter(locale,{granularity:"grapheme"}).segment(val)].length}catch{chars=[...val].length}q("#count-words").textContent=words;q("#count-chars").textContent=chars;q("#count-lines").textContent=val?val.split(/\r\n|\n|\r/).length:0;q("#count-time").textContent=(words?Math.max(1,Math.ceil(words/200)):0)+" min";};text.addEventListener("input",render);q("#clear").addEventListener("click",()=>{text.value="";render();text.focus();});render();}
if(slug==="case-converter"||slug==="text-cleaner"){const lower=s=>s.toLocaleLowerCase(locale),upper=s=>s.toLocaleUpperCase(locale);
const transform=mode=>{let s=text.value;if(mode==="upper")s=upper(s);if(mode==="lower")s=lower(s);if(mode==="title")s=lower(s).replace(/\p{L}[^\s\-]*/gu,x=>upper(x[0])+x.slice(1));if(mode==="sentence")s=lower(s).replace(/(^|[.!?]\s+)(\p{L})/gu,(_,a,b)=>a+upper(b));if(mode==="clean")s=s.replace(/\r\n?/g,"\n").split("\n").map(line=>line.replace(/[\t \u00a0]+/g," ").trim()).join("\n").replace(/\n{3,}/g,"\n\n").trim();output.textContent=s;};
let mode=slug==="text-cleaner"?"clean":"upper";qa("[data-mode]").forEach(btn=>btn.addEventListener("click",()=>{mode=btn.dataset.mode;transform(mode);}));text.addEventListener("input",()=>transform(mode));q("#copy").addEventListener("click",e=>copy(output.textContent,e.currentTarget));q("#clear").addEventListener("click",()=>{text.value="";transform(mode);text.focus();});}
if(slug==="vocabulary-quiz"){
const list=(data.entries||[]).filter(x=>x.term.length<=5&&/^[A-Z]{2,5}$/.test(x.term)&&!x.full.includes(";"));
function shuffle(items){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a}
let round=shuffle(list),idx=0,score=0,answered=false;
const render=()=>{answered=false;if(idx>=round.length){round=shuffle(list);idx=0;score=0;}const item=round[idx],opts=shuffle([item,...shuffle(list.filter(x=>x!==item&&x.full!==item.full)).slice(0,3)]);
q("#quiz-term").textContent=item.term;q("#quiz-status").textContent=(idx+1)+"/"+round.length+" · "+score+" ✓";q("#quiz-choices").innerHTML=opts.map((x,i)=>'<button class="choice" type="button" data-choice="'+i+'">'+esc(x.full)+'</button>').join("");q("#quiz-feedback").textContent="";q("#quiz-next").disabled=true;
qa(".choice").forEach(b=>b.addEventListener("click",()=>{if(answered)return;answered=true;const selected=opts[Number(b.dataset.choice)];const correct=selected===item;if(correct)score++;b.classList.add(correct?"correct":"wrong");qa(".choice").forEach((btn,i)=>{if(opts[i]===item)btn.classList.add("correct");btn.disabled=true;});q("#quiz-feedback").textContent=(correct?ui.correct:ui.retry)+" "+item.meaning;q("#quiz-next").disabled=false;}));};
q("#quiz-next").addEventListener("click",()=>{idx++;render();});render();}
}
