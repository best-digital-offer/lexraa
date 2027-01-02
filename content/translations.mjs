import {historicalIntentTranslations} from "./historical-intent-lessons.mjs";
import {contextRecoveryTranslations} from "./legacy-context-local.mjs";
import {legacyRecoveryTranslations} from "./legacy-indexing-local.mjs";
import {ctrContextTranslations} from "./ctr-context-lessons.mjs";
import {googleAiTranslations} from "./google-ai-recovery.mjs";
import {organicSearchTranslations} from "./organic-search-lessons.mjs";
import {januaryCtrTranslations} from "./january-ctr-lessons.mjs";
import {aiPerformanceTranslations} from "./ai-performance-lessons.mjs";
import {ctrPHTranslations} from "./ctr-priority-lessons.mjs";
import {gscRecoveryTranslations} from "./gsc-historical-local.mjs";
import {chatQuestionTranslations} from "./chat-question-lessons.mjs";
import {internationalTranslations} from "./international-local.mjs";
import {followupTranslations} from "./citation-followup-local.mjs";
import {workplaceTranslations} from "./workplace-local.mjs";
import {phraseTranslations} from "./phrase-expansion-local.mjs";
import {citationRemainingTranslations} from "./citation-remaining-local.mjs";
import {citationPriorityTranslations} from "./citation-priority-local.mjs";
import {publicRecoveryTranslations} from "./public-search-local.mjs";
import {learningEntryTranslations} from "./language-learning-entries.mjs";
import {regionalTranslations} from "./regional-translations.mjs";
import {priorityTranslations} from "./priority-entries.mjs";
import {aiTranslations} from "./ai-citation-expansion.mjs";
import {researchTranslations} from "./seo-research-expansion.mjs";
import {batch6} from "./translations-batch6.mjs";
import {batch5} from "./translations-batch5.mjs";
import {batch4} from "./translations-batch4.mjs";
import {batch3} from "./translations-batch3.mjs";
import {batch2} from "./translations-batch2.mjs";
// Translated definitions, example interpretations, and usage notes authored for Lexraa.
// Historical English example stays visible as an actual English usage example, with explanation in the reader's language.
const raw={
fr:`BW|Dans une formule de fin de message, BW peut signifier best wishes (meilleurs vœux). Il peut aussi désigner between ou black and white.|Maya termine son message avec une formule amicale.|Lisez les mots autour du sigle avant de choisir le sens.
JS|Dans un chat, JS peut vouloir dire just saying, c’est-à-dire « je dis ça comme ça ». En programmation, JS signifie JavaScript.|La personne donne simplement son avis sur l’affluence du café.|Après une critique, l’expression peut sembler ironique.
QTY|QTY abrège quantity : la quantité d’articles à compter ou à commander.|La commande contient trois cahiers.|Vérifiez si la quantité désigne des articles ou des lots.
FTF|FTF signifie souvent face to face, une rencontre en personne.|La personne préfère discuter de l’emploi du temps en face à face.|Le sigle peut avoir d’autres sens selon le contexte.
OP|Sur un forum, OP désigne original poster, l’auteur du message initial. Dans un jeu, OP peut signifier overpowered.|L’auteur du premier message a indiqué le modèle.|Dans un jeu, OP peut plutôt qualifier un pouvoir trop fort.
TTYL|TTYL signifie talk to you later : on se reparle plus tard.|La personne part en cours et compte reprendre la conversation.|Ce n’est pas une promesse d’heure précise.
TLDR|TLDR ou TL;DR signifie too long; didn’t read et introduit souvent un résumé.|Le résumé indique l’heure du train et du rendez-vous.|Une réponse limitée à TLDR peut paraître impolie.
WBU|WBU abrège what about you? et renvoie une question à l’interlocuteur.|L’auteur demande ce que l’autre personne prévoit ce soir.|Dans un échange formel, écrivez la question entière.
BRB|BRB signifie be right back : je reviens bientôt.|La personne s’absente pour réceptionner une livraison.|Indiquez une durée si l’absence doit être longue.
LOL|LOL signifie laughing out loud, une réaction amusée.|L’auteur plaisante au sujet de son erreur de salle.|Le mot peut également adoucir le ton sans rire réellement.
Rizz|Rizz désigne le charme ou l’aisance sociale, notamment dans une rencontre.|La personne a réussi à gérer une présentation gênante avec aisance.|Ce terme familier n’implique pas que quelqu’un doive être séduit.
AFK|AFK signifie away from keyboard : momentanément absent de son appareil.|Le joueur sera absent pendant deux minutes.|Sur mobile, on emploie aussi ce terme sans clavier physique.`,
de:`BW|BW kann am Ende einer Nachricht best wishes (beste Wünsche) bedeuten. In Notizen kann es auch between oder black and white heißen.|Maya beendet ihre Nachricht mit einem freundlichen Gruß.|Der Kontext entscheidet, welche Bedeutung passt.
JS|Im Chat kann JS für just saying stehen, etwa „ich sag’s nur“. Beim Programmieren meint es JavaScript.|Die Person erwähnt beiläufig, dass das Café voll wird.|Nach Kritik kann der Ausdruck spitz klingen.
QTY|QTY ist kurz für quantity und bezeichnet die Anzahl oder Menge bestellter Artikel.|Die Bestellung umfasst drei Notizbücher.|Prüfe, ob einzelne Artikel oder Packungen gemeint sind.
FTF|FTF steht häufig für face to face, also persönlich statt per Chat.|Die Person möchte den Zeitplan persönlich besprechen.|In anderen Gruppen kann das Kürzel anders verwendet werden.
OP|In Foren ist OP der original poster, der Verfasser des ersten Beitrags. Beim Gaming bedeutet es oft overpowered.|Der Verfasser hat das Laptopmodell zuerst genannt.|In einem Spiel beschreibt OP oft etwas zu Starkes.
TTYL|TTYL steht für talk to you later: Wir sprechen später weiter.|Die Person geht zum Unterricht und beendet das Gespräch vorerst.|Ein genauer Zeitpunkt ist damit nicht vereinbart.
TLDR|TLDR oder TL;DR heißt too long; didn’t read und leitet häufig eine Kurzfassung ein.|Die Zusammenfassung nennt Abfahrt und Treffzeit.|Nur mit TLDR zu antworten kann abweisend wirken.
WBU|WBU bedeutet what about you?, also „und du?“.|Die Person fragt nach den Plänen des Gegenübers.|Im formellen Schreiben ist die ausgeschriebene Frage besser.
BRB|BRB steht für be right back, also „bin gleich zurück“.|Die Person nimmt kurz eine Lieferung entgegen.|Bei längerer Abwesenheit ist eine Zeitangabe sinnvoll.
LOL|LOL steht für laughing out loud und signalisiert Belustigung.|Die Person nimmt ihren Fehler mit Humor.|LOL zeigt nicht immer tatsächliches Lachen.
Rizz|Rizz bezeichnet Charme oder eine anziehende soziale Ausstrahlung.|Die Person hat eine unangenehme Vorstellung souverän gemeistert.|Der Ausdruck ist umgangssprachlich und garantiert keine Anziehung.
AFK|AFK bedeutet away from keyboard: kurz nicht am Gerät.|Der Spieler ist zwei Minuten weg.|Auch in Handyspielen wird AFK verwendet.`,
es:`BW|BW puede significar best wishes (mis mejores deseos) al despedirse. En notas también puede significar between o black and white.|Maya se despide de manera amistosa.|Lee el contexto antes de interpretar las letras.
JS|En chats, JS puede abreviar just saying, algo parecido a «solo digo». En programación significa JavaScript.|La persona comenta de pasada que el café se llena.|Después de una crítica puede sonar irónico.
QTY|QTY es una abreviatura de quantity, la cantidad de artículos.|El pedido incluye tres cuadernos.|Comprueba si se cuentan unidades individuales o paquetes.
FTF|FTF suele significar face to face, es decir, cara a cara.|La persona quiere hablar sobre el horario en persona.|En otros ámbitos las letras pueden tener otro significado.
OP|En foros OP significa original poster, quien inició la publicación. En juegos puede significar overpowered.|La persona que inició el hilo indicó el modelo.|En un juego puede describir una habilidad demasiado potente.
TTYL|TTYL significa talk to you later: hablamos más tarde.|La persona se va a clase y espera retomar la conversación.|No especifica una hora exacta.
TLDR|TLDR o TL;DR significa too long; didn’t read y suele introducir un resumen.|El resumen indica la salida del tren y la hora de encuentro.|Responder únicamente TLDR puede parecer descortés.
WBU|WBU significa what about you?, o «¿y tú?».|La persona pregunta por los planes del otro.|En un contexto formal conviene escribir la pregunta completa.
BRB|BRB significa be right back: vuelvo enseguida.|La persona se ausenta para recibir un pedido.|Si tardarás mucho, indica el tiempo aproximado.
LOL|LOL significa laughing out loud y expresa diversión.|El autor se ríe de su confusión de sala.|A veces suaviza un mensaje sin indicar una risa real.
Rizz|Rizz describe el carisma o encanto social, a menudo en situaciones románticas.|La persona manejó una presentación incómoda con soltura.|Es informal y no garantiza que alguien sienta atracción.
AFK|AFK significa away from keyboard: ausente temporalmente del dispositivo.|El jugador se ausenta durante dos minutos.|También se usa al jugar desde el móvil.`,
pt:`BW|BW pode significar best wishes (meus melhores votos) ao encerrar uma mensagem. Em anotações pode ser between ou black and white.|Maya termina a mensagem com uma despedida amigável.|O contexto determina o sentido adequado.
JS|Em conversas, JS pode abreviar just saying, ou «só estou dizendo». Em programação significa JavaScript.|A pessoa comenta casualmente que o café fica cheio.|Depois de uma crítica, pode soar irônico.
QTY|QTY é a abreviação de quantity, a quantidade de itens a contar ou pedir.|O pedido inclui três cadernos.|Verifique se são unidades individuais ou pacotes.
FTF|FTF costuma significar face to face, ou cara a cara.|A pessoa quer discutir o horário presencialmente.|A sigla pode ter outros sentidos em grupos específicos.
OP|Em fóruns OP significa original poster, o autor da publicação inicial. Em jogos, pode significar overpowered.|O autor da postagem indicou o modelo.|Em um jogo, pode descrever uma habilidade forte demais.
TTYL|TTYL significa talk to you later, ou falo com você mais tarde.|A pessoa vai para a aula e pretende retomar a conversa.|A expressão não define um horário.
TLDR|TLDR ou TL;DR significa too long; didn’t read e frequentemente apresenta um resumo.|O resumo indica o horário do trem e do encontro.|Responder apenas TLDR pode parecer rude.
WBU|WBU significa what about you?, ou «e você?».|A pessoa pergunta sobre os planos do interlocutor.|Em mensagens formais, escreva a pergunta inteira.
BRB|BRB significa be right back: volto logo.|A pessoa se afasta para receber uma entrega.|Se a ausência for longa, informe o tempo previsto.
LOL|LOL significa laughing out loud e indica diversão.|A pessoa encara seu erro com humor.|Nem sempre representa uma risada de verdade.
Rizz|Rizz descreve carisma ou charme em interações sociais.|A pessoa lidou com uma apresentação desconfortável com desenvoltura.|É uma gíria e não garante atração.
AFK|AFK significa away from keyboard, estar temporariamente longe do dispositivo.|O jogador ficará ausente por dois minutos.|Também é usado em jogos para celular.`,
nl:`BW|BW kan aan het einde van een bericht best wishes (beste wensen) betekenen. In notities kan het ook between of black and white zijn.|Maya sluit haar bericht vriendelijk af.|De omliggende woorden bepalen de betekenis.
JS|In chat kan JS just saying betekenen, ongeveer «ik zeg het maar». In programmeren staat het voor JavaScript.|De afzender maakt een losse opmerking over het café.|Na kritiek kan het wat scherp klinken.
QTY|QTY is een afkorting voor quantity, de hoeveelheid of het aantal artikelen.|De bestelling bevat drie notitieboekjes.|Controleer of losse stuks of verpakkingen bedoeld zijn.
FTF|FTF betekent vaak face to face: in persoon.|De afzender wil het rooster persoonlijk bespreken.|In andere situaties kan de afkorting iets anders betekenen.
OP|Op een forum is OP de original poster, de persoon die de discussie begon. Bij games betekent het vaak overpowered.|De oorspronkelijke auteur noemde het laptopmodel.|In games kan OP een te sterke vaardigheid aanduiden.
TTYL|TTYL betekent talk to you later, oftewel tot later.|De persoon gaat naar de les en verwacht later verder te praten.|Er wordt geen specifiek tijdstip afgesproken.
TLDR|TLDR of TL;DR betekent too long; didn’t read en leidt vaak een samenvatting in.|De samenvatting geeft de vertrektijd en afspraaktijd.|Alleen TLDR antwoorden kan afwijzend overkomen.
WBU|WBU betekent what about you?, dus «en jij?».|De afzender vraagt naar de plannen van de ander.|Schrijf de vraag voluit in formele berichten.
BRB|BRB staat voor be right back: ben zo terug.|De persoon neemt even een bezorging aan.|Geef een tijdstip als je langer weg bent.
LOL|LOL betekent laughing out loud en toont amusement.|De afzender bekijkt de eigen vergissing met humor.|LOL hoeft geen echt hardop lachen te betekenen.
Rizz|Rizz betekent charisma of charme in sociale situaties.|De persoon handelde een ongemakkelijke kennismaking soepel af.|Het is informeel en garandeert geen aantrekkingskracht.
AFK|AFK staat voor away from keyboard: even niet bij het apparaat.|De speler is twee minuten afwezig.|Ook mobiele gamers gebruiken deze afkorting.`,
it:`BW|BW può significare best wishes (auguri) alla fine di un messaggio. Negli appunti può significare between o black and white.|Maya chiude il messaggio con un saluto amichevole.|Il significato dipende dalle parole circostanti.
JS|In chat JS può indicare just saying, cioè «lo dico e basta». In informatica indica JavaScript.|La persona fa un’osservazione sul bar.|Dopo una critica può avere un tono pungente.
QTY|QTY è l’abbreviazione di quantity, cioè la quantità di unità.|L’ordine comprende tre quaderni.|Verifica se si tratta di pezzi singoli o confezioni.
FTF|FTF significa spesso face to face: di persona.|La persona vuole discutere l’orario faccia a faccia.|In altri contesti la sigla può avere significati diversi.
OP|Nei forum OP significa original poster, autore del post iniziale. Nei giochi può significare overpowered.|L’autore del primo post ha indicato il modello.|In un videogioco può descrivere un’abilità troppo forte.
TTYL|TTYL significa talk to you later, ci sentiamo più tardi.|La persona va a lezione e riprenderà la conversazione.|Non indica un orario preciso.
TLDR|TLDR o TL;DR sta per too long; didn’t read e spesso introduce un riassunto.|Il riassunto indica l’orario del treno e del ritrovo.|Rispondere solo TLDR può sembrare scortese.
WBU|WBU significa what about you?, cioè «e tu?».|La persona chiede i programmi dell’interlocutore.|Nei contesti formali è meglio scrivere la domanda intera.
BRB|BRB significa be right back: torno subito.|La persona si allontana per ricevere una consegna.|Indica un orario se prevedi di restare assente a lungo.
LOL|LOL significa laughing out loud ed esprime divertimento.|L’autore scherza sul proprio errore.|Non implica necessariamente una risata reale.
Rizz|Rizz indica carisma o fascino nelle situazioni sociali.|La persona ha gestito con disinvoltura una presentazione imbarazzante.|È un termine informale e non garantisce attrazione.
AFK|AFK significa away from keyboard: temporaneamente lontano dal dispositivo.|Il giocatore si assenta per due minuti.|Si usa anche nei giochi su smartphone.`,
hi:`BW|मैसेज के अंत में BW का अर्थ best wishes यानी शुभकामनाएँ हो सकता है। नोट्स में between या black and white भी हो सकता है।|माया ने संदेश के अंत में शुभकामनाएँ दीं।|संदर्भ देखकर ही अर्थ तय करें।
JS|चैट में JS का अर्थ just saying यानी बस यूँ ही कह रहा हूँ हो सकता है। कोडिंग में यह JavaScript है।|व्यक्ति बस बता रहा है कि कैफ़े कब व्यस्त हो जाता है।|आलोचना के बाद यह थोड़ा व्यंग्यात्मक लग सकता है।
QTY|QTY, quantity का संक्षिप्त रूप है, यानी किसी वस्तु की मात्रा या संख्या।|ऑर्डर में तीन नोटबुक हैं।|देखें कि गिनती अलग वस्तुओं की है या पैकेटों की।
FTF|FTF अक्सर face to face यानी आमने-सामने मुलाकात का संकेत देता है।|व्यक्ति समय-सारणी पर व्यक्तिगत रूप से बात करना चाहता है।|अलग संदर्भों में इसका दूसरा अर्थ हो सकता है।
OP|फ़ोरम में OP original poster यानी पहली पोस्ट लिखने वाला है। गेमिंग में overpowered यानी असामान्य रूप से शक्तिशाली।|पहली पोस्ट करने वाले ने लैपटॉप मॉडल बताया।|गेम में OP किसी बहुत शक्तिशाली क्षमता के लिए भी कहा जाता है।
TTYL|TTYL का पूरा रूप talk to you later है, यानी बाद में बात करेंगे।|कक्षा शुरू होने के कारण व्यक्ति अभी जा रहा है।|यह बातचीत का निश्चित समय तय नहीं करता।
TLDR|TLDR या TL;DR का अर्थ too long; didn't read है। इसका उपयोग लंबे संदेश का सार देने में होता है।|सारांश में ट्रेन और मिलने का समय बताया गया है।|सिर्फ TLDR लिखना रूखा लग सकता है।
WBU|WBU का अर्थ what about you? यानी और आप या तुम? है।|व्यक्ति दूसरे की शाम की योजना पूछ रहा है।|औपचारिक संदेश में पूरा प्रश्न लिखना बेहतर है।
BRB|BRB का पूरा रूप be right back है, यानी अभी वापस आता हूँ।|व्यक्ति डिलीवरी लेने के लिए थोड़ी देर जा रहा है।|लंबा समय लगने पर अनुमानित समय बता दें।
LOL|LOL का अर्थ laughing out loud है। यह हँसी या मज़ाक की प्रतिक्रिया दिखाता है।|व्यक्ति अपनी गलती का मज़ाक बना रहा है।|इसका मतलब हमेशा ज़ोर से हँसना नहीं होता।
Rizz|Rizz आकर्षण या सामाजिक बातचीत में सहजता के लिए इस्तेमाल होने वाला स्लैंग है।|व्यक्ति ने मुश्किल परिचय को आत्मविश्वास से संभाला।|यह अनौपचारिक शब्द है; आकर्षण की गारंटी नहीं है।
AFK|AFK का अर्थ away from keyboard यानी कुछ देर डिवाइस से दूर होना है।|खिलाड़ी दो मिनट के लिए दूर जा रहा है।|मोबाइल गेम में भी इसका इस्तेमाल होता है।`,
id:`BW|BW bisa berarti best wishes atau salam hangat di akhir pesan. Dalam catatan, bisa juga between atau black and white.|Maya menutup pesan dengan salam ramah.|Perhatikan kata-kata di sekitarnya.
JS|Dalam chat, JS bisa berarti just saying, atau sekadar menyampaikan pendapat. Dalam pemrograman, JS adalah JavaScript.|Pengirim memberi komentar ringan tentang kafe.|Setelah kritik, frasa ini bisa terdengar menyindir.
QTY|QTY adalah singkatan quantity, yaitu jumlah barang yang dihitung atau dipesan.|Pesanan berisi tiga buku catatan.|Periksa apakah jumlahnya satuan atau paket.
FTF|FTF sering berarti face to face, yaitu bertemu langsung.|Pengirim ingin membahas jadwal secara langsung.|Arti lain mungkin berlaku di komunitas tertentu.
OP|Di forum, OP adalah original poster, pembuat unggahan pertama. Dalam gim bisa berarti overpowered.|Pembuat unggahan awal menyebut model laptop.|Di gim, OP sering menunjukkan kemampuan yang terlalu kuat.
TTYL|TTYL berarti talk to you later, atau kita ngobrol lagi nanti.|Pengirim pergi ke kelas dan akan mengobrol lagi.|Tidak menentukan waktu yang pasti.
TLDR|TLDR atau TL;DR berarti too long; didn’t read dan sering memperkenalkan ringkasan.|Ringkasan menyebut jadwal kereta dan waktu bertemu.|Balasan TLDR saja bisa terkesan meremehkan.
WBU|WBU berarti what about you?, atau bagaimana denganmu?|Pengirim menanyakan rencana orang lain.|Untuk komunikasi resmi, tuliskan pertanyaan lengkap.
BRB|BRB berarti be right back, yaitu segera kembali.|Pengirim pergi sebentar untuk menerima paket.|Berikan perkiraan waktu jika pergi lebih lama.
LOL|LOL berarti laughing out loud, tanda rasa geli atau tertawa.|Pengirim menganggap kesalahannya lucu.|Tidak selalu berarti benar-benar tertawa keras.
Rizz|Rizz adalah bahasa gaul untuk karisma atau pesona dalam pergaulan.|Orang itu menghadapi perkenalan yang canggung dengan percaya diri.|Istilah ini tidak menjamin ketertarikan orang lain.
AFK|AFK berarti away from keyboard, yaitu sedang menjauh dari perangkat.|Pemain tidak aktif selama dua menit.|Istilah ini juga dipakai dalam gim ponsel.`,
tr:`BW|BW mesaj sonunda best wishes, yani iyi dilekler anlamına gelebilir. Notlarda between veya black and white da olabilir.|Maya mesajı samimi bir dilekle bitiriyor.|Anlam için çevresindeki kelimelere bakın.
JS|Sohbette JS, just saying yani «sadece söylüyorum» anlamına gelebilir. Programlamada JavaScript’tir.|Kişi kafenin kalabalık olduğu saatle ilgili bir gözlem yapıyor.|Eleştiriden sonra biraz iğneleyici duyulabilir.
QTY|QTY, quantity kelimesinin kısaltmasıdır ve ürün miktarını belirtir.|Siparişte üç defter var.|Adet mi paket mi sayıldığını kontrol edin.
FTF|FTF sıklıkla face to face, yani yüz yüze anlamında kullanılır.|Kişi programı yüz yüze konuşmak istiyor.|Farklı bağlamlarda başka anlamları olabilir.
OP|Forumlarda OP, original poster yani ilk gönderinin sahibidir. Oyunlarda overpowered anlamına gelebilir.|İlk gönderiyi yazan kişi dizüstü modelini belirtmiş.|Oyunlarda çok güçlü bir yeteneği tanımlayabilir.
TTYL|TTYL, talk to you later yani sonra konuşuruz demektir.|Kişi derse gidiyor ve daha sonra konuşmak istiyor.|Kesin bir saat belirtmez.
TLDR|TLDR veya TL;DR, too long; didn’t read demektir ve sıklıkla özet sunar.|Özet trenin kalkış ve buluşma saatini veriyor.|Yalnızca TLDR yazmak kaba görünebilir.
WBU|WBU, what about you? yani «peki ya sen?» demektir.|Kişi karşısındakinin planını soruyor.|Resmî yazışmada soruyu açıkça yazın.
BRB|BRB, be right back yani hemen döneceğim demektir.|Kişi teslimatı almak için kısa süre ayrılıyor.|Uzun kalacaksanız tahmini süreyi belirtin.
LOL|LOL, laughing out loud, yani gülme veya eğlenme ifadesidir.|Kişi hatasına mizahla yaklaşıyor.|Gerçekten yüksek sesle gülmek zorunda değildir.
Rizz|Rizz sosyal ortamdaki karizma ve çekicilik için kullanılan argo bir sözcüktür.|Kişi garip tanışma anını özgüvenle yönetiyor.|Çekicilik veya karşılıklı ilgi garantisi değildir.
AFK|AFK, away from keyboard, yani cihazdan geçici olarak uzak olma anlamındadır.|Oyuncu iki dakika uzak kalacak.|Mobil oyunlarda da kullanılabilir.`,
ar:`BW|قد يعني BW في ختام رسالة best wishes، أي أطيب التمنيات. وفي الملاحظات قد يعني between أو black and white.|تختم مايا الرسالة بتحية ودية.|تحدد الكلمات المحيطة بالاختصار معناه.
JS|في المحادثات قد يعني JS عبارة just saying، أي مجرد إبداء رأي. وفي البرمجة يعني JavaScript.|يعطي المرسل ملاحظة عابرة عن ازدحام المقهى.|بعد النقد قد يبدو التعليق ساخرًا أو لاذعًا.
QTY|QTY اختصار quantity أي كمية أو عدد الوحدات المطلوبة.|يتضمن الطلب ثلاثة دفاتر.|تحقق مما إذا كان العدد للوحدات المفردة أم للعبوات.
FTF|غالبًا يعني FTF عبارة face to face، أي وجهًا لوجه.|يريد الشخص مناقشة الجدول في لقاء مباشر.|قد يكون للاختصار معنى آخر في سياق مختلف.
OP|في المنتديات يعني OP صاحب المنشور الأصلي original poster، وفي الألعاب قد يعني overpowered أي شديد القوة.|ذكر صاحب المنشور الأول طراز الحاسوب.|في الألعاب يمكن أن يصف قدرة قوية بصورة مبالغ فيها.
TTYL|يعني TTYL عبارة talk to you later أي سنتحدث لاحقًا.|يغادر المرسل إلى الدرس ويتوقع متابعة الحديث لاحقًا.|لا يحدد هذا التعبير موعدًا معينًا.
TLDR|يعني TLDR أو TL;DR عبارة too long; didn’t read، ويستعمل غالبًا قبل ملخص قصير.|يتضمن الملخص وقت القطار وموعد اللقاء.|قد يبدو الرد بالاختصار وحده غير مهذب.
WBU|يعني WBU سؤال what about you? أي وماذا عنك؟|يسأل المرسل عن خطط الطرف الآخر.|في المراسلات الرسمية اكتب السؤال كاملًا.
BRB|يعني BRB عبارة be right back أي سأعود بعد قليل.|يبتعد المرسل قليلًا لاستلام طلب.|إذا طال الغياب فمن الأفضل تحديد الوقت المتوقع.
LOL|يعني LOL عبارة laughing out loud ويعبر عن الضحك أو التسلية.|يتعامل المرسل مع خطئه بروح مرحة.|لا يشير دائمًا إلى ضحك فعلي بصوت مرتفع.
Rizz|تعبير عامي يشير إلى الجاذبية أو الكاريزما في المواقف الاجتماعية.|تعامل الشخص مع موقف تعارف محرج بثقة.|لا يعني أن شخصًا آخر ملزم بالإعجاب به.
AFK|يعني AFK عبارة away from keyboard أي الابتعاد مؤقتًا عن الجهاز.|يبتعد اللاعب لمدة دقيقتين.|يستخدم أيضًا في ألعاب الهاتف.`,
ja:`BW|メッセージの末尾では best wishes（幸運を祈ります）の略の場合があります。メモでは between や black and white の意味もあります。|マヤが親しみのある言葉で締めくくっています。|前後の言葉から意味を判断しましょう。
JS|チャットでは just saying（ちょっと言っただけ）の略になる場合があります。プログラミングでは JavaScript です。|混雑する時間について軽く伝えています。|批判の後に使うと皮肉っぽく聞こえることがあります。
QTY|quantity（数量）の略です。注文や在庫の個数を表します。|ノートが3冊注文されています。|個数なのかセット数なのか確認してください。
FTF|face to face の略として、対面で話すことを表します。|予定について直接話し合いたいという意味です。|別の文脈では違う意味になることがあります。
OP|掲示板では original poster（最初の投稿者）、ゲームでは overpowered（強すぎる）の意味で使われます。|最初の投稿者がパソコンの型番を示しました。|ゲームの性能の話では、人ではなく強さを指す場合があります。
TTYL|talk to you later の略で「また後で話そう」という意味です。|授業に行くため会話をいったん終えています。|具体的な時刻を約束する表現ではありません。
TLDR|too long; didn’t read の略で、長文の要約を示すことが多い表現です。|電車の出発と待ち合わせの時刻を要約しています。|返事にこれだけを書くと冷たく感じられることがあります。
WBU|what about you? の略で「あなたはどう？」と質問を返します。|相手の今夜の予定を聞いています。|改まった場面では略さず質問しましょう。
BRB|be right back の略で「すぐ戻るね」という意味です。|配達を受け取るため少し離れます。|長時間離れる場合は目安を伝えましょう。
LOL|laughing out loud の略で、おかしさや笑いを表します。|部屋を間違えたことを笑い話にしています。|実際に声を出して笑ったとは限りません。
Rizz|人を惹きつける社交的な魅力やカリスマ性を表す俗語です。|気まずい自己紹介の場面をうまく乗り切りました。|くだけた表現で、相手の好意を保証する言葉ではありません。
AFK|away from keyboard の略で、一時的に端末から離れていることを表します。|プレイヤーが2分ほど離席します。|スマホゲームでも使われます。`,
zh:`BW|BW 在邮件或聊天结尾可能表示 best wishes（美好祝愿）。在笔记里也可能表示 between 或 black and white。|玛雅用友好的祝福结束消息。|根据前后文判断具体含义。
JS|聊天中 JS 有时是 just saying 的缩写，表示“只是说说”。编程中则表示 JavaScript。|发送者随口提醒咖啡馆的繁忙时间。|在批评之后使用可能带有讽刺语气。
QTY|QTY 是 quantity（数量）的缩写，常用于订单与库存。|订单包含三本笔记本。|注意数量单位是单件还是整包。
FTF|FTF 常指 face to face，即面对面交流。|发送者想当面讨论日程。|其他领域里这个缩写可能有不同含义。
OP|论坛中的 OP 通常指 original poster（原帖作者）；游戏中则可能指 overpowered（过于强大）。|原帖作者在最初的评论里给出了型号。|讨论游戏技能时，OP 往往不指某个人。
TTYL|TTYL 是 talk to you later 的缩写，意思是稍后再聊。|发送者要上课，准备稍后继续聊天。|这并不承诺具体时间。
TLDR|TLDR 或 TL;DR 是 too long; didn’t read 的缩写，常用于引出简短摘要。|摘要列出列车出发和集合时间。|只回复 TLDR 可能显得不礼貌。
WBU|WBU 是 what about you? 的缩写，相当于“你呢？”。|发送者询问对方今晚的安排。|正式场合最好写出完整问句。
BRB|BRB 是 be right back 的缩写，表示马上回来。|发送者暂时离开去收快递。|如果离开较久，最好告知预计时间。
LOL|LOL 是 laughing out loud 的缩写，用于表达好笑或轻松的语气。|发送者把走错房间当作笑话。|它不一定表示真的大声笑了出来。
Rizz|Rizz 是指社交魅力或吸引力的网络俚语。|那个人自信地应对了尴尬的介绍。|它是非正式表达，不代表他人必然喜欢你。
AFK|AFK 是 away from keyboard 的缩写，表示暂时离开设备。|玩家要离开两分钟。|即使玩手机游戏也可以用这个缩写。`,
ru:`BW|В конце сообщения BW может означать best wishes, то есть наилучшие пожелания. В заметках также возможны between и black and white.|Майя заканчивает сообщение дружеским пожеланием.|Смотрите на слова вокруг сокращения.
JS|В переписке JS может означать just saying — «я просто говорю». В программировании это JavaScript.|Человек делится небольшим наблюдением о кафе.|После критики выражение может звучать колко.
QTY|QTY — сокращение quantity, то есть количество товаров или единиц.|В заказе три блокнота.|Проверьте, указаны отдельные товары или упаковки.
FTF|FTF часто означает face to face, то есть лично, лицом к лицу.|Человек хочет обсудить расписание при встрече.|В другом контексте возможны иные значения.
OP|На форуме OP — original poster, автор исходной публикации. В играх это может быть overpowered, слишком сильный.|Автор первой публикации указал модель ноутбука.|В игре OP может описывать чрезмерно мощную способность.
TTYL|TTYL означает talk to you later — поговорим позже.|Человек уходит на занятие и планирует продолжить разговор.|Это не обещание конкретного времени.
TLDR|TLDR или TL;DR означает too long; didn’t read и часто предваряет краткое изложение.|В резюме указаны время отправления поезда и встречи.|Ответ только TLDR может показаться невежливым.
WBU|WBU — what about you?, то есть «а ты?».|Собеседник спрашивает о планах другого человека.|В официальной переписке лучше написать вопрос полностью.
BRB|BRB — be right back, то есть скоро вернусь.|Человек ненадолго отходит принять доставку.|Если вас не будет долго, сообщите примерное время.
LOL|LOL — laughing out loud, выражение смеха или веселья.|Автор относится к своей ошибке с юмором.|Это не всегда означает громкий смех в действительности.
Rizz|Rizz — сленговое слово для харизмы и обаяния в общении.|Человек уверенно справился с неловким знакомством.|Это не гарантия симпатии другого человека.
AFK|AFK — away from keyboard, временно не у устройства.|Игрок отходит на две минуты.|Сокращение используют и в мобильных играх.`,
ko:`BW|메시지 끝의 BW는 best wishes(좋은 일이 있기를)일 수 있습니다. 메모에서는 between이나 black and white도 가능합니다.|마야가 친근한 인사로 메시지를 끝냅니다.|앞뒤 내용을 보고 뜻을 판단하세요.
JS|채팅에서 JS는 just saying(그냥 하는 말)일 수 있고, 프로그래밍에서는 JavaScript입니다.|카페가 붐비는 시간에 대한 가벼운 의견입니다.|비판 뒤에 사용하면 빈정거리는 느낌이 날 수 있습니다.
QTY|QTY는 quantity(수량)의 줄임말이며 주문이나 재고에 쓰입니다.|공책 세 권을 주문했다는 뜻입니다.|개별 수량인지 묶음 수량인지 확인하세요.
FTF|FTF는 흔히 face to face, 즉 직접 만나 대화한다는 뜻입니다.|일정을 직접 만나 논의하려고 합니다.|다른 커뮤니티에서는 뜻이 달라질 수 있습니다.
OP|게시판에서는 original poster(원글 작성자), 게임에서는 overpowered(지나치게 강함)를 뜻할 수 있습니다.|원글 작성자가 노트북 모델을 알려 주었습니다.|게임에서는 너무 강력한 능력을 가리킬 수 있습니다.
TTYL|TTYL은 talk to you later의 줄임말로 나중에 얘기하자는 뜻입니다.|수업에 가기 위해 대화를 잠시 끝냅니다.|정확한 시간을 약속하는 표현은 아닙니다.
TLDR|TLDR 또는 TL;DR은 too long; didn’t read의 줄임말로 긴 글의 요약을 소개합니다.|기차 출발과 약속 시간을 요약합니다.|TLDR만 답하면 무례해 보일 수 있습니다.
WBU|WBU는 what about you?의 줄임말로 ‘너는 어때?’라는 뜻입니다.|상대방의 저녁 계획을 묻고 있습니다.|격식 있는 메시지에서는 전체 문장을 쓰세요.
BRB|BRB는 be right back, 즉 금방 돌아오겠다는 뜻입니다.|택배를 받으러 잠깐 자리를 비웁니다.|오래 걸린다면 예상 시간을 알려 주세요.
LOL|LOL은 laughing out loud의 줄임말로 웃음이나 재미를 나타냅니다.|작성자가 자신의 실수를 재미있게 이야기합니다.|실제로 큰 소리로 웃었다는 의미는 아닐 수 있습니다.
Rizz|Rizz는 사회적 매력이나 카리스마를 뜻하는 은어입니다.|어색한 소개 상황을 자신 있게 넘겼습니다.|다른 사람이 반드시 호감을 느낀다는 뜻은 아닙니다.
AFK|AFK는 away from keyboard로, 기기에서 잠시 떨어져 있다는 뜻입니다.|플레이어가 2분 동안 자리를 비웁니다.|모바일 게임에서도 쓰이는 표현입니다.`,
fi:`BW|Viestin lopussa BW voi tarkoittaa best wishes eli parhaita toivotuksia. Muistiinpanoissa se voi tarkoittaa myös between tai black and white.|Maya päättää viestinsä ystävälliseen tervehdykseen.|Ympäröivät sanat ratkaisevat merkityksen.
JS|Chatissa JS voi tarkoittaa just saying, eli kunhan sanon. Ohjelmoinnissa se tarkoittaa JavaScriptiä.|Lähettäjä mainitsee kahvilan ruuhka-ajan sivuhuomautuksena.|Kritiikin perässä ilmaus voi kuulostaa piikittelevältä.
QTY|QTY on lyhenne sanasta quantity eli määrä.|Tilauksessa on kolme muistikirjaa.|Tarkista, lasketaanko kappaleita vai pakkauksia.
FTF|FTF tarkoittaa usein face to face eli kasvotusten.|Henkilö haluaa keskustella aikataulusta kasvotusten.|Muussa asiayhteydessä lyhenteellä voi olla eri merkitys.
OP|Keskustelupalstalla OP tarkoittaa original poster eli alkuperäinen kirjoittaja. Peleissä se voi tarkoittaa overpowered eli liian voimakasta.|Alkuperäinen kirjoittaja kertoi kannettavan mallin.|Pelissä OP voi kuvata liian vahvaa kykyä.
TTYL|TTYL tarkoittaa talk to you later eli jutellaan myöhemmin.|Henkilö lähtee tunnille ja aikoo jatkaa keskustelua.|Ilmaus ei sovi tarkaksi aikalupaukseksi.
TLDR|TLDR tai TL;DR tarkoittaa too long; didn’t read ja aloittaa usein tiivistelmän.|Tiivistelmä kertoo junan lähtöajan ja tapaamisajan.|Pelkkä TLDR-vastaus voi tuntua töykeältä.
WBU|WBU tarkoittaa what about you? eli entä sinä?|Kirjoittaja kysyy toisen henkilön suunnitelmia.|Muodollisessa viestissä kirjoita kysymys kokonaan.
BRB|BRB tarkoittaa be right back eli palaan pian.|Henkilö poistuu hetkeksi vastaanottamaan toimituksen.|Jos poissaolo kestää pitkään, kerro arvioitu aika.
LOL|LOL tarkoittaa laughing out loud ja ilmaisee huvittuneisuutta.|Kirjoittaja suhtautuu virheeseensä huumorilla.|Ilmaus ei aina tarkoita todellista ääneen nauramista.
Rizz|Rizz on slangisana karismalle tai sosiaaliselle viehätysvoimalle.|Henkilö selviytyi kiusallisesta esittelystä itsevarmasti.|Sana ei takaa toisen ihmisen kiinnostusta.
AFK|AFK tarkoittaa away from keyboard eli hetkellisesti poissa laitteelta.|Pelaaja poistuu kahdeksi minuutiksi.|Ilmausta käytetään myös mobiilipeleissä.`,
fil:`BW|Sa dulo ng mensahe, maaaring best wishes o mabuting pagbati ang BW. Sa notes, maaari rin itong between o black and white.|Magiliw ang pamamaalam ni Maya.|Basahin ang buong mensahe bago pumili ng kahulugan.
JS|Sa chat, maaaring just saying ang JS, ibig sabihin ay sinasabi lang ang isang opinyon. Sa coding, JavaScript ito.|Nagbigay lang ng obserbasyon tungkol sa dami ng tao sa café.|Kapag kasunod ng kritisismo, maaari itong tunog mapanukso.
QTY|Ang QTY ay pinaikling quantity, ang dami o bilang ng mga item.|Tatlong notebook ang kasama sa order.|Tingnan kung piraso o pakete ang binibilang.
FTF|Madalas na nangangahulugan ang FTF ng face to face, o pag-uusap nang personal.|Gustong pag-usapan nang personal ang schedule.|Maaaring iba ang gamit ng abbreviation sa ibang grupo.
OP|Sa forum, ang OP ay original poster, ang unang nag-post. Sa gaming, maaari itong overpowered o sobrang lakas.|Ibinigay ng unang nag-post ang modelo ng laptop.|Sa game, maaaring tumukoy ito sa napakalakas na ability.
TTYL|Ang TTYL ay talk to you later, o mag-usap tayo mamaya.|Papasok na sa klase ang tao at balak magpatuloy sa chat.|Hindi nito tinutukoy ang eksaktong oras.
TLDR|Ang TLDR o TL;DR ay too long; didn’t read at madalas na ginagamit bago ang maikling buod.|Nasa buod ang oras ng tren at pagkikita.|Maaaring tila walang galang kung TLDR lang ang reply.
WBU|Ang WBU ay what about you? o ikaw naman?|Tinatanong ng nag-message ang plano ng kausap.|Sa pormal na mensahe, isulat ang buong tanong.
BRB|Ang BRB ay be right back, o babalik agad.|Aalis sandali ang tao para tanggapin ang delivery.|Kung matatagalan, magbigay ng tantiya ng oras.
LOL|Ang LOL ay laughing out loud at nagpapakita ng pagkaaliw o pagtawa.|Ginawang biro ng sender ang sariling pagkakamali.|Hindi palaging totoong tumawa nang malakas ang nagsulat.
Rizz|Ang rizz ay slang para sa charisma o kumpiyansa sa pakikisalamuha.|Maayos at may kumpiyansang hinarap ng tao ang awkward na pagpapakilala.|Hindi nito ginagarantiya na magkakagusto ang ibang tao.
AFK|Ang AFK ay away from keyboard, o pansamantalang wala sa device.|Aalis muna ang player nang dalawang minuto.|Ginagamit din ito sa mobile games.`
};
const launchTranslations=Object.fromEntries(Object.entries(raw).map(([locale,lines])=>[locale,Object.fromEntries(lines.split("\n").map(line=>{const [term,meaning,interpretation,note]=line.split("|");return [term,{meaning,interpretation,note}]}))]));

export const translations=Object.fromEntries(Object.entries(launchTranslations).map(([locale,initial])=>[locale,{...initial,...batch2[locale],...batch3[locale],...batch4[locale],...batch5[locale],...batch6[locale],...researchTranslations[locale],...aiTranslations[locale],...priorityTranslations[locale],...regionalTranslations[locale],...learningEntryTranslations[locale],...publicRecoveryTranslations[locale],...citationPriorityTranslations[locale],...citationRemainingTranslations[locale],...phraseTranslations[locale],...workplaceTranslations[locale],...followupTranslations[locale]}]));

// Fill only missing translations; never overwrite established localized entries.
for(const [locale,items] of Object.entries(internationalTranslations))for(const [term,copy] of Object.entries(items)){if(translations[locale][term])throw new Error("International translation collision: "+locale+" "+term);translations[locale][term]=copy;}

// Only add real localized entries for the two previously English-only questions.
for(const [locale,items] of Object.entries(chatQuestionTranslations))for(const [term,copy] of Object.entries(items)){if(translations[locale][term])throw new Error("Chat translation collision: "+locale+" "+term);translations[locale][term]=copy;}

for(const [locale,items] of Object.entries(gscRecoveryTranslations))for(const [term,copy] of Object.entries(items)){if(translations[locale][term])throw new Error("Historical GSC translation collision: "+locale+" "+term);translations[locale][term]=copy;}

// Add only genuine localized editions of the PH entry.
for(const [locale,items] of Object.entries(ctrPHTranslations))for(const [term,copy] of Object.entries(items)){if(translations[locale][term])throw new Error("CTR translation collision: "+locale+" "+term);translations[locale][term]=copy;}

// Add missing localized editions chosen from Search Console AI performance.
for(const [locale,items] of Object.entries(aiPerformanceTranslations))for(const [term,copy] of Object.entries(items)){if(translations[locale][term])throw new Error("AI performance translation collision: "+locale+" "+term);translations[locale][term]=copy;}

// Add missing localized editions for search-demanded educational entries.
for(const [locale,items] of Object.entries(organicSearchTranslations))for(const [term,copy] of Object.entries(items)){if(translations[locale][term])throw new Error("Organic search translation collision: "+locale+" "+term);translations[locale][term]=copy;}

// YTP and WYW were English-only; keep existing NTM definitions intact.
for(const [locale,items] of Object.entries(januaryCtrTranslations))for(const [term,copy] of Object.entries(items)){if(translations[locale][term])throw new Error("January CTR translation collision: "+locale+" "+term);translations[locale][term]=copy;}

for(const [locale,items] of Object.entries(googleAiTranslations))for(const [term,copy] of Object.entries(items)){if(translations[locale][term])throw new Error("Google AI translation collision: "+locale+" "+term);translations[locale][term]=copy;}

for(const [locale,items] of Object.entries(historicalIntentTranslations))for(const [term,copy] of Object.entries(items)){if(translations[locale][term])throw new Error("Historical intent translation collision: "+locale+" "+term);translations[locale][term]=copy;}
for(const [locale,items] of Object.entries(ctrContextTranslations))for(const [term,copy] of Object.entries(items)){if(translations[locale][term])throw new Error("CTR context translation collision: "+locale+" "+term);translations[locale][term]=copy;}

for(const [locale,items] of Object.entries(legacyRecoveryTranslations))for(const [term,copy] of Object.entries(items)){if(translations[locale][term])throw new Error("Legacy indexing translation collision: "+locale+" "+term);translations[locale][term]=copy;}

for(const [locale,items] of Object.entries(contextRecoveryTranslations))for(const [term,copy] of Object.entries(items)){if(translations[locale][term])throw new Error("Context recovery translation collision: "+locale+" "+term);translations[locale][term]=copy;}
