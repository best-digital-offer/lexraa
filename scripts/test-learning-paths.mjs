import assert from "node:assert/strict";
import {readFileSync,existsSync} from "node:fs";
import {entries} from "../content/entries.mjs";
import {locales} from "../content/locales.mjs";
import {guides,localGuides} from "../content/guides.mjs";
import {practiceCopy} from "../content/practice-local.mjs";
import {academyPaths,academyMetadata} from "../content/academy-pages.mjs";
import {learningPaths,learningPathHeading} from "../content/learning-paths.mjs";
const slugs=new Map(entries.map(([term,slug])=>[term,slug]));
const esc=x=>String(x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const guideSlug=g=>g.root?g.slug:"guides/"+g.slug;
const article=html=>html.split('<article class="article">')[1]?.split('</article>')[0];
let pages=0,links=0,sections=0,sectionLinks=0,worksheets=0;
assert.deepEqual(Object.keys(learningPathHeading).sort(),Object.keys(locales).sort());
for(const l of Object.keys(locales)){
 const prefix=l==="en"?"":l+"/";
 const sitemap=readFileSync("dist/sitemap-"+l+".xml","utf8");
 for(const [term,paths] of Object.entries(learningPaths)){
  assert(slugs.has(term),term);
  assert.equal(paths.length,new Set(paths).size,term);
  assert(paths.length>=1&&paths.length<=2,term);
  const url="/"+prefix+slugs.get(term)+"/";
  const h=readFileSync("dist"+url+"index.html","utf8"),body=article(h);
  assert(body,url);
  assert(h.includes('<link rel="canonical" href="https://www.lexraa.com'+url+'"'),url);
  assert(sitemap.includes("<loc>https://www.lexraa.com"+url+"</loc>"),url);
  const section=body.match(/<section class="entry-reading learning-path">.*?<\/section>/s)?.[0];
  assert(section,url+" learning path");
  assert(section.includes("<h2>"+esc(learningPathHeading[l])+"</h2>"),url+" local heading");
  sections++;
  const allLinks=[...section.matchAll(/<a href="([^"]+)">([^<]+)<\/a>/g)];
  assert(allLinks.length>=1&&allLinks.length<=2,url+" focused list");
  sectionLinks+=allLinks.length;
  for(const slug of paths){
   const dest="/"+prefix+slug+"/";
   assert(existsSync("dist"+dest+"index.html"),dest);
   const destHtml=readFileSync("dist"+dest+"index.html","utf8");
   assert(destHtml.includes('<link rel="canonical" href="https://www.lexraa.com'+dest+'"'),dest+" canonical");
   assert(sitemap.includes("<loc>https://www.lexraa.com"+dest+"</loc>"),dest+" sitemap");
   const g=(l==="en"?guides:localGuides[l]).find(g=>guideSlug(g)===slug);
   const practice=practiceCopy[l].topics.find(t=>"tools/"+t.slug===slug);
   const i=academyPaths.indexOf(slug);
   const title=g?.title||practice?.title||(i>=0?academyMetadata(l)[i][0]:null);
   assert(title,dest+" localized title");
   assert(body.includes('href="'+dest+'">'+esc(title)+'</a>'),url+" "+dest+" descriptive label");
   assert.equal(body.split('href="'+dest+'"').length-1,1,url+" duplicate "+dest);
   if(slug==="tools/printable-english-worksheets")worksheets++;
   links++;
  }
  pages++;
 }
}
// A review-sensitive page and an unrelated definition must stay untouched.
for(const l of Object.keys(locales)){
 for(const term of ["IBK","Moots"]){
  const url="/"+(l==="en"?"":l+"/")+slugs.get(term)+"/";
  assert(!readFileSync("dist"+url+"index.html","utf8").includes('class="entry-reading learning-path"'),url);
 }
}
assert.equal(pages,374);
assert.equal(links,714);
assert.equal(sections,374);
assert.equal(sectionLinks,698);
assert.equal(worksheets,51);
console.log("PASS: "+pages+" existing dictionary articles, "+sectionLinks+" new same-language learning links, "+worksheets+" worksheet links, exact destination titles and canonicals; no duplicate in-article links.");
