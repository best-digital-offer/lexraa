import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {locales} from '../content/locales.mjs';
import {marketPracticePaths,marketPracticeCopy} from '../content/market-practice-paths.mjs';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const path=(l,s)=>'/'+(l==='en'?'':l+'/')+s+'/';
const read=(l,s)=>readFileSync('dist'+path(l,s)+'index.html','utf8');
let count=0,links=0,worksheetLinks=0,alreadyLinked=0;
assert.deepEqual(Object.keys(marketPracticeCopy).sort(),Object.keys(locales).sort());
for(const l of Object.keys(locales)){
 const sitemap=readFileSync('dist/sitemap-'+l+'.xml','utf8');
 for(const [slug,plan] of Object.entries(marketPracticePaths)){
  const html=read(l,'guides/'+slug),copy=marketPracticeCopy[l],url=path(l,'guides/'+slug);
  const section=html.match(/<section class="entry-reading market-practice-path">([\s\S]*?)<\/section>/)?.[1];
  assert(section,url+' missing practice section');
  assert(section.includes('<h2>'+esc(copy.heading)+'</h2>'),url+' heading');
  assert(section.includes('<p>'+esc(copy.tasks[slug])+'</p>'),url+' task');
  assert(section.includes('<blockquote lang="en" dir="ltr">'+esc(plan.example)+'</blockquote>'),url+' model');
  assert(sitemap.includes('<loc>https://www.lexraa.com'+url+'</loc>'),url+' sitemap');
  assert(html.includes('<link rel="canonical" href="https://www.lexraa.com'+url+'">'),url+' canonical');
  for(const target of plan.targets){
   const [dest,fragment]=target.split('#'),href=path(l,dest)+(fragment?'#'+fragment:'');
   const destHtml=read(l,dest);
   assert(destHtml.includes('<link rel="canonical" href="https://www.lexraa.com'+path(l,dest)+'">'),href+' destination canonical');
   assert(destHtml.includes('<meta name="robots" content="index, follow"'),href+' indexable destination');
   if(fragment)assert(destHtml.includes('href="#'+fragment+'"'),href+' valid worksheet selector');
   const linkCount=section.split('href="'+href+'"').length-1;
   assert(linkCount<=1,href+' duplicate practice destination');
   if(linkCount){links++;if(fragment)worksheetLinks++;}
   else {assert(html.includes('href="'+href+'"'),href+' missing from page');alreadyLinked++;}
  }
  count++;
 }
}
assert.equal(count,119);
assert.equal(links+alreadyLinked,238);
assert(!read('en','syd-meaning-in-text').includes('market-practice-path'),'recently optimized glossary unchanged');
console.log('PASS: '+count+' localized guides, '+links+' new contextual practice links ('+worksheetLinks+' exact worksheet links), '+alreadyLinked+' pre-existing destination links skipped.');
