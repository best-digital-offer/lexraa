import {gapVocabularyKeys} from "./gap-vocabulary.mjs";
// Search-navigation phrases, not extra pages or claims of measured query demand.
const templates={
 en:["{w} meaning","{w} antonym"],
 fr:["signification de {w}","synonyme de {w}"],
 de:["{w} bedeutung","{w} synonym"],
 es:["{w} significado","sinónimo de {w}"],
 pt:["{w} significado","sinônimo de {w}"],
 nl:["{w} betekenis","{w} synoniem"],
 it:["{w} significato","sinonimo di {w}"],
 hi:["{w} meaning in hindi","{w} का अर्थ"],
 id:["{w} artinya","sinonim {w}"],
 tr:["{w} ne demek","{w} eş anlamlısı"],
 ar:["معنى {w}","مرادف {w}"],
 ja:["{w} 意味","{w} 類義語"],
 zh:["{w} 意思","{w} 同义词"],
 ru:["{w} значение","синоним {w}"],
 ko:["{w} 뜻","{w} 유의어"],
 fi:["{w} merkitys","{w} synonyymit"],
 fil:["{w} meaning in tagalog","{w} kahulugan"]
};
const variations={
 forgo:["forgo meaning","forwent meaning","forgone meaning"],
 reschedule:["rescheduled","rescheduled meaning","rescheduling meaning"],
 anywhere:["anywhere meaning"],
 deregister:["deregister meaning","unregister synonym"],
 envision:["envision meaning","envisage synonym"],
 savor:["savor meaning","savour meaning","savour synonyms"]
};
export const gapVocabularyAliases=Object.fromEntries(Object.entries(templates).map(([l,patterns])=>[l,Object.fromEntries(gapVocabularyKeys.map(w=>[w,[...new Set([...patterns.map(p=>p.replace("{w}",w)),w+" meaning",w+" synonyms","synonym for "+w,"synonyms for "+w,"antonym of "+w,"antonyms for "+w,...variations[w]])]]))]));
