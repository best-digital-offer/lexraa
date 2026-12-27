import vm from 'node:vm';import fs from 'node:fs';import assert from 'node:assert/strict';
const js=fs.readFileSync('assets/site.js','utf8');
function run(slug,lang='en'){
 const html=fs.readFileSync('dist/'+(lang==='en'?'':lang+'/')+'tools/'+slug+'/index.html','utf8');
 const data=JSON.parse(html.match(/id="page-data" type="application\/json">(.*?)<\/script>/s)[1]);
 const el=()=>({value:'',textContent:'',innerHTML:'',hidden:false,dataset:{},disabled:false,handlers:{},addEventListener(k,fn){this.handlers[k]=fn;},focus(){},setAttribute(){},classList:{add(){},toggle(){},contains(){return false}}});
 const map={};for(const k of ['tool-input','tool-output','tool-results','clear','copy','count-words','count-chars','count-lines','count-time','quiz-term','quiz-status','quiz-choices','quiz-feedback','quiz-next','emoji-empty','page-data'])map['#'+k]=el();
 map['#page-data'].textContent=JSON.stringify(data);
 const mode=['upper','lower','title','sentence','clean'].map(k=>({...el(),dataset:{mode:k}}));
 const emojis=[{...el(),dataset:{emoji:'🤔 Thinking'}},{...el(),dataset:{emoji:'❤️ Love'}}];
 let choices=[];
 const ctx={Intl, URLSearchParams,console,location:{search:''},document:{documentElement:{lang},querySelector(s){return map[s]||null;},querySelectorAll(s){if(s==='[data-mode]')return mode;if(s==='.emoji-cell')return emojis;if(s==='.emoji-cell:not([hidden])')return emojis.filter(x=>!x.hidden);if(s==='.choice'){choices=Array.from(map['#quiz-choices'].innerHTML.matchAll(/data-choice="(\d+)"/g),m=>({...el(),dataset:{choice:m[1]}}));return choices}return [];}}};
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
