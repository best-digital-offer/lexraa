import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import vm from 'node:vm';
const read=p=>readFileSync(p,'utf8');
const version=name=>name.replace(/\.(js|css)$/,(m)=>'.'+createHash('sha256').update(readFileSync('assets/'+name)).digest('hex').slice(0,16)+m);
const nav=version('navigation.js'),site=version('site.js');
function* walk(dir){for(const e of readdirSync(dir,{withFileTypes:true})){const p=join(dir,e.name);if(e.isDirectory())yield* walk(p);else if(e.name.endsWith('.html'))yield p;}}
let staticCount=0,dynamicCount=0;
for(const file of walk('dist')){
 const html=read(file);
 if(!html.includes('id="page-data"'))continue;
 const scripts=[...html.matchAll(/<script src="\/assets\/([^"]+)" defer><\/script>/g)].map(m=>m[1]);
 assert.equal(scripts.filter(s=>s===nav).length,1,file);
 const payload=JSON.parse(html.match(/<script id="page-data" type="application\/json">(.*?)<\/script>/s)[1]);
 const dynamic=Object.keys(payload).length>0;
 assert.equal(scripts.includes(site),dynamic,file);
 if(dynamic)dynamicCount++;else staticCount++;
 if(/(?:id="(?:dictionary-query|directory-filter|word-filter|tool-input|practice-interactive)")/.test(html))assert(dynamic,file+' missing interactive script');
 for(const s of scripts)assert.match(s,/^[a-z]+\.[0-9a-f]{16}\.js$/);
 if(html.includes('googletagmanager.com/gtm.js'))assert(html.indexOf('rel="stylesheet"')<html.indexOf('googletagmanager.com/gtm.js'),file);
 if(html.includes('pagead2.googlesyndication.com/pagead/js/adsbygoogle.js'))assert(html.indexOf('rel="stylesheet"')<html.indexOf('pagead2.googlesyndication.com/pagead/js/adsbygoogle.js'),file);
}
assert(staticCount>1000&&dynamicCount>100);
const config=JSON.parse(read('vercel.json'));
assert(config.headers.some(x=>x.source==='/assets/:name([a-z]+).:hash([0-9a-f]{16}).:ext(js|css)'&&x.headers.some(h=>h.key==='Cache-Control'&&h.value==='public, max-age=31536000, immutable')));
assert(config.headers.some(x=>x.source==='/assets/:name([a-z]+).:ext(js|css|svg)'&&x.headers.some(h=>h.key==='Cache-Control'&&h.value.includes('max-age=3600'))));
// Run the isolated navigation/FAQ module without loading the full tool engine.
let destination='',open=false,expanded='',focused=false;
const node=(data={})=>({hidden:false,open:false,value:'',textContent:'',handlers:{},addEventListener(k,f){this.handlers[k]=f;},focus(){focused=true;},...data});
const items=[node({textContent:'English grammar'}),node({textContent:'Português vocabulary'})];
const menu=node({setAttribute(k,v){expanded=String(v);}}), top=node({classList:{toggle(){open=!open;},contains(){return open;}}});
const input=node(),clear=node(),count=node(),empty=node(),controls=node({hidden:true}),language=node();
const map={'#language-select':language,'.menu-toggle':menu,'.topnav':top,'#home-faq-search':input,'#home-faq-clear':clear,'#home-faq-count':count,'#home-faq-empty':empty,'#home-faq-controls':controls};
vm.runInNewContext(read('assets/navigation.js'),{document:{querySelector:s=>map[s]||null,querySelectorAll:s=>s==='.faq-item'?items:[]},location:{assign(v){destination=v;}}});
menu.handlers.click({currentTarget:menu});assert.equal(open,true);assert.equal(expanded,'true');
menu.handlers.click({currentTarget:menu});assert.equal(open,false);assert.equal(expanded,'false');
language.handlers.change({target:{value:'/pt/'}});assert.equal(destination,'/pt/');
assert.equal(controls.hidden,false);assert.equal(count.textContent,'2 / 2');
input.value='portugues';input.handlers.input();assert.equal(items[0].hidden,true);assert.equal(items[1].open,true);assert.equal(count.textContent,'1 / 2');
clear.handlers.click();assert.equal(focused,true);assert.equal(count.textContent,'2 / 2');
input.value='no match';input.handlers.input();assert.equal(empty.hidden,false);
console.log('PASS: '+staticCount+' static and '+dynamicCount+' interactive HTML pages load appropriate versioned JS; mobile navigation and FAQ behavior verified using mock DOM.');
