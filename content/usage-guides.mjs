import {usageTopics} from "./usage-topics.mjs";
import {usageLocal} from "./usage-local.mjs";
import {conversationLabels} from "./conversation-guides.mjs";
// Section labels, register labels, and natural queries. Search aliases are only for the internal site search.
const rows={
en:["English vocabulary and register","Conversational","More formal","Practice","english collocations|collocations examples|common english collocations","make vs do|difference between make and do|do or make","formal and informal english|formal and informal words|formal vs informal english"],
fr:["Vocabulaire et registres de l'anglais","Courant","Plus formel","Exercice","collocations anglais|collocations en anglais","make ou do","anglais formel et informel"],
de:["Englischer Wortschatz und Sprachregister","Alltagssprache","Formeller","Übung","englisch kollokationen","make oder do","formelle und informelle sprache englisch"],
es:["Vocabulario y registros del inglés","Conversacional","Más formal","Ejercicio","colocaciones en inglés|collocations en inglés","make y do diferencia","inglés formal e informal"],
pt:["Vocabulário e registros do inglês","Conversacional","Mais formal","Exercício","colocações em inglês|collocations em inglês","diferença entre do e make","inglês formal e informal"],
nl:["Engelse woordenschat en taalregister","Alledaags","Formeler","Oefening","engelse collocaties","make of do engels","formeel en informeel engels"],
it:["Vocabolario e registri dell'inglese","Colloquiale","Più formale","Esercizio","collocazioni inglese|collocations inglese","differenza tra do e make","inglese formale e informale"],
hi:["अंग्रेज़ी शब्दावली और भाषा-शैली","बोलचाल","अधिक औपचारिक","अभ्यास","collocation meaning in hindi|अंग्रेज़ी कोलोकेशन","make और do में अंतर|difference between make and do","अंग्रेजी में औपचारिक और अनौपचारिक शब्द|formal and informal english"],
id:["Kosakata dan ragam bahasa Inggris","Percakapan","Lebih formal","Latihan","collocation bahasa inggris|contoh collocation","perbedaan do dan make","bahasa inggris formal dan informal"],
tr:["İngilizce kelime bilgisi ve üslup","Günlük","Daha resmî","Alıştırma","ingilizce collocations","do ve make farkı","resmi ve günlük ingilizce"],
ar:["المفردات الإنجليزية ومستويات اللغة","لغة المحادثة","أكثر رسمية","تمرين","المتلازمات اللفظية في اللغة الإنجليزية","الفرق بين make و do","اللغة الإنجليزية الرسمية وغير الرسمية"],
ja:["英語の語彙と文体","日常的な表現","よりフォーマル","練習問題","英語 コロケーション","make do 違い","英語 フォーマル カジュアル 表現"],
zh:["英语词汇与语体","日常表达","较正式的表达","练习","英语搭配","make和do的区别","正式与非正式英语"],
ru:["Английская лексика и регистры","Разговорный вариант","Более формальный","Упражнение","коллокации в английском языке","разница между make и do","формальный и неформальный английский"],
ko:["영어 어휘와 표현의 격식","일상 표현","더 격식 있는 표현","연습","영어 연어","make do 차이","격식체 비격식체 영어"],
fi:["Englannin sanasto ja kielirekisterit","Arkinen","Muodollisempi","Harjoitus","englannin kollokaatiot","make ja do ero","muodollinen ja epämuodollinen englanti"],
fil:["English vocabulary at register","Pang-araw-araw","Mas pormal","Pagsasanay","english collocations|collocations examples","make vs do","formal informal english"]
};
export const usageLabels=Object.fromEntries(Object.entries(rows).map(([l,[category,casual,formal,practice]])=>[l,{...conversationLabels[l],category,casual,formal,practice}]));
export const usageAliases=Object.fromEntries(Object.entries(rows).map(([l,row])=>[l,Object.fromEntries(usageTopics.map((t,i)=>[t.slug,[...new Set([...row[i+4].split("|"),...rows.en[i+4].split("|")])]]))]));
function make(l,t,row){
 const [title,desc,usage,prompt,...meanings]=row,c=usageLabels[l];
 if(row.length!==10||row.some(x=>!x)||meanings.length!==t.examples.length)throw Error("Incomplete usage lesson "+l+" "+t.slug);
 return {slug:t.slug,title,desc,cluster:"word-usage",terms:[],sections:[[c.phrases,meanings.join(" ")],[c.usage,usage],[c.practice,prompt]],sources:t.sources,usageLesson:{examples:t.examples.map(([label,sentence,formal],i)=>({label,sentence,...(formal?{formal}:{}),meaning:meanings[i]})),usage,prompt,questions:t.questions,answers:t.answers,related:t.related,tools:t.tools,words:t.words}};
}
export const usageGuides=usageTopics.map(t=>make("en",t,t.english));
export const usageLocalGuides=Object.fromEntries(Object.keys(rows).filter(l=>l!=="en").map(l=>[l,usageTopics.map((t,i)=>make(l,t,usageLocal[l][i].split("|")))]));
