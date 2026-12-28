// Original examples and context; cited references verify meaning.
export const priorityEntries=[
["SNM","snm-meaning-in-text","text","Say no more","SNM is an informal acknowledgment used when the other person has explained enough for you to understand what they mean. It appears in British chat as well as some other English-speaking communities.","Can you bring an extra notebook? I left mine at home. — SNM, I've got you.","The friend understands and offers to bring one.","It may sound abrupt after a serious disclosure, and it doesn't prove a task has been completed. Spell out any important confirmation."],
["JW","jw-meaning-in-text","text","Just wondering","JW can introduce a casual question or explain that a previous question came from curiosity. It can soften a request without asking for an immediate answer.","JW, is the library open this evening?","The writer is asking because they are curious or planning something.","The same initials can refer to names or organisations. Use the question and preceding message to distinguish them."],
["FR","fr-meaning-in-text","text","For real","FR can emphasize a sincere or serious statement; as a question, fr? can express surprise or ask whether something is true.","You finished the puzzle in ten minutes? FR?","The friend is surprised and asks for confirmation.","In language menus and web addresses FR can refer to French or France. A casual chat meaning is not appropriate in every setting."],
["CYA","cya-meaning-in-text","text","See you (informal farewell)","CYA is a sound-based spelling of see ya, an informal way to end a conversation with the expectation of seeing or speaking to someone again.","Gotta catch the bus. CYA tomorrow!","The sender ends the chat and expects to meet the next day.","There is a different, sometimes vulgar, workplace initialism CYA. In a friendly goodbye, the farewell interpretation is usually more appropriate."],
["MHM","mhm-meaning-in-text","text","Mm-hmm; acknowledgment or agreement","MHM writes out the sound mm-hmm. It may show agreement, recognition, or simply that someone is listening rather than making a firm promise.","Are we sitting near the window? — Mhm, that's the plan.","The reply acknowledges the proposed seating.","A short mhm without other words does not guarantee enthusiasm or precise agreement. Confirm any important detail directly."],
["XD","xd-meaning-in-text","social","Text face expressing laughter","XD is an ASCII emoticon. The X represents tightly closed eyes and the D an open smiling mouth when viewed sideways. It often responds to something funny or playful.","I put my coffee in the fridge instead of the milk XD.","The writer treats their own mistake as amusing.","It is not normally an acronym for a sentence. Laughter symbols can sound dismissive if a friend is describing a serious difficulty."],
["BO5","bo5-meaning-in-gaming","gaming","Best of five","BO5 describes a contest with up to five games, where the first side to win three games wins the series. It is a format label rather than a prediction of how long a match will last.","The final is BO5; our team won the first two games.","One more win secures the series for that team, even if fewer than five games are played.","Check the competition rules: a game may contain several rounds, and tournament formats may differ."],
["LMAO","lmao-meaning-in-text","text","Laughing my ass off (informal, mildly vulgar)","LMAO is an emphatic written reaction to something amusing. It may be exaggerated and does not imply that the writer is literally laughing.","I tried to unlock my front door with the car key, LMAO.","The writer is laughing at their own small mistake.","Because its full form includes a rude word, avoid it in formal messages or unfamiliar groups. LOL or a plain 'that's funny' may be more appropriate."],
];
export const priorityRefs={
 SNM:[["St Augustine's school — chat slang reference","https://www.staugustines.herts.sch.uk/attachments/download.asp?file=112&type=pdf"]],
 JW:[["Slang.net — JW","https://slang.net/meaning/jw"]],
 FR:[["Slang.net — FR","https://slang.net/meaning/fr"]],
 CYA:[["Collins Dictionary — CYA","https://www.collinsdictionary.com/dictionary/english/cya"]],
 MHM:[["Dictionary.com — mhm","https://www.dictionary.com/culture/slang/mhm"]],
 XD:[["Slang.net — XD","https://slang.net/meaning/xd"]],
 BO5:[["Slang.net — BO5","https://slang.net/meaning/bo5"]],
 LMAO:[["Cambridge Dictionary — LMAO","https://dictionary.cambridge.org/dictionary/english/lmao"]]
};
export const priorityReviewTerms=new Set(["LMAO"]);
// Meaning, interpretation, and note are language-specific; English examples are intentional learning material.
const translations={
fr:[
["FR","FR signifie for real, pour insister sur la sincérité ou demander si une information est vraie.","La personne est surprise et demande confirmation.","Dans un menu de langues, FR peut désigner le français."],
["SNM","SNM signifie say no more : la personne a compris et n'a pas besoin de plus d'explications.","L'ami comprend la demande et propose d'apporter un cahier.","Pour une tâche importante, précisez ce que vous allez faire."],
["CYA","CYA est une façon familière d'écrire see ya, « à plus » ou « à bientôt », en fin de conversation.","La personne quitte la discussion et prévoit de revoir son ami demain.","Évitez cette formule dans un courriel officiel. Le contexte de travail peut donner un autre sens aux lettres."]
],
de:[
["FR","FR steht für for real: Man betont, dass etwas ernst gemeint ist, oder fragt überrascht nach.","Die Person ist überrascht und möchte eine Bestätigung.","In Sprachmenüs kann FR für Französisch stehen."],
["SNM","SNM bedeutet say no more, etwa „verstanden, du musst nichts weiter erklären“.","Der Freund versteht die Bitte und bietet ein Notizbuch an.","Bei wichtigen Aufgaben sollte man die konkrete Zusage ausschreiben."],
["CYA","CYA ist die umgangssprachliche Schreibweise von see ya: „bis dann“ oder „bis bald“.","Der Absender verabschiedet sich bis zum nächsten Tag.","In formellen Mails lieber eine vollständige Grußformel verwenden."]
],
es:[
["FR","FR significa for real: se usa para confirmar que algo va en serio o preguntar si es verdad.","La persona se sorprende y pide confirmación.","En un menú de idiomas, FR puede representar el francés."],
["SNM","SNM significa say no more, parecido a «entendido, no hace falta explicar más».","El amigo entiende la petición y ofrece llevar un cuaderno.","Si la tarea importa, confirma explícitamente qué harás."],
["CYA","CYA es una forma informal de escribir see ya: «hasta luego» o «nos vemos».","La persona se despide hasta mañana.","En mensajes formales, usa una despedida completa. El contexto laboral puede tener otro significado."]
],
pt:[
["FR","FR significa for real, expressão que reforça a sinceridade ou pergunta se algo é verdade.","A pessoa está surpresa e pede confirmação.","Em menus de idiomas, FR pode indicar francês."],
["SNM","SNM significa say no more: a pessoa entendeu e não precisa de mais explicações.","O amigo entende o pedido e oferece um caderno.","Em tarefas importantes, confirme claramente o que fará."],
["CYA","CYA é uma forma informal de escrever see ya, equivalente a «até logo» ou «até mais».","A pessoa se despede até o dia seguinte.","Em mensagens formais, prefira uma despedida completa."]
],
nl:[
["FR","FR betekent for real: je benadrukt dat iets echt gemeend is of vraagt of iets waar is.","De persoon is verbaasd en vraagt om bevestiging.","In een taalmenu kan FR Frans betekenen."],
["SNM","SNM betekent say no more, oftewel: begrepen, verdere uitleg is niet nodig.","De vriend begrijpt het verzoek en biedt een notitieboek aan.","Bevestig bij belangrijke taken precies wat je gaat doen."],
["CYA","CYA is een informele schrijfwijze van see ya: „tot later” of „tot ziens”.","De afzender neemt afscheid tot morgen.","Gebruik bij formele communicatie een volledige afsluiting."]
],
it:[
["FR","FR significa for real: sottolinea che si fa sul serio oppure chiede se qualcosa è vero.","La persona è sorpresa e chiede conferma.","Nei menu delle lingue, FR può indicare il francese."],
["SNM","SNM significa say no more, cioè «ho capito, non serve spiegare altro».","L'amico comprende la richiesta e offre un quaderno.","Per impegni importanti, conferma esplicitamente cosa farai."],
["CYA","CYA è un modo informale di scrivere see ya, cioè «ci vediamo» o «a presto».","La persona saluta l'amico fino al giorno successivo.","Nei messaggi formali è preferibile un saluto completo."]
],
hi:[
["FR","FR का अर्थ for real है। यह किसी बात के सच होने पर जोर देता है या हैरानी में पुष्टि माँगता है।","व्यक्ति हैरान है और पूछ रहा है कि क्या बात सच है।","भाषा के विकल्पों में FR फ्रेंच का संकेत भी हो सकता है।"],
["SNM","SNM का मतलब say no more है, यानी बात समझ आ गई और अधिक समझाने की जरूरत नहीं।","दोस्त अनुरोध समझकर नोटबुक लाने की बात कहता है।","ज़रूरी काम के लिए साफ़ शब्दों में पुष्टि करें।"],
["CYA","CYA, see ya लिखने का अनौपचारिक तरीका है, यानी फिर मिलेंगे।","व्यक्ति अगले दिन मिलने की बात कहकर विदा ले रहा है।","औपचारिक संदेशों में पूरा अभिवादन या विदाई लिखें।"]
],
id:[
["FR","FR berarti for real, dipakai untuk menegaskan kesungguhan atau menanyakan apakah suatu hal benar.","Orang tersebut terkejut dan ingin memastikan jawabannya.","Dalam menu bahasa, FR dapat merujuk pada bahasa Prancis."],
["SNM","SNM berarti say no more, kurang lebih «sudah paham, tidak perlu dijelaskan lagi».","Teman memahami permintaan dan menawarkan buku catatan.","Untuk tugas penting, konfirmasikan secara jelas apa yang akan dilakukan."],
["CYA","CYA merupakan penulisan informal see ya, yaitu «sampai jumpa».","Pengirim mengakhiri percakapan dan berharap bertemu besok.","Dalam pesan resmi, gunakan salam penutup lengkap."]
],
tr:[
["FR","FR, for real ifadesinin kısaltmasıdır; ciddiyeti vurgular veya bir şeyin gerçekten doğru olup olmadığını sorar.","Kişi şaşırmış ve doğrulama istiyor.","Dil menülerinde FR Fransızcayı gösterebilir."],
["SNM","SNM, say no more demektir; «anladım, daha fazla açıklamana gerek yok» anlamında kullanılabilir.","Arkadaş isteği anlıyor ve bir defter getirmeyi öneriyor.","Önemli bir görevde ne yapacağınızı açıkça belirtin."],
["CYA","CYA, see ya ifadesinin samimi yazımıdır; «görüşürüz» anlamına gelir.","Gönderen ertesi gün görüşmek üzere vedalaşıyor.","Resmî yazışmada açık ve uygun bir veda ifadesi kullanın."]
],
ar:[
["FR","تعني FR عبارة for real، وتُستخدم لتأكيد الجدية أو للسؤال بدهشة عما إذا كان الكلام صحيحًا.","الشخص متفاجئ ويريد التأكد من صحة الخبر.","في قوائم اللغات قد ترمز FR إلى الفرنسية."],
["SNM","تعني SNM عبارة say no more، أي «فهمت، لا داعي لمزيد من الشرح».","فهم الصديق الطلب وعرض إحضار دفتر.","في المهام المهمة اكتب تأكيدًا واضحًا لما ستفعله."],
["CYA","تُكتب CYA بدل see ya بطريقة غير رسمية، وتعني «أراك لاحقًا» أو «إلى اللقاء».","ينهي المرسل المحادثة على أمل اللقاء في اليوم التالي.","في الرسائل الرسمية اختر صيغة وداع كاملة."]
],
ja:[
["FR","FR は for real の略で、本気だと強調したり「本当？」と驚いて確認したりするときに使います。","相手は驚き、事実かどうか確認しています。","言語の設定では FR がフランス語を示すことがあります。"],
["SNM","SNM は say no more の略で「わかった、これ以上説明しなくて大丈夫」という意味になることがあります。","友人は頼みを理解してノートを持っていくと申し出ています。","大事な約束は具体的な内容を省略せずに伝えましょう。"],
["CYA","CYA は see ya のくだけた書き方で、「またね」「じゃあね」という別れの挨拶です。","送り手は会話を終えて、翌日に会うつもりです。","正式な連絡では丁寧な結びの言葉を使いましょう。"]
],
zh:[
["FR","FR 是 for real 的缩写，用于强调自己是认真的，也可表示惊讶并询问是否属实。","对方感到惊讶，要求确认。","在语言设置中，FR 可能代表法语。"],
["SNM","SNM 是 say no more 的缩写，意思可以是“明白了，不用再解释”。","朋友理解了请求，并提出带一本笔记本。","重要的任务应明确确认自己会做什么。"],
["CYA","CYA 是 see ya 的非正式写法，表示“回头见”或“再见”。","发消息的人结束聊天，期待明天见面。","正式邮件中请使用完整、合适的告别语。"]
],
ru:[
["FR","FR означает for real: подчёркивает, что сказанное серьёзно, или выражает удивлённый вопрос «правда?».","Собеседник удивлён и просит подтвердить сказанное.","В меню языка FR может обозначать французский."],
["SNM","SNM означает say no more — «понял, больше объяснять не нужно».","Друг понимает просьбу и предлагает принести блокнот.","В важных делах лучше прямо подтвердить, что вы сделаете."],
["CYA","CYA — неформальное написание see ya, то есть «увидимся», «до встречи».","Отправитель прощается до следующего дня.","В официальном письме лучше использовать полную формулу прощания."]
],
ko:[
["FR","FR은 for real의 줄임말로 진심임을 강조하거나 '정말이야?'라고 확인할 때 쓰입니다.","상대방이 놀라서 사실인지 확인합니다.","언어 설정에서 FR은 프랑스어를 뜻할 수도 있습니다."],
["SNM","SNM은 say no more의 줄임말로 '이해했어, 더 설명하지 않아도 돼'라는 뜻으로 쓰일 수 있습니다.","친구가 부탁을 이해하고 공책을 가져다주겠다고 합니다.","중요한 과제는 무엇을 할지 구체적으로 확인하세요."],
["CYA","CYA는 see ya의 비격식 표기로 '또 보자'라는 작별 인사입니다.","보낸 사람이 대화를 마치고 내일 만나기를 기대합니다.","공식적인 이메일에서는 완전한 인사말을 쓰세요."]
],
fi:[
["FR","FR tarkoittaa for real: sillä korostetaan, että jokin on totta, tai kysytään yllättyneenä ”oikeastiko?”.","Henkilö yllättyy ja pyytää vahvistusta.","Kielivalikossa FR voi tarkoittaa ranskaa."],
["SNM","SNM tarkoittaa say no more eli ”ymmärsin, enempää selitystä ei tarvita”.","Ystävä ymmärtää pyynnön ja lupaa tuoda muistikirjan.","Vahvista tärkeissä tehtävissä tarkasti, mitä aiot tehdä."],
["CYA","CYA on ilmauksen see ya epämuodollinen kirjoitusasu, ”nähdään” tai ”moikka”.","Lähettäjä päättää keskustelun ja odottaa tapaamista huomenna.","Virallisessa viestissä käytä kokonaista lopputervehdystä."]
],
fil:[
["FR","Ang FR ay for real, pangdiin sa katotohanan o tanong kung seryoso ba ang sinabi.","Nagulat ang kausap at gustong makasiguro.","Sa language menu, maaaring tumukoy ang FR sa French."],
["SNM","Ang SNM ay say no more, ibig sabihin ay naiintindihan na at hindi kailangan ng dagdag na paliwanag.","Naintindihan ng kaibigan ang pakiusap at nag-alok ng notebook.","Kapag mahalaga ang gawain, kumpirmahin nang malinaw ang gagawin."],
["CYA","Ang CYA ay kaswal na baybay ng see ya, katumbas ng «kita tayo» o «hanggang sa muli».","Nagpaalam ang sender at umaasang magkikita sila bukas.","Sa pormal na message, gumamit ng buong pamamaalam."]
]};
export const priorityTranslations=Object.fromEntries(Object.entries(translations).map(([l,rows])=>[l,Object.fromEntries(rows.map(([term,meaning,interpretation,note])=>[term,{meaning,interpretation,note}]))]));
