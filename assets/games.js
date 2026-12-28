'use strict';
(() => {
 const root=document.querySelector('[data-game]');
 if(!root)return;
 const {game}=JSON.parse(document.querySelector('#page-data').textContent);
 const {copy:c,ui,practice,levels,mode}=game;
 const $=s=>root.querySelector(s), reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const make=(tag,text,cls)=>{const el=document.createElement(tag);if(text!=null)el.textContent=text;if(cls)el.className=cls;return el};
 // Rejection sampling avoids modulo bias; choose an integer in [0, n).
 function uniform(n){if(!Number.isInteger(n)||n<1||n>0x100000000)throw Error('range');const buf=new Uint32Array(1),limit=Math.floor(0x100000000/n)*n;do{crypto.getRandomValues(buf)}while(buf[0]>=limit);return buf[0]%n}
 function shuffle(arr){const out=[...arr];for(let i=out.length-1;i>0;i--){const j=uniform(i+1);[out[i],out[j]]=[out[j],out[i]]}return out}
 // Lightweight celebration; no sound, no photosensitivity-inducing background flashes.
 function celebrate(target){
   if(reduced.matches||!$('#game-celebrate').checked)return;
   const bits=make('div',null,'game-confetti');bits.setAttribute('aria-hidden','true');
   for(let i=0;i<24;i++){const el=make('i');el.style.setProperty('--dx',((uniform(241)-120))+'px');el.style.setProperty('--dy',(-25-uniform(105))+'px');el.style.setProperty('--c',['#e6ad31','#54d7b2','#c4a0ff','#f29a7c'][i%4]);el.style.setProperty('--r',uniform(360)+'deg');bits.append(el)}
   target.append(bits);setTimeout(()=>bits.remove(),1100);
 }
 if(mode==='wheel'){
   const box=$('#wheel-items'),canvas=$('#picker-canvas'),ctx=canvas.getContext('2d'),spin=$('#wheel-spin'),result=$('#wheel-result'),history=$('#wheel-history'),stage=$('#wheel-stage');
   const palettes=[['#15695c','#dca13a','#416c9d','#8f4074','#d26747','#547f43','#7969a6'],['#084c61','#177e89','#405f97','#5b4d9e','#3e8b80','#2d5376'],['#8b3755','#ec9b58','#4f668b','#b16835','#674d8d','#286d58']];
   const tau=Math.PI*2;let angle=0,spinning=false,entries=[],total=0,winner=null,historyItems=[];
   const parse=()=>box.value.split(/\r?\n/).map((line,row)=>({line:line.trim(),row})).filter(x=>x.line).map(x=>{const m=x.line.match(/^(.*\S)\s*\*\s*(\d+)$/);return {...x,name:m?m[1].trim():x.line,weight:m?Math.max(1,Math.min(100,Number(m[2])||1)):1}});
   const sum=e=>e.reduce((a,x)=>a+x.weight,0);
   const draw=()=>{
     if(!ctx)return;const size=600,r=288,cx=300,cy=300,colors=palettes[Number($('#wheel-colors').value)]||palettes[0];ctx.clearRect(0,0,size,size);
     if(!entries.length){ctx.beginPath();ctx.arc(cx,cy,r,0,tau);ctx.fillStyle='#dfeae3';ctx.fill();return}
     let start=angle;
     entries.forEach((e,i)=>{const sweep=e.weight/total*tau;ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,r,start,start+sweep);ctx.closePath();ctx.fillStyle=colors[i%colors.length];ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke();
       if(!$('#wheel-mystery').checked&&entries.length<=50&&sweep>.065){ctx.save();ctx.translate(cx,cy);ctx.rotate(start+sweep/2);ctx.direction='inherit';ctx.font='600 '+Math.max(12,Math.min(23,Math.floor(sweep*83)))+'px system-ui';ctx.fillStyle=['#dca13a','#ec9b58'].includes(colors[i%colors.length])?'#102c30':'#fff';ctx.textAlign='right';ctx.textBaseline='middle';const label=e.name.length>25?e.name.slice(0,23)+'…':e.name;ctx.fillText(label,r-20,0,r-80);ctx.restore()}start+=sweep;
     });
     ctx.beginPath();ctx.arc(cx,cy,43,0,tau);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=7;ctx.strokeStyle='#102c30';ctx.stroke();
   };
   function refresh(){const parsed=parse();entries=parsed.slice(0,100);total=sum(entries);const valid=parsed.length>=2&&parsed.length<=100;spin.disabled=spinning||!valid||!ctx;$('#wheel-warning').hidden=valid;$('#wheel-count').textContent=parsed.length+' / 100';draw()}
   function lock(yes){spinning=yes;$('#wheel-remove').disabled=yes;$('#wheel-mystery').disabled=yes;root.querySelectorAll('[data-wheel-lock]').forEach(x=>x.disabled=yes);spin.disabled=yes; if(!yes)refresh()}
   function setRows(rows){box.value=rows.join('\n');refresh()}
   function removeSelected(){if(!winner)return;const lines=box.value.split(/\r?\n/);lines.splice(winner.row,1);box.value=lines.join('\n');winner=null;refresh()}
   function renderHistory(){history.replaceChildren(...historyItems.map(n=>make('li',n)))}
   function finish(selected,target){angle=target%tau;winner=selected;lock(false);historyItems.unshift(selected.name);historyItems=historyItems.slice(0,100);renderHistory();$('#wheel-winner').textContent=selected.name;result.hidden=false;$('#wheel-drop').hidden=$('#wheel-remove').checked;if($('#wheel-remove').checked)removeSelected();$('#wheel-winner').focus({preventScroll:true});celebrate(result)}
   function start(){
     if(spinning||spin.disabled)return;result.hidden=true;
     const ticket=uniform(total);let cumulative=0,selected=entries[0],mid=0;
     for(const e of entries){if(ticket<cumulative+e.weight){selected=e;mid=(cumulative+e.weight/2)/total*tau;break}cumulative+=e.weight}
     const from=angle,target=from+tau*5+(((-mid-from)%tau+tau)%tau),duration=reduced.matches?0:Number($('#wheel-time').value)*1000;
     lock(true);if(!duration){finish(selected,target);return}const begin=performance.now();
     function frame(now){const t=Math.min(1,Math.max(0,(now-begin)/duration));angle=from+(target-from)*(1-(1-t)**4);draw();if(t<1)requestAnimationFrame(frame);else finish(selected,target)}
     requestAnimationFrame(frame);
   }
   box.addEventListener('input',()=>{result.hidden=true;winner=null;refresh()});$('#wheel-colors').addEventListener('change',draw);$('#wheel-mystery').addEventListener('change',draw);
   $('#wheel-presets').addEventListener('change',e=>{const lists={names:['Alex','Sam','Mia','Noah','Asha','Ravi'],yesno:c.yesno,numbers:Array.from({length:20},(_,i)=>String(i+1)),letters:[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'],days:Array.from({length:7},(_,i)=>new Intl.DateTimeFormat(document.documentElement.lang,{weekday:'long',timeZone:'UTC'}).format(new Date(Date.UTC(2026,11,28+i)))),idioms:game.idioms};if(lists[e.target.value]){result.hidden=true;setRows(lists[e.target.value])}e.target.value=''});
   $('#wheel-shuffle').onclick=()=>{result.hidden=true;setRows(shuffle(parse().map(x=>x.line)))};
   $('#wheel-sort').onclick=()=>{result.hidden=true;setRows(parse().map(x=>x.line).sort((a,b)=>a.localeCompare(b,document.documentElement.lang)))};
   $('#wheel-clear').onclick=()=>{result.hidden=true;setRows([]);box.focus()};
   $('#wheel-wipe').onclick=()=>{historyItems=[];renderHistory()};
   $('#wheel-full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await root.requestFullscreen()}catch{}};
   if(!root.requestFullscreen)$('#wheel-full').hidden=true;
   $('#wheel-again').onclick=start;$('#wheel-drop').onclick=()=>{removeSelected();result.hidden=true;box.focus()};$('#wheel-close').onclick=()=>{result.hidden=true;spin.focus()};
   spin.onclick=start;refresh();
 } else {
   let questions=[],idx=0,score=0,answered=false,level=0,missed=[];
   const choices=$('#game-options'),status=$('#game-status'),fb=$('#game-feedback'),progress=$('#game-progress'),menu=$('#game-menu'),play=$('#game-play'),end=$('#game-end'),prompt=$('#game-question'),next=$('#game-next');
   function show(el){[menu,play,end].forEach(x=>x.hidden=x!==el)}
   function start(i,retry=false){level=i;questions=retry?shuffle(missed):shuffle(levels[i].questions).slice(0,8);idx=score=0;missed=[];show(play);ask()}
   function ask(){answered=false;const q=questions[idx];status.textContent=practice.question+' '+(idx+1)+' / '+questions.length+' · '+practice.score+' '+score;progress.max=questions.length;progress.value=idx;prompt.textContent=q.sentence;fb.replaceChildren();next.disabled=true;choices.replaceChildren();shuffle(q.options.map((text,i)=>({text,i}))).forEach(o=>{const b=make('button',o.text,'game-option');b.type='button';b.dataset.index=o.i;b.onclick=()=>pick(o.i,b);choices.append(b)});prompt.focus({preventScroll:true})}
   function pick(i,button){if(answered)return;answered=true;const q=questions[idx],correct=i===q.correct;for(const b of choices.children){b.disabled=true;if(Number(b.dataset.index)===q.correct)b.classList.add('is-right')}if(correct){score++;celebrate(play)}else{button.classList.add('is-wrong');missed.push(q)}fb.append(make('strong',correct?ui.correct:practice.wrong),make('p',q.note));status.textContent=practice.question+' '+(idx+1)+' / '+questions.length+' · '+practice.score+' '+score;progress.value=idx+1;next.disabled=false;next.focus({preventScroll:true})}
   next.onclick=()=>{if(!answered)return;if(++idx<questions.length)ask();else{show(end);$('#game-final-score').textContent=score+' / '+questions.length;$('#game-missed').hidden=!missed.length;$('#game-final-score').focus({preventScroll:true});if(score>=Math.ceil(questions.length*.625))celebrate(end)}};
   root.querySelectorAll('[data-level]').forEach(b=>b.onclick=()=>start(Number(b.dataset.level)));
   $('#game-reset').onclick=()=>start(level);$('#game-missed').onclick=()=>{if(missed.length)start(level,true)};$('#game-menu-back').onclick=$('#game-change').onclick=()=>{show(menu);menu.querySelector('button')?.focus({preventScroll:true})};
 }
})();
