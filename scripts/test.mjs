import assert from 'node:assert/strict';
import {existsSync,readFileSync,readdirSync} from 'node:fs';
import path from 'node:path';
import {entries} from '../content/entries.mjs';
import {locales,toolsCopy,categoryNames} from '../content/locales.mjs';
import {translations} from '../content/translations.mjs';
import {toolSlugs,toolDescriptions,emojis} from '../content/tool-data.mjs';
const root=path.resolve('dist');
assert.equal(new Set(entries.map(x=>x[1])).size,entries.length,'No duplicate slugs');
for (const l of Object.keys(locales)) {
 assert(Object.values(locales[l]).every(Boolean),l+' locale dictionary complete');
 assert.equal(toolsCopy[l].length,21);
 assert.equal(toolDescriptions[l].length,7);
 assert.equal(categoryNames[l].length,6);
 assert(emojis[l].every(x=>x[0]&&x[1]));
 if(l!=='en'){
  assert.equal(Object.keys(translations[l]).length,12);
  assert(Object.values(translations[l]).every(x=>x.meaning&&x.interpretation&&x.note));
 }
 for(const s of toolSlugs)assert(existsSync(path.join(root,l==='en'?'':l,'tools',s,'index.html')),'localized tool '+l+'/'+s);
}
function files(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(d=>d.isDirectory()?files(path.join(dir,d.name)):[path.join(dir,d.name)]);}
let pages=0,links=0;const failures=[];
for(const f of files(root).filter(x=>x.endsWith('/index.html')||x.endsWith('/404.html'))){
 const html=readFileSync(f,'utf8');pages++;
 for(const match of html.matchAll(/(?:href|src|action)="(\/[^"]*)"/g)){
  const pathname=match[1].split(/[?#]/,1)[0];if(!pathname||pathname.startsWith('//'))continue;
  const dest=path.extname(pathname)?path.join(root,pathname):path.join(root,pathname,'index.html');
  if(!existsSync(dest))failures.push([f,pathname]);links++;
 }
 assert(!html.includes('>undefined<'),f+' undefined text');
 assert(/<title>[^<]+<\/title>/.test(html));
 assert(html.includes('<meta name="description"'));
}
assert.deepEqual(failures,[],'Broken local links');
const report=JSON.parse(readFileSync(path.join(root,'build-report.json'),'utf8'));
assert.equal(pages,report.routes+1);
console.log('PASS', pages,'HTML pages; checked',links,'internal href/src/action links; all locale and tool data valid.');
