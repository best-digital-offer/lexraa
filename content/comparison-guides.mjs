import {comparisonTopics as originalComparisonTopics} from "./comparison-topics.mjs";
import {extraComparisonTopics} from "./comparison-topics-extra.mjs";
import {extraComparisonLocal} from "./comparison-local-extra.mjs";
import {spellingComparisonTopics} from "./spelling-comparison-topics.mjs";
import {spellingComparisonLocal} from "./spelling-comparison-local.mjs";
import {gapComparisonTopics} from "./gap-comparison-topics.mjs";
import {gapComparisonLocal} from "./gap-comparison-local.mjs";
const additionalLocal=l=>[...extraComparisonLocal[l],...spellingComparisonLocal[l],...gapComparisonLocal[l]];
const comparisonTopics=[...originalComparisonTopics,...extraComparisonTopics,...spellingComparisonTopics,...gapComparisonTopics];
import {comparisonLocalA} from "./comparison-local-a.mjs";
import {comparisonLocalB} from "./comparison-local-b.mjs";
// Category and accessible self-check labels, written in each edition's language.
const labelRows={
en:["Commonly confused English words","How to choose","Try two sentences","Reveal answers","Practice English grammar"],
fr:["Mots anglais souvent confondus","Comment choisir","Deux phrases à compléter","Afficher les réponses","Pratiquer la grammaire anglaise"],
de:["Häufig verwechselte englische Wörter","So triffst du die Wahl","Zwei Sätze zum Üben","Antworten anzeigen","Englische Grammatik üben"],
es:["Palabras inglesas que se confunden","Cómo elegir","Completa dos frases","Mostrar respuestas","Practicar gramática inglesa"],
pt:["Palavras em inglês que causam confusão","Como escolher","Complete duas frases","Mostrar respostas","Praticar gramática inglesa"],
nl:["Engelse woorden die vaak worden verward","Zo kies je","Vul twee zinnen aan","Toon antwoorden","Engelse grammatica oefenen"],
it:["Parole inglesi spesso confuse","Come scegliere","Completa due frasi","Mostra le risposte","Esercizi di grammatica inglese"],
hi:["अंग्रेज़ी के अक्सर भ्रमित करने वाले शब्द","सही शब्द कैसे चुनें","दो वाक्यों का अभ्यास","उत्तर दिखाएँ","अंग्रेज़ी व्याकरण का अभ्यास"],
id:["Kata bahasa Inggris yang sering tertukar","Cara memilih","Lengkapi dua kalimat","Tampilkan jawaban","Latihan tata bahasa Inggris"],
tr:["Sık karıştırılan İngilizce sözcükler","Nasıl seçilir?","İki cümleyi tamamlayın","Cevapları göster","İngilizce dilbilgisi alıştırması"],
ar:["كلمات إنجليزية يكثر الخلط بينها","كيف تختار؟","أكمل جملتين","اعرض الإجابات","تدرب على قواعد الإنجليزية"],
ja:["間違えやすい英単語","選び方のポイント","二つの文で練習","答えを表示","英文法を練習"],
zh:["容易混淆的英语单词","如何选择","完成两个句子","查看答案","英语语法练习"],
ru:["Английские слова, которые часто путают","Как выбрать","Дополните два предложения","Показать ответы","Практика английской грамматики"],
ko:["자주 혼동하는 영어 단어","선택하는 방법","두 문장 연습하기","정답 보기","영어 문법 연습"],
fi:["Helposti sekoittuvat englannin sanat","Näin valitset","Täydennä kaksi lausetta","Näytä vastaukset","Harjoittele englannin kielioppia"],
fil:["Mga salitang English na madalas mapagpalit","Paano pumili","Buuin ang dalawang pangungusap","Ipakita ang mga sagot","Magsanay sa English grammar"]
};
export const comparisonLabels=Object.fromEntries(Object.entries(labelRows).map(([l,[category,choose,practice,reveal,grammar]])=>[l,{category,choose,practice,reveal,grammar}]));
const queryRows={
 "en": [
  "advice vs advise",
  "accept vs except",
  "lose vs loose",
  "say vs tell",
  "since vs for",
  "bring vs take",
  "much vs many",
  "further vs farther"
 ],
 "fr": [
  "différence advice advise",
  "différence accept except",
  "différence lose loose",
  "différence say tell",
  "différence since for",
  "différence bring take",
  "différence much many",
  "différence further farther"
 ],
 "de": [
  "advice advise unterschied",
  "accept except unterschied",
  "lose loose unterschied",
  "say tell unterschied",
  "since for unterschied",
  "bring take unterschied",
  "much many unterschied",
  "further farther unterschied"
 ],
 "es": [
  "diferencia entre advice y advise",
  "diferencia entre accept y except",
  "diferencia entre lose y loose",
  "diferencia entre say y tell",
  "diferencia entre since y for",
  "diferencia entre bring y take",
  "diferencia entre much y many",
  "diferencia entre further y farther"
 ],
 "pt": [
  "diferença entre advice e advise",
  "diferença entre accept e except",
  "diferença entre lose e loose",
  "diferença entre say e tell",
  "diferença entre since e for",
  "diferença entre bring e take",
  "diferença entre much e many",
  "diferença entre further e farther"
 ],
 "it": [
  "differenza tra advice e advise",
  "differenza tra accept e except",
  "differenza tra lose e loose",
  "differenza tra say e tell",
  "differenza tra since e for",
  "differenza tra bring e take",
  "differenza tra much e many",
  "differenza tra further e farther"
 ],
 "nl": [
  "advice advise verschil",
  "accept except verschil",
  "lose loose verschil",
  "say tell verschil",
  "since for verschil",
  "bring take verschil",
  "much many verschil",
  "further farther verschil"
 ],
 "tr": [
  "advice advise farkı",
  "accept except farkı",
  "lose loose farkı",
  "say tell farkı",
  "since for farkı",
  "bring take farkı",
  "much many farkı",
  "further farther farkı"
 ],
 "hi": [
  "advice and advise difference in hindi",
  "accept and except difference in hindi",
  "lose and loose difference in hindi",
  "say and tell difference in hindi",
  "since and for use in hindi",
  "bring and take difference in hindi",
  "much and many use in hindi",
  "further and farther difference in hindi"
 ],
 "id": [
  "perbedaan advice dan advise",
  "perbedaan accept dan except",
  "perbedaan lose dan loose",
  "perbedaan say dan tell",
  "perbedaan since dan for",
  "perbedaan bring dan take",
  "perbedaan much dan many",
  "perbedaan further dan farther"
 ],
 "ar": [
  "الفرق بين advice و advise",
  "الفرق بين accept و except",
  "الفرق بين lose و loose",
  "الفرق بين say و tell",
  "الفرق بين since و for",
  "الفرق بين bring و take",
  "الفرق بين much و many",
  "الفرق بين further و farther"
 ],
 "ja": [
  "advice advise 違い",
  "accept except 違い",
  "lose loose 違い",
  "say tell 違い",
  "since for 違い",
  "bring take 違い",
  "much many 違い",
  "further farther 違い"
 ],
 "zh": [
  "advice advise 差別",
  "accept except 差別",
  "lose loose 差別",
  "say tell 差別",
  "since for 差別",
  "bring take 差別",
  "much many 差別",
  "further farther 差別"
 ],
 "ru": [
  "advice advise разница",
  "accept except разница",
  "lose loose разница",
  "say tell разница",
  "since for разница",
  "bring take разница",
  "much many разница",
  "further farther разница"
 ],
 "ko": [
  "advice advise 차이",
  "accept except 차이",
  "lose loose 차이",
  "say tell 차이",
  "since for 차이",
  "bring take 차이",
  "much many 차이",
  "further farther 차이"
 ],
 "fi": [
  "advice advise ero",
  "accept except ero",
  "lose loose ero",
  "say tell ero",
  "since for ero",
  "bring take ero",
  "much many ero",
  "further farther ero"
 ],
 "fil": [
  "advice vs advise",
  "accept vs except",
  "lose vs loose",
  "say vs tell",
  "since vs for",
  "bring vs take",
  "much vs many",
  "further vs farther"
 ]
};
const extraEnglishAliases={
 "when-can-i-vs-when-i-can":["when I can or when can I","when can I or when I can"],
 "might-as-well-vs-mine-as-well":["mine as well or might as well","might as well or mine as well"],
 "welcome-vs-welcomed":["you are always welcomed vs welcome","you are always welcome or welcomed"],
 "input-or-imput":["input or imput","imput or input","correct spelling of input"],
 "passerby-vs-passersby":["passersby or passerbys","passerby plural","passersby vs passerbys"],
 "spelled-vs-spelt":["spelt or spelled","spelled or spelt","spelt vs spelled"],
 "gases-or-gasses":["gases or gasses","plural of gas","gasses or gases"],
 "impatient-vs-inpatient":["impatient or inpatient","inpatient vs impatient"],
 "receiver-or-reciever":["reciever","receiver vs reciever","correct spelling of receiver"],
 "choir-vs-chorus":["choir meaning","choir vs chorus"],
 "day-off-vs-off-day":["day off meaning","off day meaning","day off vs off day"],
 "ingrained-vs-engrained":["ingrained meaning","engrained vs ingrained","ingrained or engrained"]
};
export const comparisonAliases=Object.fromEntries(Object.entries(queryRows).map(([l,queries])=>[l,Object.fromEntries(comparisonTopics.map((topic,i)=>{
 const fallback=queries[i]||(l==="en"?topic.english[0]:additionalLocal(l)[i-originalComparisonTopics.length].split("|")[0]);
 return [topic.slug,[...new Set([queries[i]||fallback,topic.words.join(" vs "),...(l==="en"?(extraEnglishAliases[topic.slug]||[]):[])])]];
}))]));
function createGuide(l,topic,row){
 const [title,desc,left,right,distinction,feedback]=row;const copy=comparisonLabels[l];
 if(row.length!==6||row.some(x=>!x))throw Error("Incomplete comparison: "+l+" "+topic.slug);
 return {slug:topic.slug,cluster:"grammar",comparison:{words:topic.words,explanations:[left,right],examples:topic.examples,distinction,questions:topic.questions,answers:topic.answers,feedback,related:topic.related},title,desc,terms:[],sources:topic.sources,sections:[[topic.words[0],left],[topic.words[1],right],[copy.choose,distinction],[copy.practice,feedback]]};
}
export const comparisonGuides=comparisonTopics.map(topic=>createGuide("en",topic,topic.english));
export const comparisonLocalGuides=Object.fromEntries(Object.keys(comparisonLabels).filter(l=>l!=="en").map(l=>{
 const rows=[...(comparisonLocalA[l]||[]),...(comparisonLocalB[l]||[]),...additionalLocal(l)];
 if(rows.length!==comparisonTopics.length)throw Error("Missing comparison translations: "+l);
 return [l,comparisonTopics.map((topic,i)=>createGuide(l,topic,rows[i].split("|")))];
}));
