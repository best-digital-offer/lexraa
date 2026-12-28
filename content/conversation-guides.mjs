import {conversationTopics} from "./conversation-topics.mjs";
import {conversationLocalA} from "./conversation-local-a.mjs";
import {conversationLocalB} from "./conversation-local-b.mjs";
const labels={
en:["Everyday English conversation","Phrases and meanings","Usage notes","Practice speaking","Show sample answer"],
fr:["Conversation anglaise au quotidien","Phrases et sens","Conseils d'utilisation","Pratique orale","Afficher une réponse possible"],
de:["Englisch im Alltag sprechen","Sätze und Bedeutungen","Hinweise zum Gebrauch","Sprechen üben","Beispielantwort anzeigen"],
es:["Conversación en inglés cotidiano","Frases y significado","Consejos de uso","Practica en voz alta","Ver respuesta de ejemplo"],
pt:["Conversação em inglês no dia a dia","Frases e significados","Dicas de uso","Pratique falando","Mostrar exemplo de resposta"],
nl:["Engels spreken in het dagelijks leven","Zinnen en betekenissen","Gebruikstips","Oefen hardop","Toon voorbeeldantwoord"],
it:["Conversazione inglese quotidiana","Frasi e significati","Consigli d'uso","Esercitati a parlare","Mostra una risposta possibile"],
hi:["रोज़मर्रा की अंग्रेज़ी बातचीत","वाक्य और अर्थ","इस्तेमाल के सुझाव","बोलने का अभ्यास","उदाहरण उत्तर दिखाएँ"],
id:["Percakapan bahasa Inggris sehari-hari","Kalimat dan arti","Catatan penggunaan","Latihan berbicara","Tampilkan contoh jawaban"],
tr:["Günlük İngilizce konuşma","Cümleler ve anlamları","Kullanım notları","Konuşma alıştırması","Örnek yanıtı göster"],
ar:["المحادثة الإنجليزية اليومية","العبارات ومعانيها","ملاحظات الاستخدام","تدرب على المحادثة","اعرض إجابة نموذجية"],
ja:["日常英会話の練習","英文と意味","使い方のポイント","話す練習","回答例を表示"],
zh:["日常英语会话","句子与含义","用法提示","口语练习","查看参考回答"],
ru:["Повседневный английский","Фразы и значения","Особенности употребления","Устная практика","Показать пример ответа"],
ko:["일상 영어 회화 연습","문장과 뜻","사용할 때 참고할 점","말하기 연습","예시 답변 보기"],
fi:["Englannin arkikeskustelu","Lauseet ja merkitykset","Käyttövinkit","Puhumisen harjoittelu","Näytä esimerkkivastaus"],
fil:["Pang-araw-araw na English conversation","Mga pangungusap at kahulugan","Mga tip sa paggamit","Magsanay magsalita","Ipakita ang halimbawang sagot"]
};
export const conversationLabels=Object.fromEntries(Object.entries(labels).map(([l,[category,phrases,usage,practice,reveal]])=>[l,{category,phrases,usage,practice,reveal}]));
const localQueries={
  "en": [
    "daily use english sentences",
    "english conversation for beginners",
    "asking for directions in english",
    "ordering food in english"
  ],
  "fr": [
    "phrases anglaises de la vie quotidienne",
    "conversation en anglais débutant",
    "demander son chemin en anglais",
    "commander au restaurant en anglais"
  ],
  "de": [
    "englische sätze für den alltag",
    "englisch dialog für anfänger",
    "nach dem weg fragen englisch",
    "essen bestellen englisch"
  ],
  "es": [
    "frases en inglés de uso diario",
    "conversaciones en inglés para principiantes",
    "pedir direcciones en inglés",
    "pedir comida en inglés"
  ],
  "pt": [
    "frases em inglês para o dia a dia",
    "diálogo em inglês para iniciantes",
    "como pedir direções em inglês",
    "como pedir comida em inglês"
  ],
  "nl": [
    "engelse zinnen voor dagelijks gebruik",
    "engelse gesprekken voor beginners",
    "de weg vragen in het engels",
    "eten bestellen in het engels"
  ],
  "it": [
    "frasi in inglese di uso quotidiano",
    "dialoghi in inglese per principianti",
    "chiedere indicazioni in inglese",
    "ordinare al ristorante in inglese"
  ],
  "hi": [
    "daily use english sentences in hindi",
    "english conversation in hindi",
    "asking for directions in english",
    "ordering food in english"
  ],
  "id": [
    "kalimat bahasa inggris sehari hari",
    "percakapan bahasa inggris untuk pemula",
    "menanyakan arah dalam bahasa inggris",
    "memesan makanan dalam bahasa inggris"
  ],
  "tr": [
    "günlük ingilizce cümleler",
    "başlangıç seviyesi ingilizce diyaloglar",
    "ingilizce yol tarifi",
    "ingilizce yemek siparişi verme"
  ],
  "ar": [
    "جمل انجليزية يومية",
    "محادثة انجليزية للمبتدئين",
    "السؤال عن الاتجاهات بالانجليزي",
    "طلب الطعام بالانجليزي"
  ],
  "ja": [
    "日常英会話 フレーズ",
    "英会話 初心者 会話例",
    "道案内 英語",
    "レストラン 注文 英語"
  ],
  "zh": [
    "日常英文句子",
    "英文對話 初學者",
    "問路 英文",
    "點餐 英文"
  ],
  "ru": [
    "английские фразы на каждый день",
    "диалоги на английском для начинающих",
    "как спросить дорогу на английском",
    "как заказать еду на английском"
  ],
  "ko": [
    "일상 영어 문장",
    "초보 영어 회화",
    "영어로 길 묻기",
    "영어로 음식 주문하기"
  ],
  "fi": [
    "englannin arkipäivän fraasit",
    "englannin keskustelu aloittelijalle",
    "tien kysyminen englanniksi",
    "ruoan tilaaminen englanniksi"
  ],
  "fil": [
    "daily use english sentences",
    "english conversation for beginners",
    "asking for directions in english",
    "ordering food in english"
  ]
};
export const conversationAliases=Object.fromEntries(Object.entries(localQueries).map(([l,qs])=>[l,Object.fromEntries(conversationTopics.map((t,i)=>[t.slug,[...new Set([qs[i],localQueries.en[i],...(l==="zh"?["日常英语句子","英语对话 初学者","问路 英语","点餐 英语"].slice(i,i+1):[])])]]))]));
function createGuide(l,t,row){
 const [title,desc,usage,prompt,...meanings]=row;
 const c=conversationLabels[l];
 if(row.length!==10||row.some(s=>!s)||meanings.length!==t.phrases.length)throw Error("Incomplete conversation lesson: "+l+" "+t.slug);
 return {slug:t.slug,title,desc,cluster:"conversation",terms:[],sources:[t.source],sections:[[c.phrases,meanings.join(" ")],[c.usage,usage],[c.practice,prompt]],conversation:{phrases:t.phrases,meanings,usage,prompt,answers:t.answer.map(i=>t.phrases[i]),speakers:t.speakers,related:t.related}};
}
export const conversationGuides=conversationTopics.map(t=>createGuide("en",t,t.row));
const localRows={...conversationLocalA,...conversationLocalB};
export const conversationLocalGuides=Object.fromEntries(Object.keys(labels).filter(l=>l!=="en").map(l=>{
 if(localRows[l]?.length!==conversationTopics.length)throw Error("Missing conversation lessons: "+l);
 return [l,conversationTopics.map((t,i)=>createGuide(l,t,localRows[l][i].split("|")))];
}));
