import {expressionTopics} from "./expression-topics.mjs";
import {expressionLocalA} from "./expression-local-a.mjs";
import {expressionLocalB} from "./expression-local-b.mjs";
import {conversationLabels} from "./conversation-guides.mjs";
const categories={
en:"Alternative English expressions",fr:"Autres façons de s’exprimer en anglais",de:"Alternative englische Ausdrücke",es:"Expresiones alternativas en inglés",pt:"Expressões alternativas em inglês",nl:"Alternatieve Engelse uitdrukkingen",it:"Espressioni alternative in inglese",hi:"अंग्रेज़ी में अलग-अलग अभिव्यक्तियाँ",id:"Ungkapan alternatif dalam bahasa Inggris",tr:"Alternatif İngilizce ifadeler",ar:"تعابير إنجليزية بديلة",ja:"英語の言い換え表現",zh:"英语表达的多种说法",ru:"Альтернативные английские выражения",ko:"다양한 영어 표현",fi:"Vaihtoehtoiset englannin ilmaisut",fil:"Mga alternatibong English expression"
};
export const expressionLabels=Object.fromEntries(Object.entries(categories).map(([l,category])=>[l,{...conversationLabels[l],category}]));
function make(l,t,row){
 const [title,desc,usage,prompt,...meanings]=row;
 if(row.length!==9||row.some(x=>!x)||meanings.length!==t.phrases.length)throw Error("Incomplete expressions: "+l+" "+t.slug);
 const c=expressionLabels[l];
 return {slug:t.slug,title,desc,cluster:"expressions",terms:[],sections:[[c.phrases,meanings.join(" ")],[c.usage,usage],[c.practice,prompt]],sources:[t.source],expression:{phrases:t.phrases,meanings,usage,prompt,answers:t.answer.map(i=>t.phrases[i]),related:t.related,words:t.words}};
}
export const expressionGuides=expressionTopics.map(t=>make("en",t,t.english));
const localRows={...expressionLocalA,...expressionLocalB};
export const expressionLocalGuides=Object.fromEntries(Object.keys(categories).filter(l=>l!=="en").map(l=>{
 if(localRows[l]?.length!==expressionTopics.length)throw Error("Missing expression translations: "+l);
 return [l,expressionTopics.map((t,i)=>make(l,t,localRows[l][i].split("|")))];
}));
