import {workplaceAliases} from "./workplace-local.mjs";
import {phraseAliases} from "./phrase-expansion-search.mjs";
// Local query wording for internal navigation, not hidden SEO keywords.
// These are researched query forms describing actual, available lesson content.
const queries={
 "en": [
  "break the ice meaning",
  "spill the beans meaning",
  "give up meaning",
  "put off meaning",
  "borrow vs lend",
  "phrasal verbs examples",
  "start synonyms",
  "finish synonyms"
 ],
 "fr": [
  "break the ice signification",
  "spill the beans signification",
  "give up traduction",
  "put off signification",
  "différence borrow lend",
  "phrasal verbs anglais",
  "start synonymes",
  "finish synonymes"
 ],
 "de": [
  "break the ice bedeutung",
  "spill the beans bedeutung",
  "give up bedeutung",
  "put off bedeutung",
  "borrow lend unterschied",
  "phrasal verbs englisch",
  "start synonym englisch",
  "finish synonym englisch"
 ],
 "es": [
  "break the ice significado",
  "spill the beans significado",
  "give up significado",
  "put off significado",
  "diferencia entre borrow y lend",
  "phrasal verbs ejemplos",
  "sinonimos de start",
  "sinonimos de finish"
 ],
 "pt": [
  "break the ice significado",
  "spill the beans significado",
  "give up significado",
  "put off significado",
  "diferença entre borrow e lend",
  "phrasal verbs exemplos",
  "sinônimo de start em inglês",
  "sinônimo de finish em inglês"
 ],
 "it": [
  "break the ice significato",
  "spill the beans significato",
  "give up significato",
  "put off significato",
  "differenza tra borrow e lend",
  "phrasal verbs inglese",
  "start sinonimo inglese",
  "finish sinonimo inglese"
 ],
 "nl": [
  "break the ice betekenis",
  "spill the beans betekenis",
  "give up betekenis",
  "put off betekenis",
  "borrow lend verschil",
  "phrasal verbs engels",
  "start synoniem engels",
  "finish synoniem engels"
 ],
 "tr": [
  "break the ice ne demek",
  "spill the beans ne demek",
  "give up ne demek",
  "put off ne demek",
  "borrow lend farkı",
  "phrasal verbs örnekleri",
  "start eş anlamlısı",
  "finish eş anlamlısı"
 ],
 "hi": [
  "break the ice meaning in hindi",
  "spill the beans meaning in hindi",
  "give up meaning in hindi",
  "put off meaning in hindi",
  "borrow and lend difference in hindi",
  "phrasal verbs in hindi",
  "start synonyms in english",
  "finish synonyms in english"
 ],
 "id": [
  "break the ice artinya",
  "spill the beans artinya",
  "give up artinya",
  "put off artinya",
  "perbedaan borrow dan lend",
  "contoh phrasal verb",
  "sinonim start",
  "sinonim finish"
 ],
 "ar": [
  "معنى break the ice",
  "معنى spill the beans",
  "معنى give up",
  "معنى put off",
  "الفرق بين borrow و lend",
  "phrasal verbs بالعربي",
  "مرادف start",
  "مرادف finish"
 ],
 "ja": [
  "break the ice 意味",
  "spill the beans 意味",
  "give up 意味",
  "put off 意味",
  "borrow lend 違い",
  "句動詞 英語",
  "start 類義語",
  "finish 類義語"
 ],
 "zh": [
  "break the ice 意思",
  "spill the beans 意思",
  "give up 意思",
  "put off 意思",
  "borrow lend 差別",
  "片語動詞",
  "start 同義詞",
  "finish 同義詞"
 ],
 "ru": [
  "break the ice перевод",
  "spill the beans перевод",
  "give up перевод",
  "put off перевод",
  "borrow lend разница",
  "фразовые глаголы английского",
  "start синоним",
  "finish синоним"
 ],
 "ko": [
  "break the ice 뜻",
  "spill the beans 뜻",
  "give up 뜻",
  "put off 뜻",
  "borrow lend 차이",
  "영어 구동사",
  "start 유의어",
  "finish 유의어"
 ],
 "fi": [
  "break the ice suomeksi",
  "spill the beans suomeksi",
  "give up suomeksi",
  "put off suomeksi",
  "borrow lend ero",
  "englannin fraasiverbit",
  "start synonyymi",
  "finish synonyymi"
 ],
 "fil": [
  "break the ice meaning tagalog",
  "spill the beans meaning tagalog",
  "give up meaning tagalog",
  "put off meaning tagalog",
  "borrow and lend difference",
  "phrasal verbs examples",
  "start synonyms",
  "finish synonyms"
 ]
};
const ids=["Break the ice","Spill the beans","Give up","Put off","borrow-vs-lend","phrasal-verbs-with-examples","start","finish"];
export const languageLearningAliases=Object.fromEntries(Object.entries(queries).map(([l,qs])=>[l,{...Object.fromEntries(ids.map((id,i)=>[id,[qs[i]]])),...phraseAliases[l],...workplaceAliases[l]}]));
