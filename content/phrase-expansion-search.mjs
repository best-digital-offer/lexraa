import {phraseTopics} from "./phrase-expansion.mjs";
// Natural local navigation phrases rather than measured volume claims or doorway routes.
const templates={
 en:"{w} meaning",fr:"{w} signification",de:"{w} bedeutung",es:"{w} significado",pt:"{w} significado",nl:"{w} betekenis",it:"{w} significato",hi:"{w} meaning in hindi",id:"{w} artinya",tr:"{w} ne demek",ar:"معنى {w}",ja:"{w} 意味",zh:"{w} 意思",ru:"{w} значение",ko:"{w} 뜻",fi:"{w} merkitys",fil:"{w} meaning in tagalog"
};
const extra={"Turn down":["turn down phrasal verb"],"Look after":["look after phrasal verb"],"Figure out":["figure out phrasal verb"],"Run out of":["run out meaning","run out of phrasal verb"],"The ball is in your court":["the ball's in your court meaning","ball in your court meaning"],"Get the hang of it":["get the hang of something meaning","getting the hang of it meaning"]};
export const phraseAliases=Object.fromEntries(Object.entries(templates).map(([l,t])=>[l,Object.fromEntries(phraseTopics.map(({term})=>[term,[...new Set([t.replace("{w}",term.toLowerCase()),term.toLowerCase()+" meaning",...(extra[term]||[])])]]))]));
