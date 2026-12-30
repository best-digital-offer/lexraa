import {readdirSync,readFileSync} from 'node:fs';
import path from 'node:path';
import {gzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
const root=path.resolve('dist'),base='https://www.lexraa.com';
const files=(dir)=>readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(path.join(dir,e.name)):[path.join(dir,e.name)]);
const pages=new Map(),titles=new Map(),descs=new Map(),issues=[];
let htmlBytes=0,gzipBytes=0,dataBytes=0,withBreadcrumb=0,breadcrumbErrors=0,staticDataBytes=0;
const add=(map,key,url)=>{if(!map.has(key))map.set(key,[]);map.get(key).push(url)};
for(const file of files(root).filter(f=>f.endsWith('/index.html'))){
 const url='/'+path.relative(root,file).replace(/index\.html$/,'');
 const html=readFileSync(file,'utf8'),title=html.match(/<title>(.*?)<\/title>/s)?.[1],desc=html.match(/<meta name="description" content="([^"]*)"/)?.[1];
 const lang=html.match(/<html lang="([^"]+)"/)?.[1];
 const canonical=html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
 const data=html.match(/<script id="page-data" type="application\/json">(.*?)<\/script>/s)?.[1]||'';
 const links=[...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map(m=>m[1].split(/[?#]/)[0]).filter(u=>u.startsWith('/')&&!u.startsWith('//'));
 if(!title||!desc||!lang||canonical!==base+url||(html.match(/<h1\b/g)||[]).length!==1)issues.push(url);
 const trail=html.match(/<nav class="breadcrumb"[^>]*>(.*?)<\/nav>/s)?.[1];
 const schemas=[...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].flatMap(m=>JSON.parse(m[1]));
 const breadcrumb=schemas.find(s=>s['@type']==='BreadcrumbList');
 if(breadcrumb){
  withBreadcrumb++;
  const items=breadcrumb.itemListElement;
  const hrefs=[...trail?.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)||[]].map(m=>base+m[1]);
  if(!trail||items.length!==hrefs.length+1||items.some((e,i)=>e.position!==i+1||!e.name||e['@type']!=='ListItem'||(i<hrefs.length?e.item!==hrefs[i]:e.item&&e.item!==canonical)))breadcrumbErrors++;
 }else if(trail)breadcrumbErrors++;
 add(titles,title,url); add(descs,desc,url);
 const bytes=Buffer.byteLength(html),zipped=gzipSync(html).length,payload=Buffer.byteLength(data);
 htmlBytes+=bytes;gzipBytes+=zipped;dataBytes+=payload;
 const isStatic=!html.includes('id="directory-filter"')&&!html.includes('id="dictionary-query"')&&!html.includes('id="word-filter"')&&!Object.keys(JSON.parse(data||'{}')).some(k=>!['ui','toolCopy'].includes(k));
 if(isStatic)staticDataBytes+=payload;
 pages.set(url,{links,lang,bytes,zipped,payload,isStatic});
}
const dist=new Map([['/',0]]),queue=['/'];
for(let i=0;i<queue.length;i++){const u=queue[i];for(const v of pages.get(u)?.links||[]){if(pages.has(v)&&!dist.has(v)){dist.set(v,dist.get(u)+1);queue.push(v)}}}
const depth={};for(const d of dist.values())depth[d]=(depth[d]||0)+1;
const sitemap=new Set(),sitemapErrors=[];
for(const file of files(root).filter(f=>/sitemap-[a-z]+\.xml$/.test(f))){
 const lang=path.basename(file).slice(8,-4);
 for(const [,loc] of readFileSync(file,'utf8').matchAll(/<loc>(.*?)<\/loc>/g)){
  const url=loc.slice(base.length);
  if(!loc.startsWith(base+'/')||sitemap.has(url)||pages.get(url)?.lang!==lang||url.endsWith('/search/'))sitemapErrors.push(loc);
  sitemap.add(url);
 }
}
for(const u of pages.keys())if(!u.endsWith('/search/')&&!sitemap.has(u))sitemapErrors.push(u);
const duplicates=map=>{const groups=[...map.values()].filter(a=>a.length>1);return {groups:groups.length,pages:groups.reduce((n,a)=>n+a.length,0),examples:groups.slice(0,3)}};
const report={routes:pages.size,languages:new Set([...pages.values()].map(p=>p.lang)).size,titleDuplicates:duplicates(titles),descriptionDuplicates:duplicates(descs),invalidMetadata:issues.length,orphanPages:pages.size-dist.size,crawlDepth:depth,sitemapUrls:sitemap.size,sitemapErrors:sitemapErrors.length,breadcrumbPages:withBreadcrumb,breadcrumbErrors,htmlBytes,gzipBytes,dataBytes,staticDataBytes,largestGzip:[...pages].sort((a,b)=>b[1].zipped-a[1].zipped).slice(0,3).map(([url,p])=>({url,bytes:p.zipped}))};
console.log(JSON.stringify(report,null,2));
if(process.argv.includes('--check')){
 assert.equal(report.titleDuplicates.groups,0,'duplicate HTML titles');
 assert.equal(report.descriptionDuplicates.groups,0,'duplicate meta descriptions');
 assert.equal(issues.length,0,'metadata, canonical, language or H1 errors');
 assert.equal(report.orphanPages,0,'unreachable pages');
 assert(Math.max(...dist.values())<=3,'crawl depth increased');
 assert.equal(sitemapErrors.length,0,'sitemap inventory errors');
 assert.equal(breadcrumbErrors,0,'visible and structured breadcrumb mismatch');
 assert(pages.size-withBreadcrumb===report.languages,'non-home breadcrumbs missing');
}
