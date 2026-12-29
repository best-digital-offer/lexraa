import {gapVocabularyAliases} from "./gap-vocabulary-search.mjs";
import {synonymKeys} from "./synonym-enrichment.mjs";
import {expressionTopics} from "./expression-topics.mjs";
// Research queries retained as useful search aliases; not keyword-stuffed titles or extra indexable pages.
export const researchQueries={
en:["us","synonyms for happy","synonyms for beautiful","synonyms for calm","synonyms for quick","synonyms for kind","synonyms for clear","other ways to say thank you","other ways to say sorry","other ways to say good morning"],
fr:["fr","synonyme happy anglais","synonyme beautiful anglais","synonyme calm anglais","synonyme quick anglais","synonyme kind anglais","synonyme clear anglais","dire merci en anglais autrement","dire désolé en anglais","dire bonjour en anglais"],
de:["de","happy synonym englisch","beautiful synonym englisch","calm synonym englisch","quick synonym englisch","kind synonym englisch","clear synonym englisch","danke sagen auf englisch","sich entschuldigen auf englisch","guten morgen auf englisch"],
es:["es","sinónimos de happy en inglés","sinónimos de beautiful en inglés","sinónimos de calm en inglés","sinónimos de quick en inglés","sinónimos de kind en inglés","sinónimos de clear en inglés","formas de decir gracias en inglés","formas de decir lo siento en inglés","formas de decir buenos días en inglés"],
pt:["br","sinônimos de happy em inglês","sinônimos de beautiful em inglês","sinônimos de calm em inglês","sinônimos de quick em inglês","sinônimos de kind em inglês","sinônimos de clear em inglês","formas de agradecer em inglês","como pedir desculpas em inglês","como dizer bom dia em inglês"],
nl:["nl","happy synoniem engels","beautiful synoniem engels","calm synoniem engels","quick synoniem engels","kind synoniem engels","clear synoniem engels","bedanken in het engels","sorry zeggen in het engels","goedemorgen in het engels"],
it:["it","sinonimi di happy in inglese","sinonimi di beautiful in inglese","sinonimi di calm in inglese","sinonimi di quick in inglese","sinonimi di kind in inglese","sinonimi di clear in inglese","modi per dire grazie in inglese","come chiedere scusa in inglese","come dire buongiorno in inglese"],
hi:["in","happy synonyms in hindi","beautiful synonyms in hindi","calm synonyms in hindi","quick synonyms in hindi","kind synonyms in hindi","clear synonyms in hindi","other ways to say thank you","other ways to say sorry","other ways to say good morning"],
id:["id","sinonim happy","sinonim beautiful","sinonim calm","sinonim quick","sinonim kind","sinonim clear","cara mengucapkan terima kasih dalam bahasa inggris","cara meminta maaf dalam bahasa inggris","ucapan selamat pagi bahasa inggris"],
tr:["tr","happy eş anlamlısı","beautiful eş anlamlısı","calm eş anlamlısı","quick eş anlamlısı","kind eş anlamlısı","clear eş anlamlısı","ingilizce teşekkür etme","ingilizce özür dileme","ingilizce günaydın"],
ar:["sa","مرادف happy","مرادف beautiful","مرادف calm","مرادف quick","مرادف kind","مرادف clear","طرق قول شكرا بالانجليزي","طرق الاعتذار بالانجليزي","صباح الخير بالانجليزي"],
ja:["jp","happy 類義語","beautiful 類義語","calm 類義語","quick 類義語","kind 類義語","clear 類義語","英語 ありがとう 言い方","英語 謝罪 表現","英語 おはよう"],
zh:["tw","happy 同義詞","beautiful 同義詞","calm 同義詞","quick 同義詞","kind 同義詞","clear 同義詞","英文 感謝 用語","英文 道歉 用語","早安 英文"],
ru:["ru","синоним happy","синоним beautiful","синоним calm","синоним quick","синоним kind","синоним clear","как сказать спасибо на английском","как извиниться на английском","как сказать доброе утро на английском"],
ko:["kr","happy 유의어","beautiful 유의어","calm 유의어","quick 유의어","kind 유의어","clear 유의어","영어 감사 표현","영어 사과 표현","좋은 아침 영어로"],
fi:["fi","happy synonyymit","beautiful synonyymit","calm synonyymit","quick synonyymit","kind synonyymit","clear synonyymit","kiittäminen englanniksi","anteeksipyyntö englanniksi","hyvää huomenta englanniksi"],
fil:["ph","synonyms for happy","synonyms for beautiful","synonyms for calm","synonyms for quick","synonyms for kind","synonyms for clear","other ways to say thank you","other ways to say sorry","other ways to say good morning"]
};
export const synonymAliases=Object.fromEntries(Object.entries(researchQueries).map(([l,[source,...qs]])=>[l,{...Object.fromEntries(synonymKeys.map((word,i)=>[word,[...new Set([qs[i],"synonyms for "+word,"synonym for "+word,word+" synonyms","antonyms for "+word,...(l==="zh"?[word+" 同义词"]:[])])]])),...gapVocabularyAliases[l]}]));
export const expressionAliases=Object.fromEntries(Object.entries(researchQueries).map(([l,[source,...qs]])=>[l,Object.fromEntries(expressionTopics.map((t,i)=>[t.slug,[...new Set([qs[i+6],researchQueries.en[i+7],...(l==="zh"?[["英文 感谢 用语","英文 道歉 用语","早上好 英语"][i]]:[])])]]))]));
