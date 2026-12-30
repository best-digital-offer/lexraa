// Local-only inventory check. No API requests, credentials or paid tools.
// Source snapshots remain immutable; later decisions are explicit overlays.
import {readFileSync,existsSync} from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
const project=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const readJson=f=>JSON.parse(readFileSync(f,"utf8"));
const evidenceFile=name=>readJson(path.join(project,"docs",name));
const historical=evidenceFile("ai-citation-recovery-2026-12-29.json").lexraa.audit;
const previous=evidenceFile("ai-citation-remaining-2026-12-29.json");
const followup=evidenceFile("ai-citation-followup-2026-12-29.json");
const overrides=new Map([...previous.recovered,...followup.recovered].map(x=>[x.path,x]));
export const citationInventory=historical.map(x=>({...x,...(overrides.get(x.path)||{})}));
export function normalizeLexraaPath(url){
 let u;try{u=new URL(url);}catch{throw Error("Provide an exact absolute source URL");}
 if(!["https:","http:"].includes(u.protocol)||!["lexraa.com","www.lexraa.com"].includes(u.hostname)||u.port||u.username||u.password)throw Error("Only actual lexraa.com URLs are accepted");
 if(!/^\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]*$/.test(u.pathname))throw Error("Unsupported URL path; inspect manually");
 return u.pathname.endsWith("/")?u.pathname:u.pathname+"/";
}
export function inventorySummary(rows=citationInventory){
 const count=status=>rows.filter(x=>x.status===status).length;
 return {identified:rows.length,exactPages:count("page"),redirects:count("redirect"),deferred:count("deferred"),historicalAppearances:rows.reduce((s,x)=>s+x.appearances,0),resolvedAppearances:rows.filter(x=>x.status!=="deferred").reduce((s,x)=>s+x.appearances,0)};
}
export function validateObservations(rows){
 if(!Array.isArray(rows))throw Error("Observations must be an array");
 const seen=new Set(),out=[];
 for(const [i,r] of rows.entries()){
  if(!r||!["ai-citation","google-ai-performance","public-search","backlink","archive"].includes(r.kind))throw Error("Invalid evidence kind at row "+(i+1));
  if(typeof r.provider!=="string"||!r.provider.trim()||typeof r.evidence!=="string"||!r.evidence.trim())throw Error("Provider and evidence reference required at row "+(i+1));
  if(typeof r.observedAt!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(r.observedAt)||Number.isNaN(Date.parse(r.observedAt))||new Date(r.observedAt).toISOString().slice(0,10)!==r.observedAt)throw Error("Invalid observation date at row "+(i+1));
  for(const k of ["engine","market","prompt"])if(r[k]!=null&&typeof r[k]!=="string")throw Error("Invalid "+k+" at row "+(i+1));
  if(typeof r.url!=="string")throw Error("Exact source URL required at row "+(i+1));
  const route=normalizeLexraaPath(r.url);
  const key=JSON.stringify([r.kind,r.provider.toLowerCase().trim(),r.observedAt,(r.engine||"").toLowerCase().trim(),(r.market||"").toLowerCase().trim(),(r.prompt||"").trim(),route]);
  if(seen.has(key))continue;
  seen.add(key);
  out.push({kind:r.kind,provider:r.provider.trim(),observedAt:r.observedAt,url:r.url,path:route,engine:r.engine||null,market:r.market||null,prompt:r.prompt||null,evidence:r.evidence.trim()});
 }
 return out;
}
export function auditBuiltRoutes(root=path.join(project,"dist")){
 const config=readJson(path.join(project,"vercel.json"));
 const sitemap=readFileSync(path.join(root,"sitemap-en.xml"),"utf8");
 const checked=route=>{
  const html=path.join(root,route,"index.html");
  const real=existsSync(html);
  const canonical=real&&readFileSync(html,"utf8").includes('rel="canonical" href="https://www.lexraa.com'+route+'"');
  const inSitemap=sitemap.includes("<loc>https://www.lexraa.com"+route+"</loc>");
  return {real,canonical,inSitemap};
 };
 const check=(row)=>{
  const state=checked(row.path),redirect=config.redirects.find(x=>x.source===row.path);
  let ok=false;
  if(row.status==="page")ok=state.real&&state.canonical&&state.inSitemap&&!redirect;
  else if(row.status==="redirect"){
   const target=checked(row.destination);
   ok=!state.real&&!state.inSitemap&&!!redirect&&redirect.permanent===true&&redirect.destination===row.destination&&target.real&&target.canonical&&target.inSitemap&&!config.redirects.some(x=>x.source===row.destination);
  }else if(row.status==="deferred")ok=!state.real&&!state.inSitemap&&!redirect;
  return {...row,verified:ok};
 };
 const citationRows=citationInventory.map(check),publicRows=followup.publicSearchObservations.map(check);
 return {citationRows,publicRows,failures:[...citationRows,...publicRows].filter(r=>!r.verified).map(r=>r.path)};
}
export function observationSummary(observations){
 const known=new Set(citationInventory.map(x=>x.path));
 const byKind={};
 for(const kind of ["ai-citation","google-ai-performance","public-search","backlink","archive"]){
  const matches=observations.filter(x=>x.kind===kind),paths=[...new Set(matches.map(x=>x.path))].sort();
  byKind[kind]={observations:matches.length,distinctPaths:paths.length,alreadyInventoried:paths.filter(p=>known.has(p)),notInHistoricalCitationInventory:paths.filter(p=>!known.has(p))};
 }
 return byKind;
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
  const args=process.argv.slice(2);
  if(args.length>1)throw Error("Usage: npm run audit:citations -- [observations.json]");
  const local=auditBuiltRoutes(),observations=args.length?validateObservations(readJson(path.resolve(args[0]))):[];
  console.log(JSON.stringify({historical:inventorySummary(),verifiedHistoricalRows:local.citationRows.filter(x=>x.verified).length,verifiedPublicSearchRows:local.publicRows.filter(x=>x.verified).length,deferred:citationInventory.filter(x=>x.status==="deferred").map(x=>x.path),newObservations:observationSummary(observations),failures:local.failures,caveat:"Historical provider data and new observations are separate. An observation row is not a provider citation count. No URLs are published or submitted by this script."},null,2));
  if(local.failures.length)process.exitCode=1;
 }catch(err){console.error(err.message);process.exitCode=1;}
}
