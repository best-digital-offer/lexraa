// Independently written definitions and examples. Historic URLs are kept only
// when their search intent is supported; no competitor prose is imported.
export const aiEntries=[
["ION","ion-meaning-in-text","text","I don't (informal spelling); in other news","In informal English messages, ion can represent I don't, especially in writing influenced by Black English. It is a sound-based spelling, not an ordinary initialism in that sense. ION can also introduce a change of topic as in other news.","Ion remember where I left my notebook.","The sender says they don't remember the location of the notebook.","In chemistry, an ion is a charged atom or molecule. The words after ion tell you whether a conversational or scientific meaning fits."],
["YW","yw-meaning-in-text","text","You're welcome","YW is a brief reply to a thank-you. It acknowledges the other person's gratitude without beginning a new conversation.","Thanks for sending the recipe. — YW, hope it turns out well!","The sender accepts the thanks and adds a friendly wish.","A short YW is fine among friends. For a formal message, write you're welcome or glad I could help."],
["MBN","mbn-meaning-in-text","text","Must be nice","MBN is a reaction to someone else's good fortune or enjoyable experience. It can express genuine pleasure, playful envy, or mild frustration depending on the exchange.","You have tomorrow off? MBN, enjoy your day!","The reply sounds friendly because it includes a good wish.","Don't assume that MBN means resentment. A short reply can be ambiguous; consider the relationship and any extra words."],
["SB","sb-meaning-in-text","social","Snap back; somebody","On Snapchat, SB can invite someone to send a snap in return. In ordinary messages, sb may instead shorten somebody, especially if it appears where a person's name would fit.","Sent you a picture of the sunset. SB if you see a good one too.","The writer asks for an optional picture in return.","This isn't an official requirement to respond. If sb appears in a sentence like 'sb left an umbrella here,' read it as somebody rather than snap back."],
["GTS","gts-meaning-in-text-2","text","Go to sleep; Google that (context-dependent)","GTS can suggest that someone go to sleep in late-night chats. It can also refer to looking something up online, sometimes using an impolite expansion. The context determines what the writer intends.","It's nearly midnight and you have an early train. GTS!","The friend is encouraging the other person to get some rest.","There are other expansions in games and technical contexts. If an instruction is unclear, ask the sender rather than treating GTS as a universal abbreviation."],
["PU","pu-mean-on-snapchat","social","Pop up (start a chat)","PU on a Snapchat story can invite followers to start a private conversation. It is an informal invitation to pop up in someone's messages, not a feature that automatically opens a chat.","Bored during the train ride — PU if you want to chat.","The writer invites a voluntary message.","PU is not unique to Snapchat and can have unrelated meanings. You don't owe anyone a response, and private messages can be shared."],
["CFS","what-does-cfs-mean-in-texting","social","Close Friends Story","In Instagram-related conversation, CFS can mean a Close Friends Story, a post intended for an audience chosen by the account holder. The expression describes who can initially view a story rather than how long it lasts.","I'll share the rehearsal photo on my CFS.","The writer plans to share the photo with a selected group of viewers.","CFS is informal shorthand, not necessarily an official interface label. A restricted audience does not guarantee confidentiality."],
["JSP","jsp-mean-on-instagram","text","Je sais pas (French: I don't know)","In French-language messages, jsp abbreviates the informal expression je sais pas. In a formal French sentence, je ne sais pas includes ne. A French caption or conversation is a strong clue to this meaning.","On part à huit heures ? — jsp, je vais demander.","The reply means the speaker doesn't know and will ask.","In a software discussion, JSP can mean JavaServer Pages. The abbreviation alone does not establish the language or subject."],
["FFS","ffs-mean-texting-slang","text","For f***'s sake (vulgar expression of frustration)","FFS is an emphatic, vulgar reaction to irritation or disbelief. It may target a situation instead of a specific person, but it can still sound hostile when sent during an argument.","The printer jammed again, FFS.","The writer is annoyed by the repeated problem.","This abbreviation is not suitable for many classrooms or professional conversations. Use 'That's frustrating' or explain the problem directly instead."],
["HYB","hyb-meaning-in-text","text","How have you been? (informal: how you been?)","HYB can ask how someone has been doing since you last talked. It invites an update over time, rather than simply asking what the person is doing right now.","Hey, haven't seen you since our course ended. HYB?","The sender wants to catch up on recent life.","Compare HBY, which usually returns a question as how about you, and WYD, which asks what someone is doing. For unfamiliar contacts, use the complete question."],
["HRU","hru-meaning-in-text","text","How are you?","HRU is a short greeting or check-in. The letter R represents are and U represents you, so the letters reproduce the sounds of the ordinary question.","Hey, HRU after your long journey?","The friend is checking how the traveler is doing.","A thoughtful response can include how you feel and a question back. It is not necessarily a request for personal details."],
];
const webopedia=["Webopedia — texting abbreviations","https://www.webopedia.com/reference/text-abbreviations/"];
const snapchat=["Dexerto — Snapchat terminology","https://www.dexerto.com/entertainment/snapchat-slang-terms-explained-1948196/"];
export const aiReferences={
 ION:[["Dictionary.com — ion in slang","https://www.dictionary.com/culture/slang/ion"]],
 YW:[webopedia],MBN:[["Slang.net — MBN","https://slang.net/meaning/mbn"]],SB:[snapchat],
 GTS:[snapchat],PU:[snapchat],CFS:[["Remote Tools — CFS on Instagram","https://www.remote.tools/instagram/what-does-cfs-mean-on-instagram"]],
 JSP:[["Apogée Français — jsp","https://apogeefrancais.fr/en/outils/sigles/jsp"]],
 FFS:[["Cambridge Dictionary — FFS","https://dictionary.cambridge.org/us/dictionary/english/ffs"]],HYB:[["Visitespanly — HYB in conversation","https://visitespanly.com/hyb-meaning-in-text/"]],
 HRU:[["Cambridge — texting abbreviations reference","https://www.cambridge.org/core/services/aop-file-manager/file/5bd884d86431f1de07115e65/130-Texting-abbreviations.pdf"]]
};
export const aiReviewTerms=new Set(["FFS"]);
export const aiExtraEnglish={
 ION:{sections:[["How to tell the two meanings apart","When a verb follows ion, as in “ion think so,” substitute I don't and see whether the sentence works. If a post starts with ION and then changes topics, in other news may fit. A science question about an ion is different."],["A note on language variety","Informal spelling can reflect speech patterns and identity. It is not appropriate to infer intelligence or background from a person's writing style. In an exam or a formal report, use standard written English."]]},
 YW:{sections:[["Other replies to thanks","No problem is casual and often fits small favors. My pleasure is warmer or more formal. If a task still needs doing, say what you will do next rather than relying on YW alone."]]},
 SB:{sections:[["Snap back or somebody?","Look at what follows the letters. A request after a photo may be asking for a picture in return. A phrase like “sb borrowed my pen” instead refers to an unnamed person. Neither meaning can establish a person's private intentions."]]},
 HYB:{sections:[["HYB, HRU and HBY are different questions","HYB asks how things have been lately; HRU asks how someone is doing now; HBY usually redirects an earlier question to the other person. Try “Pretty good, I've been busy with classes. HBY?” after a friend asks HYB."]]}
};
// Native explanations, interpretation and usage notes for the three most useful
// new international entries. The cited English phrase is retained as a learning example.
const local={
fr:[
["ION","Dans les messages anglais, ion représente parfois I don't (« je ne… pas »), une graphie informelle liée notamment à l’anglais afro-américain. ION peut aussi introduire un autre sujet.","La personne ne se souvient pas de l’endroit où elle a laissé son cahier.","En chimie, un ion est tout autre chose. Dans un texte formel, écrivez I don't."],
["YW","YW signifie you're welcome : c'est une réponse courte à un remerciement, comme « de rien ».","La personne accepte le remerciement et souhaite une bonne réussite de la recette.","Avec un client ou un professeur, écrivez you're welcome en entier."],
["HYB","HYB peut signifier how have you been? : « Comment vas-tu depuis la dernière fois ? »","La personne souhaite reprendre contact après la fin du cours.","Ne confondez pas HYB avec HBY, qui signifie souvent how about you?."]
],
de:[
["ION","In englischen Chats steht ion gelegentlich für I don't, also „ich ... nicht“. Die informelle Schreibweise spiegelt unter anderem afroamerikanische Umgangssprache wider. ION kann auch einen Themenwechsel einleiten.","Die Person erinnert sich nicht, wo ihr Notizbuch liegt.","Ein Ion in der Chemie hat eine andere Bedeutung. In formellen Texten I don't ausschreiben."],
["YW","YW bedeutet you're welcome, eine kurze Antwort auf thanks, also „gern geschehen“.","Die Person nimmt den Dank an und wünscht gutes Gelingen beim Kochen.","In beruflichen Nachrichten lieber you're welcome oder glad I could help ausschreiben."],
["HYB","HYB kann how have you been? bedeuten, etwa „Wie ist es dir in letzter Zeit ergangen?“","Die Person möchte nach dem Ende des Kurses wieder Kontakt aufnehmen.","HBY dagegen heißt oft how about you? und gibt eine Frage zurück."]
],
es:[
["ION","En chats en inglés, ion puede representar I don't, una grafía informal vinculada, entre otras variedades, al inglés afroamericano. ION también puede introducir otro tema.","La persona no recuerda dónde dejó su cuaderno.","En química, ion tiene otro significado. En trabajos formales escribe I don't."],
["YW","YW significa you're welcome, una respuesta breve a un agradecimiento, equivalente a «de nada».","La persona acepta las gracias y desea que salga bien la receta.","En un mensaje profesional, escribe you're welcome completo."],
["HYB","HYB puede significar how have you been?, es decir, «¿Cómo te ha ido últimamente?».","La persona quiere ponerse al día después de terminar el curso.","HBY suele ser how about you?, una pregunta devuelta al interlocutor."]
],
pt:[
["ION","Em mensagens em inglês, ion pode representar I don't, uma grafia informal associada, entre outras variedades, ao inglês afro-americano. ION também pode mudar o assunto.","A pessoa não se lembra de onde deixou o caderno.","Na química, íon tem outro sentido. Em textos formais, use I don't."],
["YW","YW significa you're welcome, uma resposta breve a um agradecimento, como «de nada».","A pessoa aceita o agradecimento e deseja que a receita dê certo.","Em mensagens profissionais, escreva you're welcome por extenso."],
["HYB","HYB pode significar how have you been?, ou «Como você tem passado?».","A pessoa quer retomar o contato depois do fim do curso.","Não confunda com HBY, que geralmente significa how about you?."]
],
nl:[
["ION","In Engelse chats kan ion een informele spelling van I don't zijn, onder meer verbonden met Afro-Amerikaans Engels. ION kan ook een nieuw onderwerp introduceren.","De afzender weet niet meer waar het notitieboek ligt.","Een ion in de scheikunde is iets anders. Schrijf in formele teksten I don't."],
["YW","YW betekent you're welcome, een kort antwoord op een bedankje: „graag gedaan”.","De persoon neemt de dank aan en wenst succes met het recept.","Schrijf you're welcome voluit als je zakelijk communiceert."],
["HYB","HYB kan how have you been? betekenen: „Hoe is het de laatste tijd met je gegaan?”","De afzender wil na afloop van de cursus weer bijpraten.","HBY betekent vaak how about you?, waarmee je een vraag terugstelt."]
],
it:[
["ION","Nelle chat in inglese ion può rappresentare I don't, grafia informale legata anche all'inglese afroamericano. ION può inoltre introdurre un altro argomento.","La persona non ricorda dove ha lasciato il quaderno.","Nella chimica ion ha tutt'altro significato. Nei testi formali scrivi I don't."],
["YW","YW significa you're welcome, una breve risposta a un ringraziamento: «di niente».","La persona accoglie il ringraziamento e augura una buona riuscita della ricetta.","In un messaggio professionale scrivi you're welcome per esteso."],
["HYB","HYB può significare how have you been?, ovvero «Come sei stato ultimamente?».","La persona vuole risentire un conoscente dopo la fine del corso.","HBY invece significa spesso how about you?, per restituire una domanda."]
],
hi:[
["ION","अंग्रेज़ी चैट में ion कभी I don't का अनौपचारिक रूप होता है, जो अफ्रीकी-अमेरिकी अंग्रेज़ी से भी जुड़ा है। ION से नया विषय भी शुरू हो सकता है।","मैसेज भेजने वाले को याद नहीं कि नोटबुक कहाँ रखी थी।","रसायन विज्ञान में ion का अर्थ अलग है। औपचारिक लेखन में I don't लिखें।"],
["YW","YW का अर्थ you're welcome है। धन्यवाद के जवाब में इसे «कोई बात नहीं» या «आपका स्वागत है» के भाव में लिखा जाता है।","व्यक्ति धन्यवाद स्वीकार कर रहा है और रेसिपी अच्छी बनने की कामना करता है।","औपचारिक संदेश में पूरा you're welcome लिखना बेहतर है।"],
["HYB","HYB का एक अर्थ how have you been? है, यानी पिछले कुछ समय से आप कैसे हैं।","व्यक्ति कोर्स खत्म होने के बाद हालचाल जानना चाहता है।","HBY अक्सर how about you? होता है, जिसमें सवाल वापस पूछा जाता है।"]
],
id:[
["ION","Dalam chat bahasa Inggris, ion kadang merupakan ejaan informal I don't yang juga berkaitan dengan bahasa Inggris Afrika-Amerika. ION bisa pula mengawali topik baru.","Pengirim tidak ingat tempat meletakkan buku catatannya.","Dalam kimia, ion memiliki arti lain. Gunakan I don't dalam tulisan resmi."],
["YW","YW berarti you're welcome, balasan singkat untuk ucapan terima kasih atau «sama-sama».","Teman menerima ucapan terima kasih dan berharap resepnya berhasil.","Dalam pesan profesional, tulis you're welcome secara lengkap."],
["HYB","HYB bisa berarti how have you been?, yaitu menanyakan kabar selama beberapa waktu terakhir.","Pengirim ingin kembali mengobrol setelah kursus berakhir.","HBY biasanya berarti how about you?, untuk mengembalikan pertanyaan."]
],
tr:[
["ION","İngilizce mesajlarda ion bazen I don't ifadesinin, Afro-Amerikan İngilizcesiyle de ilişkili olan, gündelik yazımıdır. ION yeni bir konuya geçiş de yapabilir.","Gönderen defterini nereye bıraktığını hatırlamıyor.","Kimyadaki iyon farklıdır. Resmî metinlerde I don't yazın."],
["YW","YW, you're welcome ifadesinin kısaltmasıdır; teşekkür karşılığında «rica ederim» anlamında kullanılır.","Kişi teşekkürü kabul ediyor ve tarifin güzel olmasını diliyor.","İş yazışmasında you're welcome ifadesini açıkça yazın."],
["HYB","HYB, how have you been? yani «Son zamanlarda nasılsın?» anlamına gelebilir.","Kişi kurs bittikten sonra yeniden haberleşmek istiyor.","HBY genellikle how about you? demektir ve soruyu karşı tarafa yöneltir."]
],
ar:[
["ION","في المحادثات الإنجليزية قد تكون ion كتابة غير رسمية لعبارة I don't، وترتبط أيضًا بالإنجليزية الإفريقية الأمريكية. وقد تُستخدم ION للانتقال إلى موضوع آخر.","المرسل لا يتذكر أين ترك دفتره.","في الكيمياء تعني كلمة ion شيئًا مختلفًا. في الكتابة الرسمية استخدم I don't."],
["YW","تعني YW عبارة you're welcome، أي «العفو»، وهي رد مختصر على الشكر.","يتقبل الشخص الشكر ويتمنى نجاح الوصفة.","في الرسائل الرسمية اكتب you're welcome كاملة."],
["HYB","قد تعني HYB عبارة how have you been?، أي «كيف كانت أحوالك مؤخرًا؟».","يريد الشخص الاطمئنان على زميله بعد انتهاء الدورة.","غالبًا تعني HBY عبارة how about you? لإعادة السؤال إلى الطرف الآخر."]
],
ja:[
["ION","英語のチャットでは ion が I don't のくだけた表記になることがあります。アフリカ系アメリカ人の英語とも関係する表記です。ION は話題を変える意味でも使われます。","送り手はノートをどこに置いたか思い出せません。","化学のイオンとは異なります。正式な文章では I don't と書きます。"],
["YW","YW は you're welcome の略で、感謝に対する「どういたしまして」という短い返事です。","相手のお礼を受け取り、料理がうまくいくよう願っています。","仕事の連絡などでは you're welcome と省略せず書く方が明確です。"],
["HYB","HYB は how have you been? の略として「最近どうしていた？」と近況を聞く場合に使われます。","講座が終わってから久しぶりに近況を尋ねています。","HBY は通常 how about you? と質問を返す表現です。"]
],
zh:[
["ION","英语聊天中的 ion 有时是 I don't 的非正式拼写，与非裔美国英语等口语形式有关。ION 也可用于转换话题。","发消息的人想不起把笔记本放在哪里了。","化学中的离子是另一种含义。正式写作请使用 I don't。"],
["YW","YW 是 you're welcome 的缩写，表示“不客气”，用于回应感谢。","对方接受感谢，并祝愿食谱制作成功。","在工作邮件中，尽量写出完整的 you're welcome。"],
["HYB","HYB 可以表示 how have you been?，即询问对方最近一段时间过得怎么样。","发消息的人想在课程结束后重新联系，聊聊近况。","HBY 通常表示 how about you?，用于把问题反问给对方。"]
],
ru:[
["ION","В английской переписке ion иногда передаёт I don't — разговорное написание, связанное в том числе с афроамериканским английским. ION может также обозначать переход к другой теме.","Отправитель не помнит, где оставил блокнот.","Ион в химии имеет другой смысл. В официальном тексте пишите I don't."],
["YW","YW — сокращение you're welcome, короткий ответ на благодарность: «пожалуйста» или «не за что».","Собеседник принимает благодарность и желает удачи с рецептом.","В деловой переписке лучше написать you're welcome полностью."],
["HYB","HYB может означать how have you been? — «Как у тебя дела в последнее время?».","Отправитель хочет узнать новости после окончания курса.","HBY обычно означает how about you? и возвращает вопрос собеседнику."]
],
ko:[
["ION","영어 채팅에서 ion은 때때로 I don't의 비격식 표기입니다. 아프리카계 미국 영어와도 관련된 표현입니다. ION은 화제를 바꿀 때도 쓰입니다.","보낸 사람이 공책을 어디에 두었는지 기억하지 못합니다.","화학에서 쓰는 이온과는 뜻이 다릅니다. 공식 글에서는 I don't라고 쓰세요."],
["YW","YW는 you're welcome의 줄임말로, 감사 인사에 대한 '천만에요' 또는 '별말씀을요'라는 짧은 답입니다.","감사를 받아들이고 요리가 잘되기를 바라는 말입니다.","업무 메시지에서는 you're welcome을 풀어서 쓰는 것이 좋습니다."],
["HYB","HYB는 how have you been?의 줄임말로 '그동안 어떻게 지냈어?'라는 뜻일 수 있습니다.","수업이 끝난 후 오랜만에 연락하여 근황을 묻습니다.","HBY는 보통 how about you?로 질문을 상대에게 돌려주는 표현입니다."]
],
fi:[
["ION","Englanninkielisessä chatissa ion voi olla I don't -ilmauksen epämuodollinen kirjoitusasu, joka liittyy myös afroamerikkalaiseen englantiin. ION voi lisäksi vaihtaa puheenaihetta.","Lähettäjä ei muista, mihin jätti muistikirjansa.","Kemian ioni on eri asia. Muodollisessa tekstissä kirjoitetaan I don't."],
["YW","YW tarkoittaa you're welcome: lyhyt vastaus kiitokseen, kuten ”ole hyvä”.","Henkilö ottaa kiitoksen vastaan ja toivoo ruoan onnistuvan.","Työviestissä kannattaa kirjoittaa you're welcome kokonaan."],
["HYB","HYB voi tarkoittaa how have you been? eli ”Mitä sinulle on viime aikoina kuulunut?”","Lähettäjä haluaa vaihtaa kuulumisia kurssin päättymisen jälkeen.","HBY tarkoittaa usein how about you? eli palauttaa kysymyksen toiselle."]
],
fil:[
["ION","Sa English chat, maaaring impormal na baybay ng I don't ang ion, na may kaugnayan din sa African American English. Maaari ring gamitin ang ION sa pagpapalit ng paksa.","Hindi maalala ng sender kung saan niya naiwan ang notebook.","Iba ang ion sa chemistry. Sa pormal na sulat, gamitin ang I don't."],
["YW","Ang YW ay you're welcome, maikling sagot sa thank you gaya ng «walang anuman».","Tinatanggap ng kausap ang pasasalamat at umaasang magiging maayos ang recipe.","Sa trabaho, mas malinaw na baybayin nang buo ang you're welcome."],
["HYB","Ang HYB ay maaaring how have you been?, tanong kung kumusta ang tao nitong nakaraang panahon.","Gustong makipagkuwentuhan muli ng sender matapos ang course.","Ang HBY naman ay madalas how about you?, panumbalik na tanong."]
]};
export const aiTranslations=Object.fromEntries(Object.entries(local).map(([l,rows])=>[l,Object.fromEntries(rows.map(([t,meaning,interpretation,note])=>[t,{meaning,interpretation,note}]))]));
