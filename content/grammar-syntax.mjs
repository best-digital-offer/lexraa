// Original English questions, localized teaching and feedback. Workbook-only
// examples complement the interactive practice. The mixed test reviews topics;
// it is a self-check, not a validated placement or certification exam.
const bc='https://learnenglish.britishcouncil.org/free-resources/grammar/';
const cd='https://dictionary.cambridge.org/grammar/british-grammar/';
const guides=['common-english-grammar-confusions'];
const topics=[
{slug:'subject-verb-agreement-quiz',source:['Cambridge Dictionary — Subject–verb agreement',cd+'subject-verb-agreement'],guides,questions:[
 ["Each of these folders ___ a label.",["have","has","having"],1],
 ["The keys on the shelf ___ mine.",["is","be","are"],2],
 ["My sister ___ the bus every morning.",["takes","take","taking"],0],
 ["These scissors ___ sharp.",["is","are","was"],1],
 ["Leo and Nia ___ near the park.",["lives","living","live"],2]
],extra:[
 ["Every student ___ a notebook.",["have","has","having"],1],
 ["The books in that box ___ heavy.",["are","is","be"],0],
 ["A small bird ___ outside my window every day.",["sing","singing","sings"],2],
 ["Those trousers ___ too long for me.",["is","are","be"],1],
 ["My brother and my cousin ___ the same birthday.",["shares","share","sharing"],1]
]},
{slug:'gerunds-and-infinitives-exercises',source:['British Council — Verbs followed by -ing or infinitive',bc+'a1-a2/verbs-followed-ing-or-infinitive'],guides,questions:[
 ["I enjoy ___ puzzles.",["solve","to solve","solving"],2],
 ["We decided ___ the earlier train.",["to catch","catching","catch"],0],
 ["She avoided ___ the wet floor.",["to cross","crossing","cross"],1],
 ["They hope ___ the project by Friday.",["finish","to finish","finishing"],1],
 ["He finished ___ the kitchen.",["cleaning","to clean","clean"],0]
],extra:[
 ["Do you mind ___ the window?",["closing","to close","close"],0],
 ["Priya offered ___ me with the boxes.",["helping","help","to help"],2],
 ["We considered ___ a different route.",["to take","taking","take"],1],
 ["I plan ___ my aunt next week.",["to visit","visiting","visit"],0],
 ["She practises ___ the new song.",["sing","to sing","singing"],2]
]},
{slug:'relative-clauses-exercises',source:['British Council — Defining relative clauses',bc+'b1-b2/relative-clauses-defining-relative-clauses'],guides,questions:[
 ["The person ___ repaired my bicycle was very helpful.",["when","who","where"],1],
 ["This is the desk ___ I do my homework.",["which","who","where"],2],
 ["I remember the day ___ we first met.",["when","who","whose"],0],
 ["The artist ___ paintings are displayed here lives nearby.",["which","whose","where"],1],
 ["My laptop, ___ I bought last year, still works well.",["that","who","which"],2]
],extra:[
 ["The neighbour ___ waters our plants is on holiday.",["who","where","when"],0],
 ["That is the village ___ my grandfather grew up.",["whose","where","which"],1],
 ["Sunday is the day ___ we usually visit our cousins.",["who","where","when"],2],
 ["The girl ___ bag was missing found it in the car.",["whose","which","where"],0],
 ["The bridge, ___ was built in 1980, is being repaired.",["who","which","that"],1]
]},
{slug:'sentence-correction-exercises',source:['British Council — English grammar reference',bc+'english-grammar-reference'],guides,questions:[
 ["Yesterday, we ___ to the library.",["did not went","did not go","did not going"],1],
 ["There ___ two apples left in the bowl.",["is","be","are"],2],
 ["This is ___ of the two routes.",["the shorter","the more short","the most shorter"],0],
 ["Could you give me ___ about this course?",["an information","some information","some informations"],1],
 ["The children ___ playing outside right now.",["is","am","are"],2]
],extra:[
 ["My friends ___ arrive last night.",["did not","did not to","does not"],0],
 ["There ___ a new message on my phone.",["are","is","be"],1],
 ["Today is ___ than yesterday.",["more colder","coldest","colder"],2],
 ["I need ___ before making a decision.",["some advice","an advice","advices"],0],
 ["We ___ waiting for the bus now.",["am","are","is"],1]
]},
{slug:'conjunctions-quiz',source:['Cambridge Dictionary — Conjunctions: causes, reasons, results and purpose',cd+'conjunctions-causes-reasons-results-and-purpose'],guides,questions:[
 ["I wore a coat ___ it was cold outside.",["so","because","or"],1],
 ["The shop was closed, ___ we went home.",["because","although","so"],2],
 ["___ the path was steep, we reached the top.",["Although","So","And"],0],
 ["You can have tea ___ coffee. Choose just one.",["but","or","because"],1],
 ["I like the design, ___ the price is too high for me.",["or","because","but"],2]
],extra:[
 ["We stayed indoors ___ it was raining.",["because","so","or"],0],
 ["He missed the bus, ___ he walked to school.",["although","so","because"],1],
 ["___ it was late, the children were still awake.",["And","So","Although"],2],
 ["Would you prefer rice ___ pasta? Choose one.",["or","because","although"],0],
 ["The chair looks comfortable, ___ it is too large for the room.",["so","but","or"],1]
]}
];
// title | description | lesson | search aliases | notes for the five questions.
const copy={
en:[
'Subject–verb agreement quiz and exercises|Choose verb forms that agree with the subject, not with nearby nouns.|In the present simple, third-person singular subjects usually take a verb ending in -s; plural subjects take the base form. Identify the actual subject. Each is singular; scissors and subjects joined by and are normally plural.|subject verb agreement quiz;subject verb agreement exercises|Each is singular: has.~Keys is plural: are.~My sister is singular: takes.~Scissors is plural: are.~Leo and Nia form a plural subject: live.',
'Gerunds and infinitives exercises|Choose -ing or to + infinitive after common verbs.|Some verbs require an -ing complement (enjoy, avoid, finish); others require to + infinitive (decide, hope, offer). Learn the pattern with its verb, rather than translating it word for word.|gerunds and infinitives exercises;gerund and infinitive quiz|Enjoy takes -ing: solving.~Decide takes to + infinitive: to catch.~Avoid takes -ing: crossing.~Hope takes to + infinitive: to finish.~Finish takes -ing: cleaning.',
'Relative clauses exercises and quiz|Practise who, where, when, whose and which in context.|Who refers to people; where to places; when to times; whose marks possession. A non-defining clause adds information between commas and uses which for a thing, not that.|relative clauses exercises;relative clauses quiz|Who refers to the person.~Where refers to the place of the activity.~When refers to the day.~Whose links the artist to the paintings.~Use which, not that, in a non-defining clause about a thing.',
'English sentence correction exercises|Choose the correct form for five common grammar mistakes.|Check the verb after did, agreement with the noun, comparative forms, uncountable nouns and present continuous. Read the whole sentence; correct grammar depends on context.|sentence correction exercises;english sentence correction quiz|After did not, use base form go.~Two apples is plural: there are.~Use shorter, not more shorter.~Information is uncountable: some information.~Children is plural: are playing.',
'English conjunctions quiz and exercises|Connect ideas expressing reason, result, contrast or alternatives.|Because introduces a reason; so introduces a result. Although introduces a contrast in a subordinate clause, but joins contrasting ideas and or presents alternatives.|conjunctions quiz;conjunction exercises|Because introduces the reason for the coat.~So introduces the result.~Although introduces an unexpected contrast.~Or offers a choice between alternatives.~But connects a positive idea with a contrasting concern.'
],
fr:[
'Exercices d’accord sujet-verbe en anglais|Choisissez le verbe selon le véritable sujet.|Au présent simple, la troisième personne du singulier prend généralement -s. Repérez le sujet réel ; each est singulier, scissors et deux sujets reliés par and sont généralement pluriels.|exercices accord sujet verbe anglais;quiz accord sujet verbe anglais|Each est singulier : has.~Keys est pluriel : are.~My sister est singulier : takes.~Scissors est pluriel : are.~Leo and Nia est pluriel : live.',
'Exercices gérondif et infinitif en anglais|Choisissez -ing ou to + infinitif après les verbes.|Enjoy, avoid et finish prennent -ing ; decide, hope et offer prennent to + infinitif. Apprenez la construction de chaque verbe.|gérondif infinitif anglais exercices;gerund infinitive quiz|Enjoy + -ing : solving.~Decide + to : to catch.~Avoid + -ing : crossing.~Hope + to : to finish.~Finish + -ing : cleaning.',
'Exercices sur les relatives en anglais|Entraînez-vous avec who, where, when, whose et which.|Who désigne une personne, where un lieu, when un moment, whose la possession. Pour une chose dans une relative explicative entre virgules, utilisez which, pas that.|exercices relatives anglais;relative clauses exercices|Who désigne la personne.~Where désigne le lieu.~When désigne le jour.~Whose marque la possession.~Relative explicative : which, pas that.',
'Exercices de correction de phrases en anglais|Corrigez cinq erreurs grammaticales courantes.|Vérifiez la base verbale après did, l’accord, le comparatif, les noms indénombrables et le présent continu. Lisez toute la phrase.|correction phrases anglais exercices;quiz erreurs anglais|Après did not : go.~Two apples est pluriel : are.~Le comparatif est shorter.~Information est indénombrable : some information.~Children est pluriel : are playing.',
'Exercices sur les conjonctions anglaises|Reliez cause, conséquence, contraste et alternative.|Because introduit la cause, so la conséquence, although une concession, but un contraste et or un choix.|exercices conjonctions anglais;quiz conjonctions anglais|Because introduit la raison.~So introduit la conséquence.~Although introduit une concession.~Or propose une alternative.~But relie des idées contrastées.'
],
de:[
'Englisch Subjekt-Verb-Kongruenz: Übungen|Wähle die Form passend zum eigentlichen Subjekt.|Im Simple Present erhält die dritte Person Singular meist -s. Each ist Singular; scissors und Subjekte mit and sind meist Plural.|subject verb agreement übungen;subjekt verb kongruenz englisch|Each ist Singular: has.~Keys ist Plural: are.~My sister ist Singular: takes.~Scissors ist Plural: are.~Leo and Nia sind Plural: live.',
'Gerundium und Infinitiv Englisch Übungen|Wähle -ing oder to + Infinitiv nach Verben.|Enjoy, avoid und finish stehen mit -ing; decide, hope und offer mit to + Infinitiv. Lerne das Muster mit dem jeweiligen Verb.|gerund infinitiv englisch übungen;gerund infinitive test|Enjoy + -ing: solving.~Decide + to: to catch.~Avoid + -ing: crossing.~Hope + to: to finish.~Finish + -ing: cleaning.',
'Relativsätze Englisch Übungen und Quiz|Übe who, where, when, whose und which.|Who bezeichnet Menschen, where Orte, when Zeiten, whose Besitz. Ein nicht notwendiger Relativsatz über eine Sache wird durch Kommas abgetrennt und nimmt which, nicht that.|relativsätze englisch übungen;relative clauses quiz|Who bezieht sich auf die Person.~Where bezieht sich auf den Ort.~When bezieht sich auf den Tag.~Whose zeigt Besitz an.~Nicht notwendiger Relativsatz: which.',
'Englische Sätze korrigieren: Übungen|Korrigiere fünf typische Grammatikfehler.|Achte auf die Grundform nach did, Kongruenz, Komparativ, nicht zählbare Nomen und Present Progressive. Lies den ganzen Satz.|englische sätze korrigieren übungen;grammatik fehler englisch test|Nach did not: go.~Two apples ist Plural: are.~Der Komparativ lautet shorter.~Information ist nicht zählbar: some information.~Children ist Plural: are playing.',
'Konjunktionen Englisch Übungen und Quiz|Verbinde Gründe, Folgen, Gegensätze und Alternativen.|Because nennt den Grund, so die Folge, although eine Einräumung, but einen Gegensatz und or eine Alternative.|konjunktionen englisch übungen;conjunctions quiz|Because nennt den Grund.~So nennt die Folge.~Although zeigt eine Einräumung.~Or bietet eine Wahl.~But verbindet Gegensätze.'
],
es:[
'Concordancia sujeto-verbo en inglés: ejercicios|Elige la forma verbal según el verdadero sujeto.|En presente simple, la tercera persona singular suele llevar -s. Each es singular; scissors y los sujetos unidos por and suelen ser plurales.|subject verb agreement ejercicios;concordancia sujeto verbo inglés|Each es singular: has.~Keys es plural: are.~My sister es singular: takes.~Scissors es plural: are.~Leo and Nia es plural: live.',
'Gerundios e infinitivos en inglés: ejercicios|Elige -ing o to + infinitivo después de verbos.|Enjoy, avoid y finish llevan -ing; decide, hope y offer llevan to + infinitivo. Aprende el patrón de cada verbo.|gerund infinitive ejercicios;gerundios infinitivos inglés ejercicios|Enjoy + -ing: solving.~Decide + to: to catch.~Avoid + -ing: crossing.~Hope + to: to finish.~Finish + -ing: cleaning.',
'Relative clauses: ejercicios de oraciones relativas|Practica who, where, when, whose y which.|Who se refiere a personas, where a lugares, when a tiempo y whose a posesión. Una relativa explicativa entre comas sobre una cosa usa which, no that.|relative clauses ejercicios;oraciones relativas inglés ejercicios|Who se refiere a la persona.~Where se refiere al lugar.~When se refiere al día.~Whose indica posesión.~Relativa explicativa: which.',
'Ejercicios de corrección de oraciones en inglés|Corrige cinco errores gramaticales habituales.|Comprueba la forma base después de did, la concordancia, los comparativos, los nombres incontables y el presente continuo. Lee toda la frase.|corregir oraciones inglés ejercicios;sentence correction quiz|Después de did not: go.~Two apples es plural: are.~El comparativo es shorter.~Information es incontable: some information.~Children es plural: are playing.',
'Conjunciones en inglés: ejercicios y quiz|Relaciona causas, resultados, contrastes y alternativas.|Because introduce la causa, so el resultado, although una concesión, but un contraste y or una alternativa.|conjunctions ejercicios;conjunciones inglés ejercicios|Because introduce la causa.~So introduce el resultado.~Although introduce una concesión.~Or ofrece alternativas.~But une ideas en contraste.'
],
pt:[
'Concordância sujeito-verbo em inglês: exercícios|Escolha o verbo de acordo com o verdadeiro sujeito.|No presente simples, a terceira pessoa do singular costuma levar -s. Each é singular; scissors e sujeitos unidos por and normalmente são plurais.|exercícios concordância verbal inglês;subject verb agreement quiz|Each é singular: has.~Keys é plural: are.~My sister é singular: takes.~Scissors é plural: are.~Leo and Nia é plural: live.',
'Gerúndio e infinitivo em inglês: exercícios|Escolha -ing ou to + infinitivo depois de verbos.|Enjoy, avoid e finish pedem -ing; decide, hope e offer pedem to + infinitivo. Aprenda o padrão de cada verbo.|gerúndio infinitivo inglês exercícios;gerund infinitive quiz|Enjoy + -ing: solving.~Decide + to: to catch.~Avoid + -ing: crossing.~Hope + to: to finish.~Finish + -ing: cleaning.',
'Relative clauses: exercícios de orações relativas|Pratique who, where, when, whose e which.|Who indica pessoa, where lugar, when tempo e whose posse. Em oração explicativa entre vírgulas sobre um objeto, use which, não that.|relative clauses exercícios;orações relativas inglês exercícios|Who indica a pessoa.~Where indica o lugar.~When indica o dia.~Whose indica posse.~Oração explicativa: which.',
'Exercícios de correção de frases em inglês|Corrija cinco erros gramaticais frequentes.|Confira a forma base após did, concordância, comparativos, substantivos incontáveis e presente contínuo. Leia a frase inteira.|correção frases inglês exercícios;sentence correction quiz|Depois de did not: go.~Two apples é plural: are.~O comparativo é shorter.~Information é incontável: some information.~Children é plural: are playing.',
'Conjunções em inglês: exercícios e quiz|Conecte causa, resultado, contraste e alternativa.|Because introduz causa, so resultado, although concessão, but contraste e or alternativa.|conjunções inglês exercícios;conjunctions quiz|Because introduz a causa.~So introduz o resultado.~Although introduz concessão.~Or oferece alternativas.~But conecta ideias contrastantes.'
],
it:[
'Concordanza soggetto-verbo inglese: esercizi|Scegli il verbo concordandolo con il vero soggetto.|Nel presente semplice la terza persona singolare prende spesso -s. Each è singolare; scissors e soggetti uniti da and sono normalmente plurali.|esercizi concordanza soggetto verbo inglese;subject verb agreement quiz|Each è singolare: has.~Keys è plurale: are.~My sister è singolare: takes.~Scissors è plurale: are.~Leo and Nia è plurale: live.',
'Gerundio e infinito inglese: esercizi|Scegli -ing oppure to + infinito dopo i verbi.|Enjoy, avoid e finish vogliono -ing; decide, hope e offer vogliono to + infinito. Impara la costruzione di ciascun verbo.|gerundio infinito inglese esercizi;gerund infinitive quiz|Enjoy + -ing: solving.~Decide + to: to catch.~Avoid + -ing: crossing.~Hope + to: to finish.~Finish + -ing: cleaning.',
'Relative clauses: esercizi sulle frasi relative inglesi|Esercitati con who, where, when, whose e which.|Who indica persone, where luoghi, when tempo e whose possesso. Una relativa esplicativa tra virgole su una cosa usa which, non that.|relative clauses esercizi;frasi relative inglese esercizi|Who indica la persona.~Where indica il luogo.~When indica il giorno.~Whose indica possesso.~Relativa esplicativa: which.',
'Esercizi di correzione di frasi inglesi|Correggi cinque errori grammaticali comuni.|Controlla la forma base dopo did, la concordanza, i comparativi, i nomi non numerabili e il presente progressivo. Leggi l’intera frase.|correzione frasi inglese esercizi;sentence correction quiz|Dopo did not: go.~Two apples è plurale: are.~Il comparativo è shorter.~Information non è numerabile: some information.~Children è plurale: are playing.',
'Congiunzioni inglesi: esercizi e quiz|Collega causa, risultato, contrasto e alternative.|Because introduce la causa, so il risultato, although una concessione, but un contrasto e or un’alternativa.|congiunzioni inglese esercizi;conjunctions quiz|Because introduce la causa.~So introduce il risultato.~Although introduce una concessione.~Or propone un’alternativa.~But collega idee contrastanti.'
],
nl:[
'Engelse subject-verb agreement oefenen|Kies de werkwoordsvorm die bij het onderwerp past.|Bij de derde persoon enkelvoud komt vaak -s. Each is enkelvoud; scissors en onderwerpen met and zijn meestal meervoud.|subject verb agreement oefenen;onderwerp werkwoord engels|Each is enkelvoud: has.~Keys is meervoud: are.~My sister is enkelvoud: takes.~Scissors is meervoud: are.~Leo and Nia is meervoud: live.',
'Engels gerundium en infinitief oefenen|Kies -ing of to + infinitief na werkwoorden.|Enjoy, avoid en finish krijgen -ing; decide, hope en offer krijgen to + infinitief. Leer het patroon per werkwoord.|gerund infinitive oefenen;engels gerundium oefeningen|Enjoy + -ing: solving.~Decide + to: to catch.~Avoid + -ing: crossing.~Hope + to: to finish.~Finish + -ing: cleaning.',
'Engelse betrekkelijke bijzinnen oefenen|Oefen who, where, when, whose en which.|Who verwijst naar personen, where naar plaatsen, when naar tijd en whose naar bezit. Een uitbreidende bijzin over een ding tussen komma’s gebruikt which, niet that.|relative clauses oefenen;betrekkelijke bijzinnen engels|Who verwijst naar de persoon.~Where verwijst naar de plaats.~When verwijst naar de dag.~Whose geeft bezit aan.~Uitbreidende bijzin: which.',
'Engelse zinnen corrigeren: oefeningen|Verbeter vijf veelvoorkomende grammaticale fouten.|Controleer de basisvorm na did, congruentie, de vergrotende trap, ontelbare namen en de present continuous. Lees de hele zin.|engelse zinnen corrigeren;sentence correction quiz|Na did not: go.~Two apples is meervoud: are.~De vergrotende trap is shorter.~Information is ontelbaar: some information.~Children is meervoud: are playing.',
'Engelse voegwoorden oefenen|Verbind redenen, gevolgen, tegenstellingen en keuzes.|Because geeft een reden, so een gevolg, although een toegeving, but een tegenstelling en or een alternatief aan.|engelse voegwoorden oefenen;conjunctions quiz|Because geeft de reden.~So geeft het gevolg.~Although geeft een toegeving aan.~Or biedt een keuze.~But verbindt tegengestelde ideeën.'
],
hi:[
'Subject–verb agreement क्विज़ और अभ्यास|कर्ता के अनुसार सही क्रिया चुनें।|Present simple में third person singular की क्रिया में अक्सर -s लगता है। Each एकवचन है; scissors और and से जुड़े दो अलग कर्ता आम तौर पर बहुवचन हैं।|subject verb agreement exercises;कर्ता क्रिया अन्वय अभ्यास|Each एकवचन है: has।~Keys बहुवचन है: are।~My sister एकवचन है: takes।~Scissors बहुवचन है: are।~Leo and Nia बहुवचन हैं: live।',
'Gerunds और infinitives के अभ्यास|क्रिया के बाद -ing या to + infinitive चुनें।|Enjoy, avoid और finish के बाद -ing; decide, hope और offer के बाद to + infinitive आता है। हर क्रिया का पैटर्न सीखें।|gerunds and infinitives exercises;gerund infinitive quiz|Enjoy + -ing: solving।~Decide + to: to catch।~Avoid + -ing: crossing।~Hope + to: to finish।~Finish + -ing: cleaning।',
'Relative clauses क्विज़ और अभ्यास|Who, where, when, whose और which का अभ्यास करें।|Who व्यक्ति, where स्थान, when समय और whose संबंध या स्वामित्व बताता है। वस्तु के बारे में अतिरिक्त जानकारी वाली comma clause में which, न कि that प्रयोग करें।|relative clauses exercises;रिलेटिव क्लॉज अभ्यास|Who व्यक्ति के लिए है।~Where स्थान के लिए है।~When दिन के लिए है।~Whose स्वामित्व बताता है।~अतिरिक्त जानकारी: which।',
'अंग्रेज़ी वाक्य सुधार के अभ्यास|पाँच सामान्य व्याकरण गलतियाँ सुधारें।|Did के बाद मूल क्रिया, agreement, comparative, uncountable noun और present continuous जाँचें। पूरा वाक्य पढ़ें।|sentence correction exercises;वाक्य सुधार अभ्यास|Did not के बाद go।~Two apples बहुवचन: are।~Comparative: shorter।~Information अगणनीय है: some information।~Children बहुवचन: are playing।',
'अंग्रेज़ी conjunctions क्विज़|कारण, परिणाम, विरोध और विकल्प जोड़ें।|Because कारण, so परिणाम, although रियायत या विरोध, but विरोध और or विकल्प दर्शाता है।|conjunctions exercises;conjunctions quiz|Because कारण बताता है।~So परिणाम बताता है।~Although अप्रत्याशित विरोध बताता है।~Or विकल्प देता है।~But विरोध जोड़ता है।'
],
id:[
'Latihan subject–verb agreement bahasa Inggris|Pilih bentuk kata kerja sesuai subjeknya.|Dalam simple present, subjek orang ketiga tunggal biasanya memakai -s. Each tunggal; scissors dan subjek yang dihubungkan and biasanya jamak.|latihan subject verb agreement;soal subject verb agreement|Each tunggal: has.~Keys jamak: are.~My sister tunggal: takes.~Scissors jamak: are.~Leo and Nia jamak: live.',
'Latihan gerund dan infinitive bahasa Inggris|Pilih -ing atau to + infinitive setelah verba.|Enjoy, avoid dan finish diikuti -ing; decide, hope dan offer diikuti to + infinitive. Pelajari pola tiap verba.|latihan gerund infinitive;soal gerund infinitive|Enjoy + -ing: solving.~Decide + to: to catch.~Avoid + -ing: crossing.~Hope + to: to finish.~Finish + -ing: cleaning.',
'Latihan relative clauses bahasa Inggris|Latih who, where, when, whose dan which.|Who untuk orang, where untuk tempat, when untuk waktu, whose untuk kepemilikan. Klausa tambahan tentang benda dengan koma memakai which, bukan that.|latihan relative clause;soal relative clauses|Who merujuk orang.~Where merujuk tempat.~When merujuk hari.~Whose menunjukkan kepemilikan.~Klausa tambahan: which.',
'Latihan koreksi kalimat bahasa Inggris|Perbaiki lima kesalahan tata bahasa umum.|Periksa bentuk dasar setelah did, agreement, comparative, kata benda tak terhitung dan present continuous. Baca seluruh kalimat.|latihan koreksi kalimat bahasa inggris;sentence correction quiz|Setelah did not: go.~Two apples jamak: are.~Comparative: shorter.~Information tak terhitung: some information.~Children jamak: are playing.',
'Latihan dan kuis conjunction bahasa Inggris|Hubungkan alasan, hasil, pertentangan dan pilihan.|Because menunjukkan alasan, so hasil, although konsesi, but pertentangan, dan or pilihan.|latihan conjunction bahasa inggris;soal conjunction|Because menunjukkan alasan.~So menunjukkan hasil.~Although menunjukkan konsesi.~Or menawarkan pilihan.~But menghubungkan ide yang bertentangan.'
],
tr:[
'İngilizce özne-fiil uyumu alıştırmaları|Fiili gerçek özneye göre seç.|Geniş zamanda üçüncü tekil kişi genelde -s alır. Each tekildir; scissors ve and ile bağlı ayrı özneler genelde çoğuldur.|subject verb agreement alıştırmaları;özne fiil uyumu ingilizce|Each tekil: has.~Keys çoğul: are.~My sister tekil: takes.~Scissors çoğul: are.~Leo and Nia çoğul: live.',
'İngilizce gerund ve infinitive alıştırmaları|Fiillerden sonra -ing veya to + mastar seç.|Enjoy, avoid ve finish -ing; decide, hope ve offer to + mastar alır. Her fiilin kalıbını öğren.|gerund infinitive alıştırmaları;gerund infinitive test|Enjoy + -ing: solving.~Decide + to: to catch.~Avoid + -ing: crossing.~Hope + to: to finish.~Finish + -ing: cleaning.',
'İngilizce relative clauses alıştırmaları|Who, where, when, whose ve which kullanımını çalış.|Who kişiyi, where yeri, when zamanı, whose sahipliği belirtir. Bir nesne hakkında virgülle ek bilgi veren cümlede which kullanılır, that değil.|relative clauses alıştırmaları;relative clause test|Who kişiyi belirtir.~Where yeri belirtir.~When günü belirtir.~Whose sahipliği belirtir.~Ek bilgi: which.',
'İngilizce cümle düzeltme alıştırmaları|Beş yaygın dil bilgisi hatasını düzelt.|Did sonrası yalın fiili, uyumu, karşılaştırmayı, sayılamayan isimleri ve şimdiki zamanı kontrol et. Cümlenin tamamını oku.|ingilizce cümle düzeltme alıştırmaları;sentence correction test|Did not sonrası go.~Two apples çoğul: are.~Karşılaştırma: shorter.~Information sayılamaz: some information.~Children çoğul: are playing.',
'İngilizce bağlaçlar alıştırmaları|Neden, sonuç, karşıtlık ve seçenekleri bağla.|Because neden, so sonuç, although ödünleme, but karşıtlık ve or seçenek belirtir.|ingilizce bağlaçlar test;conjunctions alıştırmaları|Because nedeni belirtir.~So sonucu belirtir.~Although beklenmeyen karşıtlığı belirtir.~Or seçenek sunar.~But karşıt fikirleri bağlar.'
],
ar:[
'تمارين توافق الفاعل والفعل في الإنجليزية|اختر صيغة الفعل الموافقة للفاعل الحقيقي.|في المضارع البسيط تأخذ صيغة الغائب المفرد عادة -s. Each مفرد؛ scissors والفاعلان المرتبطان بـ and جمع عادة.|تمارين توافق الفاعل والفعل;subject verb agreement quiz|Each مفرد: has.~Keys جمع: are.~My sister مفرد: takes.~Scissors جمع: are.~Leo and Nia جمع: live.',
'تمارين gerund وinfinitive في الإنجليزية|اختر صيغة -ing أو to مع المصدر بعد الأفعال.|تتبع enjoy وavoid وfinish صيغة -ing؛ وتتبع decide وhope وoffer صيغة to مع المصدر. تعلم نمط كل فعل.|تمارين gerund infinitive;اختبار المصدر بالانجليزي|Enjoy + -ing: solving.~Decide + to: to catch.~Avoid + -ing: crossing.~Hope + to: to finish.~Finish + -ing: cleaning.',
'تمارين الجمل الموصولة في الإنجليزية|تدرب على who وwhere وwhen وwhose وwhich.|Who للأشخاص وwhere للمكان وwhen للوقت وwhose للملكية. الجملة الإضافية بين فاصلتين عن شيء تستخدم which لا that.|تمارين relative clauses;اختبار الجمل الموصولة|Who للشخص.~Where للمكان.~When لليوم.~Whose تدل على الملكية.~جملة إضافية: which.',
'تمارين تصحيح الجمل الإنجليزية|صحح خمسة أخطاء نحوية شائعة.|تحقق من المصدر بعد did والتوافق والمقارنة والأسماء غير المعدودة والمضارع المستمر. اقرأ الجملة كاملة.|تمارين تصحيح الجمل الانجليزية;sentence correction quiz|بعد did not نستخدم go.~Two apples جمع: are.~المقارنة: shorter.~Information غير معدود: some information.~Children جمع: are playing.',
'تمارين أدوات الربط الإنجليزية|اربط السبب والنتيجة والتعارض والبدائل.|Because للسبب وso للنتيجة وalthough للتنازل وbut للتعارض وor للبدائل.|تمارين أدوات الربط بالانجليزي;conjunctions quiz|Because تقدم السبب.~So تقدم النتيجة.~Although تقدم تعارضاً غير متوقع.~Or تقدم خياراً.~But تربط فكرتين متعارضتين.'
],
ja:[
'英語の主語と動詞の一致 練習問題|実際の主語に合う動詞を選びます。|現在形の三人称単数には通常-sが付きます。Eachは単数、scissorsやandで結ぶ別々の主語は通常複数です。|英語 主語 動詞 一致 練習問題;主語と動詞の一致 クイズ|Eachは単数：has。~Keysは複数：are。~My sisterは単数：takes。~Scissorsは複数：are。~Leo and Niaは複数：live。',
'英語の動名詞と不定詞 練習問題|動詞の後に-ingまたはto不定詞を選びます。|Enjoy、avoid、finishには-ing、decide、hope、offerにはto不定詞が続きます。動詞ごとに型を覚えましょう。|動名詞 不定詞 練習問題;英語 動名詞 クイズ|Enjoy + -ing：solving。~Decide + to：to catch。~Avoid + -ing：crossing。~Hope + to：to finish。~Finish + -ing：cleaning。',
'英語の関係詞 練習問題とクイズ|Who、where、when、whose、whichを練習します。|Whoは人、whereは場所、whenは時、whoseは所有を表します。物についてコンマで補足する非制限用法ではwhichを使い、thatは使いません。|英語 関係代名詞 練習問題;関係詞 クイズ|Whoは人を指す。~Whereは場所を指す。~Whenは日を指す。~Whoseは所有を表す。~非制限用法ではwhich。',
'英文の誤り訂正 練習問題|よくある五つの文法ミスを直します。|Didの後の原形、主語との一致、比較級、不可算名詞、現在進行形を確認します。文全体を読みましょう。|英文 誤り訂正 練習問題;英文法 間違い クイズ|Did notの後はgo。~Two applesは複数：are。~比較級：shorter。~Informationは不可算：some information。~Childrenは複数：are playing。',
'英語の接続詞 練習問題|理由、結果、対比、選択肢を結びます。|Becauseは理由、soは結果、althoughは譲歩、butは対比、orは選択肢を表します。|英語 接続詞 練習問題;接続詞 クイズ|Becauseは理由を示す。~Soは結果を示す。~Althoughは譲歩を示す。~Orは選択肢を示す。~Butは対比を示す。'
],
zh:[
'英语主谓一致练习与测验|根据真正的主语选择动词形式。|一般现在时第三人称单数通常加-s。Each为单数；scissors及由and连接的不同主语通常为复数。|英语主谓一致练习;英文主動詞一致練習|Each为单数：has。~Keys为复数：are。~My sister为单数：takes。~Scissors为复数：are。~Leo and Nia为复数：live。',
'英语动名词和不定式练习|选择动词后接-ing或to加不定式。|Enjoy、avoid、finish后接-ing；decide、hope、offer后接to加不定式。学习每个动词的搭配。|英语动名词不定式练习;英文動名詞不定詞練習|Enjoy + -ing：solving。~Decide + to：to catch。~Avoid + -ing：crossing。~Hope + to：to finish。~Finish + -ing：cleaning。',
'英语定语从句练习与测验|练习who、where、when、whose和which。|Who指人，where指地点，when指时间，whose表示所属。用逗号隔开的非限制性从句描述事物时用which，不用that。|英语定语从句练习;英文關係子句練習|Who指人。~Where指地点。~When指日期。~Whose表示所属。~非限制性从句用which。',
'英语句子改错练习|纠正常见的五种语法错误。|检查did后的动词原形、主谓一致、比较级、不可数名词和现在进行时。阅读完整句子。|英语句子改错练习;英文文法改錯|Did not后用go。~Two apples为复数：are。~比较级：shorter。~Information不可数：some information。~Children为复数：are playing。',
'英语连词练习与测验|连接原因、结果、转折和选择。|Because表示原因，so表示结果，although表示让步，but表示转折，or表示选择。|英语连词练习;英文連接詞測驗|Because引出原因。~So引出结果。~Although引出让步。~Or提供选择。~But连接转折关系。'
],
ru:[
'Согласование подлежащего и сказуемого: упражнения|Выберите форму глагола по настоящему подлежащему.|В Present Simple третье лицо единственного числа обычно принимает -s. Each — единственное число; scissors и отдельные подлежащие с and обычно множественное.|согласование подлежащего сказуемого английский упражнения;subject verb agreement тест|Each — единственное: has.~Keys — множественное: are.~My sister — единственное: takes.~Scissors — множественное: are.~Leo and Nia — множественное: live.',
'Герундий и инфинитив в английском: упражнения|Выберите -ing или to + инфинитив после глаголов.|Enjoy, avoid и finish требуют -ing; decide, hope и offer — to + инфинитив. Учите модель каждого глагола.|герундий инфинитив английский упражнения;gerund infinitive тест|Enjoy + -ing: solving.~Decide + to: to catch.~Avoid + -ing: crossing.~Hope + to: to finish.~Finish + -ing: cleaning.',
'Относительные придаточные английского: упражнения|Тренируйте who, where, when, whose и which.|Who относится к людям, where к месту, when ко времени, whose выражает принадлежность. В уточняющем придаточном о предмете между запятыми используйте which, не that.|relative clauses упражнения;относительные придаточные английский упражнения|Who относится к человеку.~Where относится к месту.~When относится ко дню.~Whose выражает принадлежность.~Уточняющее придаточное: which.',
'Исправление английских предложений: упражнения|Исправьте пять распространённых грамматических ошибок.|Проверяйте начальную форму после did, согласование, сравнительную степень, неисчисляемые существительные и Present Continuous. Читайте предложение целиком.|исправление ошибок английский упражнения;sentence correction тест|После did not: go.~Two apples — множественное: are.~Сравнительная степень: shorter.~Information неисчисляемое: some information.~Children — множественное: are playing.',
'Союзы в английском: упражнения и тест|Связывайте причины, результаты, контрасты и варианты.|Because вводит причину, so — следствие, although — уступку, but — противопоставление, or — выбор.|союзы английский упражнения;conjunctions тест|Because вводит причину.~So вводит следствие.~Although вводит уступку.~Or предлагает выбор.~But соединяет противоположные идеи.'
],
ko:[
'영어 주어 동사 일치 연습 문제|실제 주어에 맞는 동사 형태를 고르세요.|현재형 3인칭 단수는 보통 -s를 붙입니다. Each는 단수이며 scissors와 and로 연결된 별개의 주어는 보통 복수입니다.|영어 주어 동사 일치 문제;수일치 퀴즈|Each는 단수: has.~Keys는 복수: are.~My sister는 단수: takes.~Scissors는 복수: are.~Leo and Nia는 복수: live.',
'영어 동명사와 부정사 연습 문제|동사 뒤에 -ing 또는 to부정사를 고르세요.|Enjoy, avoid, finish 뒤에는 -ing가, decide, hope, offer 뒤에는 to부정사가 옵니다. 동사마다 패턴을 익히세요.|영어 동명사 부정사 문제;동명사 부정사 퀴즈|Enjoy + -ing: solving.~Decide + to: to catch.~Avoid + -ing: crossing.~Hope + to: to finish.~Finish + -ing: cleaning.',
'영어 관계사 연습 문제|Who, where, when, whose, which를 연습하세요.|Who는 사람, where는 장소, when은 시간, whose는 소유를 나타냅니다. 사물에 대해 쉼표로 추가 정보를 주는 절에는 which를 쓰고 that은 쓰지 않습니다.|영어 관계대명사 문제;관계사 퀴즈|Who는 사람을 가리킵니다.~Where는 장소를 가리킵니다.~When은 날짜를 가리킵니다.~Whose는 소유를 나타냅니다.~계속적 용법: which.',
'영어 문장 오류 수정 연습|흔한 문법 오류 다섯 가지를 고치세요.|Did 뒤 동사원형, 수일치, 비교급, 불가산 명사, 현재진행형을 확인하세요. 문장 전체를 읽으세요.|영어 문장 오류 수정 문제;영어 문법 오류 퀴즈|Did not 뒤에는 go.~Two apples는 복수: are.~비교급: shorter.~Information은 불가산: some information.~Children은 복수: are playing.',
'영어 접속사 연습 문제와 퀴즈|이유, 결과, 대조, 선택을 연결하세요.|Because는 이유, so는 결과, although는 양보, but은 대조, or는 선택을 나타냅니다.|영어 접속사 문제;접속사 퀴즈|Because는 이유를 나타냅니다.~So는 결과를 나타냅니다.~Although는 양보를 나타냅니다.~Or는 선택을 제공합니다.~But은 대조되는 내용을 연결합니다.'
],
fi:[
'Englannin subjektin ja verbin kongruenssi|Valitse verbimuoto todellisen subjektin perusteella.|Preesensin yksikön kolmas persoona saa yleensä -s-päätteen. Each on yksikkö; scissors ja and-sanalla liitetyt eri subjektit ovat yleensä monikossa.|englannin subjektin verbin kongruenssi harjoituksia;subject verb agreement testi|Each on yksikkö: has.~Keys on monikko: are.~My sister on yksikkö: takes.~Scissors on monikko: are.~Leo and Nia on monikko: live.',
'Englannin gerundi ja infinitiivi – harjoituksia|Valitse -ing tai to-infinitiivi verbin jälkeen.|Enjoy, avoid ja finish saavat -ing-muodon; decide, hope ja offer to-infinitiivin. Opettele kunkin verbin rakenne.|englannin gerundi infinitiivi harjoituksia;gerund infinitive testi|Enjoy + -ing: solving.~Decide + to: to catch.~Avoid + -ing: crossing.~Hope + to: to finish.~Finish + -ing: cleaning.',
'Englannin relatiivilauseet – harjoituksia|Harjoittele who, where, when, whose ja which.|Who viittaa ihmisiin, where paikkaan, when aikaan ja whose omistukseen. Pilkuilla erotettu lisätietoa antava lause esineestä käyttää which, ei that.|englannin relatiivilauseet harjoituksia;relative clauses testi|Who viittaa henkilöön.~Where viittaa paikkaan.~When viittaa päivään.~Whose kertoo omistuksesta.~Lisätietoa antava lause: which.',
'Englannin lauseiden korjausharjoituksia|Korjaa viisi tavallista kielioppivirhettä.|Tarkista did-verbin jälkeinen perusmuoto, kongruenssi, komparatiivi, ei-laskettavat substantiivit ja kestopreesens. Lue koko lause.|englannin lauseiden korjaus harjoituksia;sentence correction testi|Did not jälkeen go.~Two apples on monikko: are.~Komparatiivi: shorter.~Information ei ole laskettava: some information.~Children on monikko: are playing.',
'Englannin konjunktiot – harjoituksia|Yhdistä syy, seuraus, vastakohta ja vaihtoehto.|Because kertoo syyn, so seurauksen, although myönnytyksen, but vastakohdan ja or vaihtoehdon.|englannin konjunktiot harjoituksia;conjunctions testi|Because kertoo syyn.~So kertoo seurauksen.~Although kertoo myönnytyksen.~Or tarjoaa vaihtoehdon.~But yhdistää vastakkaisia ajatuksia.'
],
fil:[
'Subject–verb agreement quiz at exercises|Piliin ang pandiwa na tugma sa tunay na subject.|Sa simple present, karaniwang may -s ang third-person singular. Each ay singular; scissors at magkahiwalay na subject na pinagdugtong ng and ay karaniwang plural.|subject verb agreement quiz;subject verb agreement exercises|Each ay singular: has.~Keys ay plural: are.~My sister ay singular: takes.~Scissors ay plural: are.~Leo and Nia ay plural: live.',
'Gerunds at infinitives exercises|Piliin ang -ing o to + infinitive pagkatapos ng verb.|Enjoy, avoid at finish ay may -ing; decide, hope at offer ay may to + infinitive. Alamin ang pattern ng bawat verb.|gerunds and infinitives exercises;gerund infinitive quiz|Enjoy + -ing: solving.~Decide + to: to catch.~Avoid + -ing: crossing.~Hope + to: to finish.~Finish + -ing: cleaning.',
'Relative clauses quiz at exercises|Sanayin ang who, where, when, whose at which.|Who para sa tao, where para sa lugar, when para sa oras at whose para sa pagmamay-ari. Sa non-defining clause tungkol sa bagay na may comma, which ang gamitin, hindi that.|relative clauses exercises;relative clauses quiz|Who ay tumutukoy sa tao.~Where ay tumutukoy sa lugar.~When ay tumutukoy sa araw.~Whose ay pagmamay-ari.~Non-defining clause: which.',
'English sentence correction exercises|Ayusin ang limang karaniwang grammar mistake.|Tingnan ang base form pagkatapos ng did, agreement, comparative, uncountable noun at present continuous. Basahin ang buong pangungusap.|sentence correction exercises;sentence correction quiz|Pagkatapos ng did not: go.~Two apples ay plural: are.~Comparative: shorter.~Information ay uncountable: some information.~Children ay plural: are playing.',
'Conjunctions quiz at exercises|Iugnay ang dahilan, resulta, contrast at mga pagpipilian.|Because ay dahilan, so ay resulta, although ay concession, but ay contrast at or ay pagpipilian.|conjunctions exercises;conjunctions quiz|Because ay dahilan.~So ay resulta.~Although ay concession.~Or ay pagpipilian.~But ay nag-uugnay ng magkasalungat na ideya.'
]
};
const testCopy={
en:['English grammar test: 20-question self-assessment','Review 20 questions across grammar topics and check your answers.','This is a mixed grammar practice test, not an accredited proficiency or placement exam. Use your score and missed-question review to identify topics to practise next.','english grammar test;english grammar proficiency test;english grammar self assessment'],
fr:['Test de grammaire anglaise : 20 questions','Révisez 20 questions de grammaire et vérifiez vos réponses.','Ce test de révision n’est pas un examen de niveau certifié. Utilisez vos réponses et erreurs pour choisir les sujets à réviser.','test grammaire anglais;test grammaire anglaise'],
de:['Englisch Grammatiktest: 20 Fragen','Überprüfe dein Wissen mit 20 Grammatikfragen.','Dies ist ein Übungstest, keine anerkannte Einstufungsprüfung. Nutze deine Ergebnisse und Fehler zur weiteren Übung.','englisch grammatik test;englisch grammatiktest'],
es:['Test de gramática inglesa: 20 preguntas','Repasa 20 preguntas y revisa tus respuestas.','Es una prueba de práctica, no un examen acreditado de nivel. Usa tu resultado y tus errores para orientar el estudio.','test gramática inglés;test gramatica inglesa'],
pt:['Teste de gramática inglesa: 20 questões','Revise 20 questões e confira suas respostas.','Este é um teste de prática, não um exame de proficiência certificado. Use os resultados e erros para orientar o estudo.','teste gramática inglês;teste gramática inglesa'],
it:['Test di grammatica inglese: 20 domande','Ripassa 20 domande e controlla le risposte.','È un test di pratica, non un esame di livello certificato. Usa il punteggio e gli errori per scegliere cosa ripassare.','test grammatica inglese;quiz grammatica inglese'],
nl:['Engelse grammaticatest: 20 vragen','Herhaal 20 grammaticavragen en controleer je antwoorden.','Dit is een oefentoets, geen erkende niveautest. Gebruik de score en fouten om vervolgonderwerpen te kiezen.','engels grammatica test;engelse grammaticatest'],
hi:['अंग्रेज़ी व्याकरण टेस्ट: 20 सवाल','20 व्याकरण सवाल हल करके अपने उत्तर जाँचें।','यह मिश्रित अभ्यास टेस्ट है, प्रमाणित proficiency या placement परीक्षा नहीं। अपने स्कोर और गलतियों से आगे के अभ्यास का विषय चुनें।','english grammar test;अंग्रेज़ी व्याकरण टेस्ट'],
id:['Tes grammar bahasa Inggris: 20 soal','Kerjakan 20 soal grammar dan periksa jawabanmu.','Ini tes latihan, bukan ujian kemahiran atau penempatan terakreditasi. Gunakan hasil dan kesalahan untuk memilih materi berikutnya.','tes grammar bahasa inggris;english grammar test'],
tr:['İngilizce gramer testi: 20 soru','20 gramer sorusu çöz ve cevaplarını kontrol et.','Bu bir pratik testidir, akredite yeterlilik veya seviye sınavı değildir. Sonuç ve hatalarla çalışacağın konuları belirle.','ingilizce gramer testi 20 soru;english grammar test'],
ar:['اختبار قواعد الإنجليزية: 20 سؤالاً','راجع 20 سؤالاً وتحقق من إجاباتك.','هذا اختبار تدريبي وليس امتحان مستوى أو كفاءة معتمداً. استخدم نتيجتك ومراجعة الأخطاء لاختيار موضوعات التدريب التالية.','اختبار قواعد اللغة الإنجليزية;اختبار قواعد الإنجليزية 20 سؤال'],
ja:['英文法テスト：20問で自己チェック','20問の文法問題で理解度を確認します。','練習用のテストであり、認定された能力・レベル判定試験ではありません。得点と間違えた問題から次の学習項目を選びましょう。','英文法 テスト;英文法 20問'],
zh:['英语语法测试：20题自我检查','完成20道语法题并核对答案。','这是综合练习，不是经过认证的能力或分级考试。根据得分和错题选择下一步练习内容。','英语语法测试;英文文法測驗'],
ru:['Тест по английской грамматике: 20 вопросов','Ответьте на 20 вопросов и проверьте свои ответы.','Это тренировочный тест, не сертифицированный экзамен на уровень. Используйте результат и ошибки для выбора следующих тем.','тест по грамматике английского;тест английская грамматика'],
ko:['영어 문법 테스트: 20문항 자기 점검','문법 20문제를 풀고 정답을 확인하세요.','연습용 종합 테스트이며 공인 능력·레벨 평가 시험이 아닙니다. 점수와 오답을 활용해 다음 학습 주제를 고르세요.','영어 문법 테스트;영어 문법 20문제'],
fi:['Englannin kielioppitesti: 20 kysymystä','Ratkaise 20 kielioppikysymystä ja tarkista vastaukset.','Tämä on harjoitustesti, ei hyväksytty taito- tai tasokoe. Valitse tulosten ja virheiden avulla seuraavat harjoitusaiheet.','englannin kielioppitesti;englannin kielioppi testi'],
fil:['English grammar test: 20 tanong','Sagutin ang 20 grammar questions at suriin ang sagot.','Practice test ito, hindi accredited proficiency o placement exam. Gamitin ang score at maling sagot upang pumili ng susunod na paksa.','english grammar test;english grammar proficiency test']
};
const question=([sentence,options,correct],note)=>({sentence,options,correct,answer:sentence.replace('___',options[correct]),note});
export function syntaxTopics(l){
 return topics.map((t,i)=>{
  const [title,desc,lesson,aliases,feedback]=copy[l][i].split('|'),notes=feedback.split('~');
  if(notes.length!==5)throw Error(l+' '+t.slug+' feedback');
  return {slug:t.slug,title,desc,lesson,aliases:aliases.split(';'),questions:t.questions.map((q,j)=>question(q,notes[j])),guides:t.guides,source:t.source};
 });
}
export function mixedGrammarTest(l,focused){
 const [title,desc,lesson,aliases]=testCopy[l];
 if(focused.length!==17)throw Error('Expected 17 topic quizzes');
 // One item from every topic and three further items from the syntax cluster.
 const questions=focused.map((t,i)=>t.questions[i%5]);
 for(const [i,j] of [[12,0],[13,2],[14,1]])questions.push(focused[i].questions[j]);
 if(new Set(questions.map(q=>q.sentence)).size!==20)throw Error('Mixed test question duplication');
 return {slug:'english-grammar-test',title,desc,lesson,aliases:aliases.split(';'),questions,guides,source:['British Council — English grammar reference',bc+'english-grammar-reference']};
}
export function syntaxWorksheets(l){
 const localized=syntaxTopics(l),extras=topics.map(t=>t.extra.map(q=>question(q)));
 return [...localized.map((t,i)=>({title:t.title,slug:t.slug,questions:[...t.questions,...extras[i]]})),
 {title:testCopy[l][0].replace(/20[^:：]*$/,'').trim().replace(/[:：]$/,'').trim() || testCopy[l][0],slug:'english-grammar-test',questions:extras.flatMap(q=>q.slice(2,4))}];
}
