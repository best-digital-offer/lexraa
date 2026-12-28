// Native-language titles describe each entry's real meaning and usage.
const rows={
 fr:["OTP : que veut dire ce sigle ?","WTV : que signifie whatever dans un message ?","IMY : signification dans un message","FOMO : signification et exemples","STP : signification dans un message","SVP : signification et différence avec STP"],
 de:["OTP Bedeutung: Einmalpasswort oder Lieblingspaar?","WTV Bedeutung im Chat","IMY Bedeutung: I miss you im Chat","FOMO Bedeutung und Beispiele","kA Abkürzung: keine Ahnung im Chat","vllt Abkürzung: Was bedeutet vllt?"],
 es:["OTP: significado en mensajes y códigos","WTV: significado de whatever en un chat","IMY: significado de I miss you","FOMO: significado y ejemplos","XFA: significado en mensajes","TB: significado de también en un chat"],
 pt:["OTP: significado de código ou casal favorito","WTV: significado em mensagens","IMY: significado de I miss you","FOMO: significado e exemplos","PFV: significado em mensagens","OBG: significado e como usar"],
 nl:["OTP betekenis: eenmalige code of favoriet koppel","WTV betekenis in berichten","IMY betekenis: I miss you","FOMO betekenis en voorbeelden","wss betekenis: wat betekent wss in een chat?","mvg betekenis: met vriendelijke groet"],
 it:["OTP: significato di codice o coppia preferita","WTV: significato in chat","IMY: significato di I miss you","FOMO: significato ed esempi","NN: significato nei messaggi","XK: significato in chat"],
 hi:["OTP का मतलब: एक बार का पासवर्ड या पसंदीदा जोड़ी","WTV का मतलब चैट में","IMY का मतलब: I miss you","FOMO का मतलब और उदाहरण","kya का मतलब चैट में","theek hai का मतलब और इस्तेमाल"],
 id:["Arti OTP: kode sekali pakai atau pasangan favorit","Arti WTV dalam chat","Arti IMY dalam chat: I miss you","Arti FOMO dan contohnya","Arti WKWK dalam chat bahasa Indonesia","Arti mager dan contoh penggunaan"],
 tr:["OTP ne demek? Tek kullanımlık şifre veya favori çift","WTV ne demek? Mesajlarda kullanımı","IMY ne demek? I miss you","FOMO ne demek? Örnekler","SLM ne demek? Mesajlarda selam","MRB ne demek? Mesajlarda merhaba"],
 ar:["ما معنى OTP؟ رمز مؤقت أو ثنائي مفضل","معنى WTV في المحادثات","معنى IMY: أفتقدك","معنى FOMO وأمثلة","معنى shukran في المحادثات","معنى 5alas في الكتابة بالعربيزي"],
 ja:["OTPの意味：ワンタイムパスワードと推しカップル","WTVの意味とチャットでの使い方","IMYの意味：I miss you","FOMOの意味と使用例","チャットのwの意味とは？","ネット用語「草」の意味と使い方"],
 zh:["OTP是什么意思？一次性密码或喜欢的CP","WTV是什么意思？聊天中的用法","IMY是什么意思？I miss you","FOMO是什么意思？含义与例句","666是什么意思？聊天中的用法","2333是什么意思？网络笑声"],
 ru:["Что значит OTP: одноразовый пароль или любимая пара","Что значит WTV в переписке","Что значит IMY: I miss you","Что значит FOMO: значение и примеры","Что значит мб в переписке","Что значит ок в сообщении"],
 ko:["OTP 뜻: 일회용 비밀번호 또는 최애 커플","WTV 뜻과 채팅에서의 사용법","IMY 뜻: I miss you","FOMO 뜻과 예문","ㅎㅎ 뜻과 채팅에서의 사용법","ㅇㅇ 뜻과 채팅에서의 사용법"],
 fi:["OTP:n merkitys: kertakäyttösalasana tai suosikkipari","WTV:n merkitys viesteissä","IMY:n merkitys: I miss you","FOMO:n merkitys ja esimerkit","Joo: merkitys puhekielessä","Mä: merkitys puhekielessä"],
 fil:["OTP meaning: code o paboritong tambalan","WTV meaning sa chat","IMY meaning: I miss you","FOMO meaning at mga halimbawa","Charot meaning: biro sa Filipino","Jowa meaning: kasintahan sa Filipino"]
};
import {regionalNativeRows} from "./regional-native-expansion.mjs";
export const regionalTitles=Object.fromEntries(Object.entries(rows).map(([l,titles])=>[l,Object.fromEntries(["OTP","WTV","IMY","FOMO",...regionalNativeRows[l].map(r=>r[0])].map((term,i)=>[term,titles[i]]))]));
export const regionalGlobalRefs={
 FOMO:[["Cambridge Dictionary — FOMO","https://dictionary.cambridge.org/dictionary/english/fomo"]],
 IMY:[["Slang.net — IMY","https://slang.net/meaning/imy"]]
};
