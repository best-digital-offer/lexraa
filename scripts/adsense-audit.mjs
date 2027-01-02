// Technical readiness check: not a Google approval or a manual policy/content review.
import {readFileSync,readdirSync,existsSync} from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {homeValue} from '../content/home-value.mjs';
import {toolEditorial} from '../content/tool-editorial.mjs';
const root=path.resolve('dist');
const files=dir=>readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(path.join(dir,e.name)):[path.join(dir,e.name)]);
const read=route=>readFileSync(route.endsWith('.html')?path.join(root,route):path.join(root,route,'index.html'),'utf8');
const required=['about','contact','privacy','editorial-policy','terms','cookies','advertising-disclosure'];
const inventory=JSON.parse(readFileSync(path.join(root,'ad-review.json'),'utf8'));
const blocked=new Set(inventory.paths);
const live=JSON.parse(readFileSync(path.join(root,'build-report.json'),'utf8')).live;
const tag='<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1891499156174839" crossorigin="anonymous"></script>';
const seller='google.com, pub-1891499156174839, DIRECT, f08c47fec0942fa0\n';
let tagged=0;
const pageRoute=f=>f.endsWith('/404.html')?'/404.html':'/'+path.relative(root,f).replace(/index\.html$/,'');
const htmlFiles=files(root).filter(f=>f.endsWith('.html'));
let checked=0;
for(const file of htmlFiles){
 const html=readFileSync(file,'utf8'),route=pageRoute(file);
 assert(html.includes('<main id="main">'),route+' missing content landmark');
 const menu=html.match(/<nav class="topnav"[^>]*>([\s\S]*?)<\/nav>/)?.[1]||'';
 const lang=html.match(/<html lang="([^"]+)"/)?.[1];
 const searchPath=(lang==='en'?'/':'/'+lang+'/')+'search/';
 assert(menu.includes('href="'+searchPath+'"'),route+' search must appear in primary navigation');
 assert(!html.includes('class="header-search"'),route+' duplicate header search');
 assert(html.includes('href="mailto:support@lexraa.com"'),route+' missing support email');
 if(route.endsWith('/search/'))assert(menu.includes('href="'+searchPath+'" aria-current="page"'),route+' search current navigation state');

 for(const p of required)assert(html.includes('href="/'+p+'/"'),route+' missing site trust link '+p);
 const reviewed=html.includes('name="lexraa-ad-policy" content="review-required"');
 assert.equal(blocked.has(route),reviewed,route+' inventory and HTML match');
 const hasTag=live&&!reviewed;
 assert.equal(html.split(tag).length-1,hasTag?1:0,route+' AdSense tag count');
 assert.equal((html.match(/<script[^>]+(?:pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle|ca-pub-)/gi)||[]).length,hasTag?1:0,route+' publisher tag duplicates or unexpected script');
 if(hasTag){assert(html.indexOf(tag)<html.indexOf('</head>'),route+' AdSense tag outside head');tagged++;}
 assert(!/<ins\b[^>]*class="[^"]*adsbygoogle/i.test(html),route+' unexpected ad slot');
 if(route.endsWith('/search/')||route==='/404.html'){assert(reviewed);assert(html.includes('name="robots" content="noindex, follow"'));}
 checked++;
}
for(const p of required){const html=read(p);assert(blocked.has('/'+p+'/'));assert(html.includes('<h1>'));assert(html.includes('<article'));assert(html.includes('href="/contact/"')||p==='contact');}
const privacy=read('privacy');
assert(privacy.includes('https://myadcenter.google.com/'));
assert(privacy.includes('https://optout.aboutads.info/'));
assert(privacy.includes('Google Tag Manager'));
assert(privacy.includes('advertising cookies'));
assert.equal(readFileSync('ads.txt','utf8'),seller,'authorized seller ID');
assert.equal(existsSync(path.join(root,'ads.txt')),live,'ads.txt only in production');
if(live){assert.equal(readFileSync(path.join(root,'ads.txt'),'utf8'),seller);assert(read('').includes(tag),'homepage must carry verification snippet');}
const js=readFileSync('assets/navigation.js','utf8');
function checkFAQ(l){
 const rootPath=l==='en'?'':l,html=read(rootPath),c=homeValue[l];
 assert(html.includes('id="how-to-use"'));assert(html.includes('id="home-faq"'));
 assert.equal((html.match(/class="home-step"/g)||[]).length,3);
 assert.equal((html.match(/class="faq-item"/g)||[]).length,c.faq.length);
 const elem=()=>({value:'',hidden:false,open:false,textContent:'',handlers:{},focus(){},addEventListener(k,f){this.handlers[k]=f;}});
 const map=Object.fromEntries(['home-faq-search','home-faq-clear','home-faq-count','home-faq-empty','home-faq-controls','page-data'].map(k=>['#'+k,elem()]));
 map['#page-data'].textContent='{}';
 const rows=[...html.matchAll(/<details class="faq-item"[^>]*>([\s\S]*?)<\/details>/g)].map((m,i)=>{const el=elem();el.textContent=c.faq[i].q+' '+c.faq[i].a;return el;});
 vm.runInNewContext(js,{Intl,URLSearchParams,console,location:{search:''},document:{documentElement:{lang:l},querySelector:s=>map[s]||null,querySelectorAll:s=>s==='.faq-item'?rows:[]}});
 function input(v){map['#home-faq-search'].value=v;map['#home-faq-search'].handlers.input();}
 assert.equal(map['#home-faq-controls'].hidden,false);
 assert.equal(rows.filter(x=>!x.hidden).length,c.faq.length);
 input(c.faq[3].q);assert(!rows[3].hidden,l+' exact question matches');
 input('zzzzzxqvnoq');assert(rows.every(x=>x.hidden));assert.equal(map['#home-faq-empty'].hidden,false);
 map['#home-faq-clear'].handlers.click();assert(rows.every(x=>!x.hidden));assert.equal(map['#home-faq-empty'].hidden,true);
 if(l==='en'){input('word counter');assert(rows.some((x,i)=>!x.hidden&&c.faq[i].slug==='tools/word-counter'));input('confidential');assert(rows.some((x,i)=>!x.hidden&&c.faq[i].slug==='privacy'));}
 if(l==='es'){input('ruleta');assert(!rows[3].hidden);}
 if(l==='ja'){input('ルーレット');assert(!rows[3].hidden);}
}
for(const l of Object.keys(homeValue)){
 checkFAQ(l);
 const prefix=l==='en'?'/':'/'+l+'/';
 for(const hub of ['dictionary/','tools/','guides/','thesaurus/'])assert(blocked.has(prefix+hub),'navigation-heavy hub review '+prefix+hub);
 if(l!=='en')for(const slug of Object.keys(toolEditorial))assert(blocked.has(prefix+'tools/'+slug+'/'),'localized utility review '+prefix+slug);
}
for(const slug of Object.keys(toolEditorial)){
 const html=read('tools/'+slug);assert(html.includes('class="section tool-editorial"'),slug+' educational guide');
 assert.equal(toolEditorial[slug].length,3);
}
const result={checkedHtmlPages:checked,policyAndTrustPages:required.length,localizedHomepages:Object.keys(homeValue).length,englishFaqs:homeValue.en.faq.length,allHomepageFaqs:Object.values(homeValue).reduce((a,v)=>a+v.faq.length,0),expandedEnglishTools:Object.keys(toolEditorial).length,reviewOrExcludePaths:blocked.size,adSenseCodeInstalled:live,adSenseTaggedPages:tagged,adsTxtInstalled:live,approval:'Not assessed by Google; all remaining pages are unreviewed.'};
console.log('PASS: sitewide trust links, review manifest, authorized AdSense tag and ads.txt, privacy choices, localized FAQ rendering and filtering, tool instructional copy.');
console.log(JSON.stringify(result,null,2));
