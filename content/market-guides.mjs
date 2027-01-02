import {nativeChatExpansion} from "./native-chat-expansion.mjs";
// Original local-market guides. Each describes the language of the edition, not an automatic translation of English slang.
// Sources are supplementary references, and all chat examples below are invented.
const rows={
fr:{slug:"abreviations-sms-francais",title:"Abréviations SMS et WhatsApp en français : MDR, TKT, STP, JSP",desc:"Comprendre les raccourcis des messages français, distinguer les formes anglaises et choisir le bon ton selon la situation.",sections:[
["Rires et réactions","MDR (mort de rire) signale généralement qu'un message fait rire. PTDR (pété de rire) est plus familier et emphatique. Une conversation peut aussi contenir LOL, emprunté à l'anglais. Le nombre de lettres ne permet pas de mesurer exactement l'amusement."],
["Questions et petites demandes","STP signifie s'il te plaît ; SVP correspond à s'il vous plaît. TKT raccourcit t'inquiète, alors que JSP est souvent j'sais pas. Exemple : « Tu peux garder une place, stp ? — Tkt, j'arrive. » Le second message rassure l'autre personne."],
["Quand les raccourcis changent de sens","Un ami écrit « jsp pour samedi » : il n'a pas encore pris de décision. Ne le lis pas comme JS, just saying, qui est une expression anglaise. Un DM désigne quant à lui un message direct : il ne précise pas la relation entre les personnes."],
["Choisir un registre","Dans un message destiné à un professeur ou à un client, écris les mots complets et annonce l'action attendue. Entre amis, les abréviations peuvent être naturelles, surtout si les deux personnes les connaissent. En cas de doute, pose simplement une question."]],sources:[["Connaissance.org — abréviations anglaises en SMS","https://connaissance.org/langues-etrangeres/abreviations-anglaises-sms/"],["Lehrerfortbildung Baden-Württemberg — langage SMS","https://lehrerfortbildung-bw.de/u_sprachlit/franzoesisch/bs/6bg/fb3/civilisation/les-jeunes/sms/sms-loes/"]]},
de:{slug:"chat-abkuerzungen-deutsch",title:"Chat-Abkürzungen auf Deutsch: HDL, LG, kA und englische Kürzel",desc:"Was deutsche WhatsApp- und Chat-Kürzel bedeuten, mit Beispielen für Gespräche unter Freunden und im Alltag.",sections:[
["Grüße und kurze Nachrichten","LG steht für liebe Grüße, VG für viele Grüße. HDL heißt hab dich lieb. Im Chat können diese Kürzel eine Nachricht freundlich abschließen, ohne einen bestimmten Grad an Nähe oder Romantik zu beweisen."],
["Planung und Rückfragen","kA kann keine Ahnung bedeuten; vllt ist vielleicht; z. B. steht für zum Beispiel. « Treffen wir uns vllt am Freitag? — kA, ich schaue nach » beschreibt noch keine feste Zusage. Für Termine sollte die Antwort genauer ausfallen."],
["Englische Kürzel im deutschen Chat","LOL zeigt Belustigung, BRB eine kurze Abwesenheit und DM eine Direktnachricht an. Wenn ein Video mit POV beginnt, wird oft eine Perspektive oder Situation vorgestellt. Nicht jedes englische Kürzel lässt sich Wort für Wort ins Deutsche übertragen."],
["Sicher verstehen und antworten","Unter Freundinnen und Freunden passen kurze Antworten gut. Bei einer Bewerbung, einem Kundengespräch oder einer wichtigen Verabredung sind ausgeschriebene Wörter meist verständlicher. Eine Rückfrage ist hilfreicher als ein geratenes Kürzel."]],sources:[["Berlitz — englische Abkürzungen zum Chatten","https://www.berlitz.com/de-de/blog/wichtige-englische-abkuerzungen-zum-chatten"],["telespiegel — SMS-Abkürzungen und Chat-Kürzel","https://www.telespiegel.de/wissen/kuerzel-sms-messenger/"]]},
es:{slug:"abreviaturas-chat-espanol",title:"Abreviaturas de WhatsApp en español: TQM, NTP, XFA y TB",desc:"Qué significan las abreviaturas de mensajes y redes sociales en español, con ejemplos y diferencias frente al inglés.",sections:[
["Afecto y respuestas cortas","TQM significa te quiero mucho; también puedes ver TKM. NTP suele ser no te preocupes. No confundas TQM con una declaración formal: puede aparecer en mensajes familiares o entre amistades."],
["Pedir algo sin escribir toda la frase","XFA o x fa se leen como por favor; TB o TMB como también; XQ puede representar porque o por qué. « ¿Vienes al parque? — Sí, pero guarda un sitio xfa » es una petición amistosa. Si escribes para solicitar ayuda oficial, evita recortar las palabras."],
["Risas y palabras inglesas","Jaja representa una risa escrita en español; LOL funciona como reacción inglesa en muchos chats. POV presenta un punto de vista en vídeos, y DM es un mensaje directo. No hace falta usar siglas inglesas cuando la audiencia no las conoce."],
["Entender el contexto","En « ntp, hablamos mañana », el mensaje transmite tranquilidad, pero no confirma una hora. Cuando necesites una respuesta precisa, escribe la fecha o pregunta directamente. La forma de abreviar varía entre países, edades y grupos."]],sources:[["SpanishDictionary — texting in Spanish","https://www.spanishdict.com/guide/texting-in-spanish"],["Cambridge Blog — abreviaturas en inglés","https://blog.cambridge.es/abreviaturas-en-ingles-texting-slang/"]]},
pt:{slug:"abreviacoes-whatsapp-portugues",title:"Abreviações do WhatsApp em português: VC, TBM, VDD, OBG e PFV",desc:"O que significam as abreviações em mensagens informais, com exemplos do português e termos comuns das redes sociais.",sections:[
["Respostas rápidas","VC abrevia você, TBM abrevia também e VDD abrevia verdade. No Brasil, kkk costuma representar riso escrito. Num chat, « vdd, eu tbm gostei » mostra concordância e não contém uma informação nova sobre o assunto."],
["Pedidos, agradecimentos e desculpas","PFV significa por favor, OBG abrevia obrigado ou obrigada e MSG abrevia mensagem. « Manda o endereço pfv — obg! » pede uma informação e agradece. Em comunicações de trabalho, escreva o endereço completo e confirme o destinatário."],
["Expressões que vêm do inglês","LOL é uma reação de riso; DM é mensagem direta; POV pode abrir uma situação imaginada num vídeo. Um perfil pode combinar português e inglês sem que cada abreviação tenha um equivalente literal."],
["Português brasileiro e outras variedades","Algumas abreviações são especialmente associadas ao português brasileiro; outras podem ter usos diferentes noutros países lusófonos. Se a pessoa escreve de forma que não reconhece, uma pergunta educada evita mal-entendidos."]],sources:[["Wizard — abreviações e gírias em inglês","https://www.wizard.com.br/idiomas/fyi-abreviacoes-e-girias-em-ingles/"],["Sonia Mella — abreviaturas em português e espanhol","https://www.soniamella.ar/2017/04/abreviaturas-celular-movil-portugues-espanol.html"]]},
nl:{slug:"nederlandse-chat-afkortingen",title:"Nederlandse chat-afkortingen: ff, idd, wss en WhatsApp-taal",desc:"Betekenis en gebruik van korte Nederlandse berichten, informele spelling en Engelse sociale-mediawoorden.",sections:[
["Korte reacties","FF staat informeel voor even; idd betekent inderdaad en wss wordt gebruikt voor waarschijnlijk. « Ik kom wss wat later, wacht ff » is nog geen toezegging over een exacte aankomsttijd."],
["Afspraken en groeten","Btw wordt vaak als Engelse by the way gebruikt, oftewel trouwens. Mvg betekent met vriendelijke groet en is eerder een afsluiting dan een reactie op een vraag. In een nette e-mail kun je die woorden voluit schrijven."],
["Engelse termen in een Nederlands gesprek","LOL en DM komen uit het Engels. Het eerste drukt amusement uit, het tweede verwijst naar een direct bericht. Bij POV-video's wordt een situatie vanuit een bepaald perspectief geschetst."],
["Schrijf voor de lezer","Afkortingen zijn zakelijk noch onbeleefd op zichzelf; de relatie en het onderwerp bepalen wat past. Geef bij afspraken altijd de datum en tijd door, ook als de rest van het bericht kort is."]]},
it:{slug:"abbreviazioni-chat-italiano",title:"Abbreviazioni WhatsApp in italiano: CMQ, XCHÉ, NN e TVB",desc:"Significato delle abbreviazioni italiane dei messaggi, esempi d'uso e confronto con il linguaggio inglese dei social.",sections:[
["Parole accorciate","CMQ sta per comunque, NN per non, XCHÉ (o xk) per perché. « Cmq nn posso venire oggi » cambia argomento e comunica un rifiuto, senza chiarire il motivo."],
["Affetto e saluti","TVB significa ti voglio bene. Il saluto ciao può comparire anche in una forma ridotta, come ciau in alcuni scambi informali. Queste grafie dipendono molto dall'abitudine del singolo gruppo."],
["Sigle inglesi nei social","LOL indica risate o divertimento, DM un messaggio diretto e OOTD un post che mostra l'abbigliamento del giorno. Non sono sigle italiane, ma possono essere inserite in frasi in italiano."],
["Scrivere con chiarezza","Per un amico si può partire da una frase breve. Per un docente o collega, usa parole complete e una richiesta concreta. Una frase come « Posso consegnarlo domani alle 10? » evita ambiguità sulla scadenza."]]},
hi:{slug:"hinglish-chat-short-forms",title:"Hinglish चैट के शॉर्ट फॉर्म और मतलब: Kya, Haan, Btw, DM",desc:"हिंदी और अंग्रेज़ी मिलाकर लिखे चैट संदेशों में शब्द, संक्षिप्त रूप और सोशल मीडिया की भाषा समझें।",sections:[
["रोमन हिंदी समझें","Roman Hindi में kya का मतलब क्या, haan का मतलब हाँ और thik hai का मतलब ठीक है होता है। कई लोग kh या sh जैसी ध्वनियों को अलग तरह से लिखते हैं। यह किसी एक मानक वर्तनी पर आधारित नहीं है।"],
["ग्रुप चैट में जवाब","‘Kal library aaoge? — haan, 4 bje’ में haan सहमति बताता है और bje का अर्थ बजे है। केवल ‘ok’ मिलने पर ज़रूरी नहीं कि सामने वाला समय पर पहुँचने का वादा कर रहा है। समय की पुष्टि कर लेना बेहतर है।"],
["अंग्रेज़ी सोशल मीडिया शब्द","DM का मतलब Direct Message, POV का मतलब Point of View और FYP का संबंध सुझाव वाले फ़ीड से होता है। GOAT अक्सर असाधारण प्रदर्शन की तारीफ़ है। हर संक्षिप्त रूप का मतलब पहले के संदेश या वीडियो से समझें।"],
["औपचारिक संदेश में क्या करें","दोस्तों के साथ लिखी जाने वाली रोमन हिंदी स्वाभाविक लग सकती है। लेकिन शिक्षक, ग्राहक या किसी कार्यालय को संदेश भेजते समय स्पष्ट भाषा, सही तारीख और पूरा नाम लिखें। जिस भाषा में सामने वाला सहज हो, उसी में समझाएँ।"]],sources:[["Aaj Tak — Gen Z चैट शॉर्ट फॉर्म","https://www.aajtak.in/lifestyle/news/story/gen-z-chats-how-to-use-short-forms-like-them-and-their-meaning-srss-dskc-2676448-2026-10-21"]]},
id:{slug:"singkatan-chat-bahasa-gaul",title:"Arti singkatan chat bahasa gaul: GPP, BGT, OTW, WKWK dan POV",desc:"Kenali arti singkatan WhatsApp, bahasa gaul TikTok dan istilah yang sering muncul dalam obrolan Indonesia.",sections:[
["Singkatan bahasa Indonesia","GPP berarti nggak apa-apa atau tidak apa-apa. BGT adalah banget, sedangkan WKWK menandakan tawa dalam tulisan. Contoh: « Maaf telat balas. — Gpp, aku juga baru buka HP. » Balasan itu menenangkan lawan bicara."],
["Saat membuat janji","OTW berasal dari on the way, artinya sedang dalam perjalanan. Kalau seseorang hanya menulis OTW, belum tentu ia akan tiba dalam beberapa menit. Tanyakan perkiraan waktu jika ketepatan waktu penting."],
["Istilah yang muncul di TikTok dan Instagram","POV adalah sudut pandang, FYP merujuk pada halaman rekomendasi, dan DM berarti pesan langsung. OOTD memperlihatkan pakaian hari itu, sedangkan GRWM mengajak penonton mengikuti persiapan. Semua istilah ini memiliki fungsi berbeda."],
["Kapan boleh memakai bahasa gaul?","Percakapan antar teman lebih santai daripada pesan resmi ke guru, atasan atau pelanggan. Tulis kata lengkap jika pesan menyangkut pembayaran, alamat atau jadwal. Jangan menebak maksud seseorang hanya dari satu singkatan."]],sources:[["Preply — Indonesian abbreviations","https://preply.com/en/blog/indonesian-abbreviations/"],["EF Indonesia — arti FYI, FYP dan POV","https://www.ef.co.id/englishfirst/adults/blog/akademik-english-dan-persiapan-tes-inggris/apa-arti-fyi-fyp-dan-pov/"]]},
tr:{slug:"mesaj-kisaltmalari-turkce",title:"Türkçe mesaj kısaltmaları: SLM, MRB, TMM, LTF ve İngilizce chat terimleri",desc:"WhatsApp ve sosyal medyadaki Türkçe kısaltmaların anlamlarını, örneklerini ve kullanım farklarını öğrenin.",sections:[
["Selamlaşma ve onay","Slm selam, mrb merhaba, tmm tamam sözcüklerini kısaltır. « Yarın kütüphanede buluşalım mı? — tmm » kabul gibi görünür; ancak saat hâlâ belli değildir."],
["İstek ve teşekkür","Ltf, lütfen; tşk, teşekkür veya teşekkürler için kullanılabilir. Mesajdaki diğer kelimeler anlamı belirler. Özellikle bir ricada bulunurken tam bir cümle daha sıcak gelebilir."],
["İngilizce kökenli kısaltmalar","DM doğrudan mesaj, POV bakış açısı ve TBH dürüst olmak gerekirse anlamına gelir. Türkçe bir cümlede bu kısaltmaları görünce önce konuşmanın konusuna bakın."],
["Resmî ve samimi yazışma arasındaki fark","Arkadaşınıza yazdığınız kısa bir tmm mesajı iş yazışmasında yeterli olmayabilir. Randevu ya da teslim tarihi varsa tarih ve saati belirtin. Kısaltmanın anlamını bilmiyorsanız sormak en doğru yoldur."]],sources:[["Netzwerk Lernen — Mesajlaşmak","https://www.netzwerk-lernen.de/downloads/vorschau/NWL/2015/9/NWL81292015_vorschau.pdf"]]},
ar:{slug:"arabic-chat-arabizi",title:"اختصارات الشات والعربيزي: معنى 3 و7 و2 وعبارات DM وPOV",desc:"تعرّف على كتابة العربيزي بالأرقام والحروف اللاتينية ومعاني الاختصارات الإنجليزية في الرسائل العربية.",sections:[
["الأرقام في كتابة العربيزي","قد يشير الرقم 3 إلى حرف العين، و7 إلى الحاء، و2 إلى الهمزة. هذه طريقة كتابة غير رسمية بحروف لاتينية وأرقام؛ ليست قاعدة موحدة لكل اللهجات. كلمة 3adi مثلًا يمكن أن تُقرأ عادي."],
["قراءة عبارات قصيرة","يمكن كتابة salamo أو salam للسلام، وshukran للشكر. قد تختلف التهجئة لدى الشخص نفسه. عند قراءة « 7amdulillah » تشير 7 عادة إلى الحاء. لا تجعل اختلاف التهجئة سببًا للحكم على المتحدث."],
["اختصارات أجنبية في المحادثات","يشير DM إلى الرسالة الخاصة، وPOV إلى وجهة النظر، وBRB إلى الغياب القصير والعودة. هذه اختصارات إنجليزية قد تظهر داخل جملة عربية، وليست حروفًا من العربيزي نفسه."],
["متى نستخدم العربية الواضحة؟","في رسالة رسمية أو موعد مهم أو عنوان، يفضل استخدام الكتابة الواضحة وتحديد التفاصيل كاملة. وفي الحديث بين الأصدقاء يمكن استعمال العربيزي إن كان الجميع يفهمه. اسأل بلطف عند الشك في المقصود."]]},
ja:{slug:"japanese-chat-abbreviations",title:"日本語のチャット略語・ネット用語：w、りょ、おつ、乙の意味",desc:"日本語のメッセージやSNSで見かける短い表現を、会話例と英語圏のネット略語との違いから理解するガイド。",sections:[
["笑いの表現","w は「笑い」を表すことがあり、複数並べた www や「草」もネット上の笑いの反応として使われます。文の最後に付くと軽い冗談を示す場合がありますが、相手をからかっている場合もあります。"],
["了解とねぎらい","りょ は了解を短くした表現です。おつ、乙 はお疲れさまの意味で使われることがあります。「明日10時に集合ね」「りょ」のやりとりなら、集合時間を承知したと読めます。"],
["英語のSNS用語","DM はダイレクトメッセージ、POV は視点、GRWM は一緒に準備する動画形式です。日本語の略語とは成り立ちが違いますが、同じ投稿に登場することもあります。"],
["場面に合った書き方","友人への短い返事と、取引先への承諾は違います。仕事では「明日10時に伺います」のように、行動と時間を明確にしましょう。冗談かどうか不明なら前後の会話を確認します。"]]},
zh:{slug:"chinese-chat-internet-slang",title:"中文网络用语和聊天缩写：2333、666、yyds、xswl是什么意思",desc:"了解数字谐用、拼音缩写和英语社交媒体词在中文聊天中的不同作用与语境。",sections:[
["笑声和称赞","2333 常被当作笑声的文字表达，666 可以用来称赞某人的表现很厉害。两者也可能带有调侃意味，不能只看数字就推断说话者的心情。"],
["拼音首字母缩写","yyds 对应永远的神，常用作高度赞美；xswl 对应笑死我了。例如「这次解题速度太快了，yyds」表达的是赞赏，并不是客观排名。"],
["英语词混在中文信息里","DM 指私信，POV 指视角，OOTD 指今日穿搭。在中文短视频中，这类词可能原样出现，也可能用中文解释。理解帖子内容比记忆缩写更重要。"],
["根据对话选择表达","熟人之间的数字和缩写可以节省打字时间。对老师、客户或第一次联系的人则应尽量写完整的句子。重要的约定最好确认日期、地点和时间，而不是只回复一个表情。"]]},
ru:{slug:"sokrashcheniya-v-perepiske",title:"Сокращения в переписке: спс, пж, ок, лол и английские термины",desc:"Что означают короткие русские сообщения и заимствованные английские сокращения в чатах и социальных сетях.",sections:[
["Краткие ответы","спс сокращает спасибо, пж — пожалуйста, ок — хорошо или согласен. « Пришли адрес, пж. — Ок » означает принятие просьбы, но ещё не сообщает, когда адрес отправят."],
["Смех и оценка","лол передаёт английское LOL русскими буквами. Иногда это смех, иногда смягчение реплики или ирония. Читая незнакомый чат, учитывайте содержание предыдущих сообщений."],
["Английские термины в русском тексте","POV — точка зрения, DM — личное сообщение, GOAT — похвала в значении лучший за всю историю. NPC в игре означает неигрового персонажа, но применительно к человеку может звучать унизительно."],
["Когда нужна полная фраза","В деловом письме лучше написать «Спасибо, я отправлю документ завтра к 12:00», чем ответить только спс или ок. Чёткая дата и действие полезнее неясного сокращения."]]},
ko:{slug:"korean-chat-abbreviations",title:"카톡 줄임말 뜻: ㅋㅋ, ㅎㅎ, ㅇㅇ, ㄱㄷ와 영어 SNS 용어",desc:"한국어 채팅 자음 줄임말과 영어 SNS 약어를 실제 대화처럼 구성한 예문으로 구별합니다.",sections:[
["웃음과 반응","ㅋㅋ는 웃음을 글자로 나타낼 때, ㅎㅎ는 가벼운 웃음이나 부드러운 반응에 쓰일 수 있습니다. 웃음 표시만으로 상대가 기분이 좋은지 비꼬고 있는지 확정하기는 어렵습니다."],
["동의와 기다림","ㅇㅇ은 응이나 응응을 줄인 표현, ㄱㄷ은 기다려 또는 기다리다의 줄임말로 읽을 수 있습니다. ‘지금 출발할까?’ ‘ㄱㄷ, 가방 챙기고 있어’라는 대화에서는 잠시 기다려 달라는 뜻입니다."],
["영어 SNS 용어와 차이","DM은 개인 메시지, POV는 관점, OOTD는 오늘의 착장입니다. 한국어 자음만 사용한 줄임말과 달리 원래 영어 단어의 첫 글자에 기반합니다."],
["상대와 상황을 고려하기","친한 친구에게는 짧은 반응이 자연스러울 수 있습니다. 선생님이나 고객에게는 완전한 문장과 존댓말을 쓰는 편이 명확합니다. 약속이나 업무 내용은 구체적인 날짜와 시간으로 확인하세요."]],sources:[["한국어 채팅 용어 참고 — Trilingual","https://trilingual.jp/wp-content/uploads/2019/09/Chat.pdf"]]},
fi:{slug:"suomen-chat-lyhenteet",title:"Suomen chat-lyhenteet ja puhekieli: emt, joo, kiitti ja LOL",desc:"Mitä suomalaisissa pikaviesteissä näkyvät lyhyet ilmaisut ja englanninkieliset nettisanat tarkoittavat?",sections:[
["Lyhyet vastaukset","emt on puhekielinen lyhenne ilmauksesta en mä tiedä. Joo ilmaisee suostumusta tai kuittauksen, ja kiitti on rento kiitos. « Tuutko illalla? — emt vielä » kertoo, että päätös on yhä auki."],
["Puhekieli viestissä","Mä ja sä vastaavat sanoja minä ja sinä. Tuu ja meet ovat puhekielisiä muotoja, joita käytetään rentojen viestien sävyssä. Ne eivät ole sama asia kuin englanninkielinen kirjainlyhenne."],
["Englannista lainatut termit","LOL ilmaisee naurua tai huvittuneisuutta, DM tarkoittaa yksityisviestiä ja POV näkökulmaa. Englanninkielinen termi voi esiintyä osana suomenkielistä lausetta."],
["Valitse tilanteen mukaan","Kaverille kiitti voi riittää. Työ- tai viranomaisviestissä kokonainen kiitos ja selkeä pyyntö vähentävät epäselvyyttä. Jos sovitte tapaamisesta, kirjoittakaa kellonaika ja paikka näkyviin."]]},
fil:{slug:"kahulugan-ng-chat-abbreviations",title:"Kahulugan ng chat abbreviations sa Tagalog at Taglish: PM, DM, OTP, POV at po",desc:"Unawain ang maiikling Taglish na chat, mga salitang Filipino at English social-media abbreviations ayon sa konteksto.",sections:[
["Mga mensaheng Taglish","PM ay private message, samantalang DM ay direct message. Madalas na halo ang Filipino at English sa ordinaryong chat. Halimbawa, « PM mo ako ng oras ng meeting » ay humihiling ng pribadong mensahe at hindi pa nagkukumpirma ng oras."],
["Paggalang at simpleng sagot","Po at opo ay mga anyo ng paggalang sa Filipino at hindi ordinaryong English acronyms. « Sige po, salamat » ay magalang na pagtanggap. Hindi kailangang paikliin ang mga salitang ito para maging natural ang chat."],
["Iba't ibang kahulugan ng initials","OTP sa account verification ay one-time password, ngunit sa fandom maaari itong mangahulugang one true pairing. POV ay point of view; OOTD ang outfit of the day. Huwag ipagpalagay na pareho ang ibig sabihin ng initials sa lahat ng paksa."],
["Kapag mahalaga ang detalye","Kung may hinihinging lokasyon, oras o sensitibong impormasyon, gumamit ng malinaw na buong pangungusap. Huwag magbahagi ng verification OTP sa ibang tao. Mas madaling magtanong kaysa hulaan ang isang maikling reply."]],sources:[["University of the Philippines — Filipino expressions and context","https://www.surp.upd.edu.ph/spring.html"]]}
};
import {researchTranslations} from "./seo-research-expansion.mjs";
export const marketGuides=Object.fromEntries(Object.entries(rows).map(([l,g])=>[l,[{...g,market:true,terms:["POV","DM","GOAT","NPC","FYP","TBH","OOTD","GRWM","TMI","LOL","BRB","OTP","FYI"].filter(term=>[g.title,g.desc,...g.sections.flat()].join(" ").includes(term))}]]));
for(const [locale,entries] of Object.entries(nativeChatExpansion)){
  const guide=marketGuides[locale][0];
  guide.links=[...(guide.links||[]),...entries.map(e=>[e.title,'/'+locale+'/'+e.slug+'/'])];
}
// Market-specific query language. Text, social and gaming titles give the user context instead of generic keyword stuffing.
for(const [locale,terms] of Object.entries(researchTranslations)){
  marketGuides[locale][0].terms=[...new Set([...marketGuides[locale][0].terms,...Object.keys(terms)])];
}
marketGuides.id[0].sections.push(["Gabut, YTTA, NT dan CMIIW","Gabut menggambarkan keadaan saat tidak ada kegiatan. YTTA menandai referensi yang dipahami kelompok tertentu. NT dapat memberi semangat setelah sebuah usaha, sementara CMIIW mengundang orang lain untuk mengoreksi informasi."],["Kata Inggris yang sering dipakai","Worth it membandingkan manfaat dengan waktu, biaya atau usaha; effort menunjukkan upaya; chill mengajak orang bersantai. Random dapat menggambarkan perubahan topik yang tidak terduga. Lihat arti tiap kata dan contoh penggunaan di kamus."]);
const labelRows={
en:"Local chat language|{term} in text: meaning and examples|{term} on social media: meaning|{term} in gaming and online slang|References",
fr:"Langage des messages|Que signifie {term} dans un SMS ?|Que signifie {term} sur les réseaux sociaux ?|Que signifie {term} dans les jeux et sur Internet ?|Sources",
de:"Chatsprache|Was bedeutet {term} im Chat?|Was bedeutet {term} auf Social Media?|Was bedeutet {term} in Games und im Internet?|Quellen",
es:"Lenguaje de los chats|¿Qué significa {term} en chat?|¿Qué significa {term} en redes sociales?|¿Qué significa {term} en videojuegos e internet?|Fuentes",
pt:"Linguagem dos chats|O que significa {term} no WhatsApp e nos chats?|O que significa {term} nas redes sociais?|O que significa {term} nos jogos e na internet?|Fontes",
nl:"Chattaal|Wat betekent {term} in een chatbericht?|Wat betekent {term} op sociale media?|Wat betekent {term} in games en online?|Bronnen",
it:"Linguaggio dei messaggi|Cosa significa {term} in chat?|Cosa significa {term} sui social?|Cosa significa {term} nei giochi e online?|Fonti",
hi:"चैट की भाषा|{term} का चैट में क्या मतलब है?|{term} का सोशल मीडिया पर क्या मतलब है?|{term} का गेमिंग और इंटरनेट में क्या मतलब है?|संदर्भ",
id:"Bahasa gaul dan chat|Apa arti {term} dalam chat?|Apa arti {term} di media sosial?|Apa arti {term} dalam game dan bahasa gaul?|Sumber",
tr:"Mesajlaşma dili|{term} mesajda ne demek?|{term} sosyal medyada ne demek?|{term} oyunlarda ve internette ne demek?|Kaynaklar",
ar:"لغة المحادثات|ما معنى {term} في الشات؟|ما معنى {term} في وسائل التواصل الاجتماعي؟|ما معنى {term} في الألعاب وعلى الإنترنت؟|المصادر",
ja:"チャットの言葉|チャットで {term} とは？意味と使い方|SNSで {term} とは？意味と使い方|ゲームやネットで {term} とは？|参考資料",
zh:"聊天语言|{term} 在聊天中是什么意思？|{term} 在社交媒体上是什么意思？|{term} 在游戏和网络中是什么意思？|参考资料",
ru:"Язык переписки|Что значит {term} в переписке?|Что значит {term} в соцсетях?|Что значит {term} в играх и интернете?|Источники",
ko:"채팅 언어|채팅에서 {term} 뜻은?|SNS에서 {term} 뜻과 사용법|게임과 인터넷에서 {term} 뜻은?|참고 자료",
fi:"Chattikieli|Mitä {term} tarkoittaa chatissa?|Mitä {term} tarkoittaa somessa?|Mitä {term} tarkoittaa peleissä ja verkossa?|Lähteet",
fil:"Wika ng chat|Ano ang ibig sabihin ng {term} sa chat?|Ano ang ibig sabihin ng {term} sa social media?|Ano ang ibig sabihin ng {term} sa laro at internet?|Mga sanggunian"
};
export const marketCopy=Object.fromEntries(Object.entries(labelRows).map(([l,r])=>{const [heading,text,social,gaming,refs]=r.split("|");return [l,{heading,text,social,gaming,refs}]}));
