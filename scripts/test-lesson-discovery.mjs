// Exercise the same browser ranking code using the built search data; verify
// exact full titles and the historical search phrases against real destinations.
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
import {searchIntentLessons} from "../content/search-intent-lessons.mjs";
import {historicalChatSearchAliases} from "../content/historical-chat-search.mjs";
import {entries} from "../content/entries.mjs";
import {locales} from "../content/locales.mjs";
const js=readFileSync("assets/site.js","utf8")+"\n;globalThis.lookup=(query)=>ranked(query)[0]?.path;";
const slugs=new Map(entries.map(([term,slug])=>[term,slug]));
const extract=html=>JSON.parse(html.match(/id="page-data" type="application\/json">(.*?)<\/script>/s)[1]);
function run(data,locale){
 const nodes={"#page-data":{textContent:JSON.stringify(data)},"#tool-input":{value:"",addEventListener(){}},"#tool-results":{innerHTML:""}};
 const ctx={Intl,URLSearchParams,console,location:{search:""},document:{documentElement:{lang:locale},querySelector(s){return nodes[s]||null},querySelectorAll(){return []}}};
 vm.runInNewContext(js,ctx);
 return ctx.lookup;
}
let titles=0,phrases=0,toolPhrases=0;
assert.deepEqual(Object.keys(historicalChatSearchAliases).sort(),Object.keys(locales).sort());
for(const l of Object.keys(locales)){
 const prefix=l==="en"?"":l+"/";
 const search=extract(readFileSync("dist/"+prefix+"search/index.html","utf8"));
 const finder=extract(readFileSync("dist/"+prefix+"tools/acronym-finder/index.html","utf8"));
 const lookup=run(search,l),toolLookup=run(finder,l);
 for(const [term,lesson] of Object.entries(searchIntentLessons[l])){
  const path="/"+prefix+slugs.get(term)+"/";
  assert.equal(lookup(lesson.title),path,l+" exact published title: "+lesson.title);
  titles++;
 }
 for(const [term,aliases] of Object.entries(historicalChatSearchAliases[l])){
  const path="/"+prefix+slugs.get(term)+"/";
  for(const alias of aliases){
   assert.equal(lookup(alias),path,l+" search: "+alias);phrases++;
   assert.equal(toolLookup(alias),path,l+" acronym finder: "+alias);toolPhrases++;
  }
 }
}
console.log("PASS: "+titles+" exact published lesson titles, "+phrases+" chat search phrases and "+toolPhrases+" acronym-finder phrases across 17 locales.");
