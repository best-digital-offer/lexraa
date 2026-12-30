// Original editorial introductions and answers; all are rendered as readable HTML.
// The six core questions are localized independently. English has a larger reference FAQ.
const coreLinks=['dictionary','tools/slang-decoder','tools/grammar-practice','tools/picker-wheel','privacy','contact'];
const pack=(title,search,empty,learnTitle,intro,steps,rows)=>({title,search,empty,learnTitle,intro,steps,faq:rows.map(([q,a],i)=>({q,a,slug:coreLinks[i]}))});
export const homeValue={
en:pack('Frequently asked questions','Search questions and answers','No matching questions. Try “grammar”, “slang”, “privacy” or another topic.','How to work out what a message means','A short message may be easy to read but hard to interpret. Lexraa combines definitions, original examples and interactive practice so you can understand the meaning and decide whether that expression fits your own conversation.',[
['Start with the words','Look up an unfamiliar abbreviation or phrase. For example, “BRB” means “be right back”, while “FYI” introduces information the reader may find useful. A definition is the starting point, not the entire conversation.'],
['Check the situation','Compare the example with your own situation. “DM me” normally means send a private message; “DM” in a gaming discussion could have a different meaning. Read the surrounding sentence before choosing an interpretation.'],
['Put it into practice','Try writing a separate sentence in your own words. For everyday English, choose a grammar exercise or a vocabulary quiz, read the explanation, and retry the questions you missed.']
],[
['What is Lexraa and how do I use it?','Lexraa is an independent language reference for internet slang, texting abbreviations, English words, everyday expressions and interactive learning tools. Type a word or phrase into the dictionary search, open the matching entry, and read the example and usage note.'],
['Can I decode an entire text message?','The slang decoder identifies familiar abbreviations in the text you enter and shows possible meanings. It does not translate every sentence, infer someone’s intentions or guarantee the correct interpretation. Read the results alongside the original context.'],
['How can I improve my English grammar for free?','Start with one topic, such as articles, tenses, prepositions or subject–verb agreement. Answer the interactive questions, read why each answer is right, and repeat missed questions. Write your own sentence to check that you can apply the rule.'],
['What is a random picker wheel used for?','The picker wheel selects one item from a list of names or options. Teachers can choose a discussion participant; groups can choose an activity. Add only choices you are comfortable entering and review the list before spinning.'],
['Are my searches and pasted text private?','Text utilities process their input in your browser; the site has no account or database for storing submitted tool text. Search terms entered through the main search may appear in the page URL, and hosting and configured website tags can process browsing information. Avoid submitting confidential text.'],
['How can I suggest a correction or new meaning?','Use the contact page and public issue tracker. Share the entry URL, the expression and a brief explanation of the suspected error. If you include an example, write an anonymous one rather than sharing a real private message.']
]),
fr:pack('Questions fréquentes','Rechercher dans les questions et réponses','Aucune question ne correspond.','Comment comprendre un message','Une abréviation peut changer de sens selon la conversation. Comparez la définition, les exemples et le registre avant de répondre.',[
['Chercher le terme','Recherchez le mot ou le sigle que vous ne connaissez pas. BRB signifie généralement « je reviens tout de suite ».'],
['Observer le contexte','Le sens d’un message de travail peut différer de celui d’un échange entre amis.'],
['S’entraîner','Écrivez une phrase personnelle, puis testez votre grammaire avec des exercices.']
],[
['À quoi sert Lexraa ?','C’est un dictionnaire de langage numérique, de vocabulaire anglais et d’expressions courantes, avec des exemples et des outils d’apprentissage.'],
['Peut-on décoder un message entier ?','Le décodeur repère les abréviations connues et présente leurs sens possibles. Il ne garantit pas l’intention de l’auteur.'],
['Comment pratiquer la grammaire anglaise gratuitement ?','Choisissez un thème, répondez aux exercices, lisez les explications et reprenez les erreurs.'],
['Comment fonctionne la roue de tirage au sort ?','Saisissez les noms ou les choix, vérifiez la liste, puis lancez la roue pour sélectionner un élément.'],
['Mes textes sont-ils enregistrés ?','Les outils traitent le texte dans le navigateur. Les recherches peuvent apparaître dans l’URL et les services du site peuvent traiter des données de navigation. Évitez les données privées.'],
['Comment signaler une erreur ?','Utilisez la page de contact et indiquez l’adresse de la définition à corriger, sans divulguer de message privé.']
]),
de:pack('Häufig gestellte Fragen','Fragen und Antworten durchsuchen','Keine passende Frage gefunden.','So verstehst du eine Nachricht','Abkürzungen können je nach Gespräch unterschiedliche Bedeutungen haben. Definition, Beispiel und Tonfall helfen dir, eine Nachricht einzuordnen.',[
['Begriff nachschlagen','Suche nach dem unbekannten Wort. BRB steht häufig für „be right back“.'],
['Zusammenhang prüfen','Vergleiche die Beispiele mit dem Gespräch. Berufliche Nachrichten haben einen anderen Ton als Chats unter Freunden.'],
['Selbst üben','Formuliere einen neuen Satz und nutze die Grammatikübungen zum Wiederholen.']
],[
['Was ist Lexraa?','Lexraa bietet Erklärungen zu Chatsprache, englischen Wörtern und Alltagssprache sowie interaktive Lernwerkzeuge.'],
['Kann ich eine ganze Chatnachricht entschlüsseln?','Der Slang-Decoder findet bekannte Kürzel und zeigt mögliche Bedeutungen. Er kann die Absicht des Absenders nicht sicher erkennen.'],
['Wie übe ich kostenlos englische Grammatik?','Wähle ein Thema, beantworte die Fragen, lies die Erklärungen und wiederhole deine Fehler.'],
['Wie funktioniert das Zufallsrad?','Gib Namen oder Auswahlmöglichkeiten ein, prüfe die Liste und drehe das Rad, um einen Eintrag auszuwählen.'],
['Werden meine Texte gespeichert?','Die Textwerkzeuge verarbeiten Eingaben im Browser. Suchbegriffe können jedoch in der URL stehen. Website-Dienste können Browserdaten verarbeiten; vermeide vertrauliche Angaben.'],
['Wie melde ich einen Fehler?','Nutze die Kontaktseite und nenne den Link zum Eintrag und den Grund für die Korrektur.']
]),
es:pack('Preguntas frecuentes','Buscar preguntas y respuestas','No hay preguntas que coincidan.','Cómo interpretar un mensaje','Las abreviaturas cambian de sentido según la situación. Consulta la definición, los ejemplos y el tono antes de utilizar una expresión.',[
['Busca el término','Escribe la palabra desconocida. BRB suele significar que alguien volverá enseguida.'],
['Comprueba el contexto','Distingue una conversación entre amigos de un mensaje profesional; la misma palabra puede tener otro sentido.'],
['Practica','Redacta una frase propia y comprueba las reglas con ejercicios de gramática.']
],[
['¿Qué es Lexraa?','Es una referencia de lenguaje digital, vocabulario inglés y expresiones cotidianas con ejemplos originales y herramientas interactivas.'],
['¿Puedo descifrar un mensaje completo?','El decodificador detecta abreviaturas conocidas y ofrece posibles significados, pero no puede garantizar qué quiso decir la otra persona.'],
['¿Cómo practicar gramática inglesa gratis?','Elige un tema, completa los ejercicios, lee las explicaciones y repite las preguntas que fallaste.'],
['¿Para qué sirve la ruleta aleatoria?','Introduce nombres u opciones, revisa la lista y gira la ruleta para elegir un elemento al azar.'],
['¿Se guardan mis textos?','Las herramientas procesan el texto en el navegador. Las consultas pueden aparecer en la URL y los servicios web pueden tratar datos de navegación. Evita la información privada.'],
['¿Cómo sugiero una corrección?','Abre la página de contacto e indica la URL de la entrada y una explicación breve, sin incluir conversaciones privadas.']
]),
pt:pack('Perguntas frequentes','Pesquisar perguntas e respostas','Nenhuma pergunta encontrada.','Como interpretar uma mensagem','O significado de uma abreviatura depende da conversa. Consulte a definição, os exemplos e o tom antes de responder.',[
['Pesquise a expressão','Procure o termo desconhecido. BRB costuma significar que a pessoa volta logo.'],
['Confira o contexto','Uma palavra pode ter sentido diferente numa conversa profissional e num grupo de amigos.'],
['Pratique','Crie uma frase própria e use exercícios de gramática para conferir a regra.']
],[
['O que é o Lexraa?','É uma referência de gírias da internet, palavras em inglês e expressões do dia a dia, com exemplos e ferramentas interativas.'],
['Posso decifrar uma mensagem inteira?','O decodificador identifica abreviações conhecidas e mostra possíveis sentidos. Ele não garante a intenção de quem escreveu a mensagem.'],
['Como estudar gramática inglesa gratuitamente?','Escolha um assunto, responda às questões, leia as explicações e repita as que errou.'],
['Como funciona a roleta de escolha aleatória?','Insira nomes ou alternativas, confira a lista e gire a roleta para selecionar um item.'],
['Meus textos ficam armazenados?','As ferramentas processam o texto no navegador. Pesquisas podem aparecer na URL e serviços do site podem tratar dados de navegação. Não envie dados confidenciais.'],
['Como enviar uma correção?','Use a página de contato e informe o endereço da definição e o motivo da correção, sem expor mensagens privadas.']
]),
nl:pack('Veelgestelde vragen','Doorzoek vragen en antwoorden','Geen passende vragen gevonden.','Zo begrijp je een bericht','De betekenis van een afkorting hangt af van het gesprek. Vergelijk de definitie, voorbeelden en toon voordat je antwoordt.',[
['Zoek het woord op','Zoek de onbekende uitdrukking. BRB betekent vaak dat iemand zo terug is.'],
['Let op de context','Een bericht op het werk kan een andere toon hebben dan een chat met vrienden.'],
['Oefen zelf','Maak een eigen zin en controleer de regel met de grammaticaoefeningen.']
],[
['Wat is Lexraa?','Een naslagwerk voor online taal, Engelse woorden en alledaagse uitdrukkingen, met voorbeelden en interactieve hulpmiddelen.'],
['Kan ik een heel chatbericht ontcijferen?','De decoder herkent bekende afkortingen en toont mogelijke betekenissen. Hij kan de bedoeling van de afzender niet garanderen.'],
['Hoe kan ik gratis Engelse grammatica oefenen?','Kies een onderwerp, beantwoord de vragen, lees de uitleg en herhaal lastige vragen.'],
['Hoe werkt het willekeurige keuzewiel?','Voer namen of opties in, controleer de lijst en draai aan het wiel om één item te kiezen.'],
['Worden mijn teksten opgeslagen?','Teksthulpmiddelen werken in de browser. Zoekwoorden kunnen in de URL staan; websitediensten kunnen browsegegevens verwerken. Vermijd vertrouwelijke informatie.'],
['Hoe meld ik een fout?','Gebruik de contactpagina. Geef de link naar het woord en leg kort uit wat er niet klopt.']
]),
it:pack('Domande frequenti','Cerca domande e risposte','Nessuna domanda corrispondente.','Come interpretare un messaggio','Il significato di una sigla dipende dalla conversazione. Confronta la definizione, gli esempi e il tono prima di rispondere.',[
['Cerca il termine','Cerca la parola sconosciuta. BRB indica di solito che la persona tornerà subito.'],
['Controlla il contesto','Una chat tra amici e un messaggio professionale possono usare la stessa parola in modi diversi.'],
['Fai pratica','Scrivi una frase personale e usa gli esercizi per verificare la grammatica.']
],[
['Che cos’è Lexraa?','È un dizionario del linguaggio online, del vocabolario inglese e delle espressioni quotidiane con esempi e strumenti interattivi.'],
['Posso decifrare un intero messaggio?','Il decodificatore riconosce le abbreviazioni note e ne mostra i possibili significati. Non garantisce l’intenzione di chi scrive.'],
['Come posso esercitarmi gratis con la grammatica inglese?','Scegli un argomento, rispondi alle domande, leggi le spiegazioni e ripeti quelle sbagliate.'],
['Come funziona la ruota casuale?','Inserisci nomi o alternative, controlla la lista e gira la ruota per estrarre un elemento.'],
['I miei testi vengono salvati?','Gli strumenti elaborano il testo nel browser. Le ricerche possono apparire nell’URL e i servizi web possono elaborare dati di navigazione. Evita informazioni riservate.'],
['Come posso segnalare un errore?','Usa la pagina di contatto indicando l’indirizzo della voce e una breve spiegazione.']
]),
hi:pack('अक्सर पूछे जाने वाले सवाल','सवाल और जवाब खोजें','कोई मिलता-जुलता सवाल नहीं मिला।','किसी संदेश का अर्थ कैसे समझें','छोटे संदेशों में एक ही संक्षेप का अलग अर्थ हो सकता है। जवाब देने से पहले परिभाषा, उदाहरण और बातचीत का संदर्भ देखें।',[
['शब्द खोजें','अपरिचित शब्द या संक्षेप खोजें। BRB का सामान्य अर्थ है कि कोई थोड़ी देर में वापस आएगा।'],
['संदर्भ देखें','दोस्तों की चैट और काम के संदेश का लहजा अलग हो सकता है।'],
['अभ्यास करें','अपना एक वाक्य बनाएं और व्याकरण के अभ्यास से नियम समझें।']
],[
['Lexraa क्या है?','यह ऑनलाइन बोलचाल, अंग्रेज़ी शब्दों, संक्षेपों और रोज़मर्रा की अभिव्यक्तियों को उदाहरणों और अभ्यास से समझने का साधन है।'],
['क्या पूरा मैसेज डिकोड कर सकते हैं?','स्लैंग डिकोडर जाने-पहचाने संक्षेप पहचानता है और संभावित अर्थ बताता है। यह लिखने वाले के इरादे की गारंटी नहीं देता।'],
['मुफ़्त में अंग्रेज़ी व्याकरण का अभ्यास कैसे करें?','एक विषय चुनें, सवाल हल करें, उत्तर का कारण पढ़ें और गलत सवाल दोहराएं।'],
['रैंडम पिकर व्हील कैसे काम करता है?','नाम या विकल्प लिखें, सूची जांचें और किसी एक विकल्प को यादृच्छिक रूप से चुनने के लिए व्हील घुमाएं।'],
['क्या मेरा लिखा हुआ टेक्स्ट सेव होता है?','टेक्स्ट टूल ब्राउज़र में काम करते हैं। खोज शब्द URL में आ सकते हैं और साइट की सेवाएं ब्राउज़िंग डेटा संसाधित कर सकती हैं। निजी जानकारी न डालें।'],
['गलती की सूचना कैसे दें?','संपर्क पेज से संबंधित पेज का लिंक और सुधार का कारण भेजें। निजी चैट साझा न करें।']
]),
id:pack('Pertanyaan yang sering diajukan','Cari pertanyaan dan jawaban','Tidak ada pertanyaan yang cocok.','Cara memahami pesan','Singkatan bisa memiliki arti berbeda sesuai percakapan. Cocokkan definisi, contoh, dan nada pesan sebelum menjawab.',[
['Cari istilahnya','Cari kata atau singkatan yang belum dipahami. BRB biasanya berarti akan segera kembali.'],
['Periksa konteks','Bahasa obrolan teman tidak selalu cocok untuk pesan pekerjaan.'],
['Berlatih','Buat kalimat sendiri dan gunakan latihan tata bahasa untuk memahami aturannya.']
],[
['Apa itu Lexraa?','Lexraa adalah referensi bahasa internet, kosakata bahasa Inggris, dan ungkapan sehari-hari dengan contoh serta alat interaktif.'],
['Bisakah saya mengartikan seluruh pesan?','Alat decoder mengenali singkatan yang tersedia dan menampilkan kemungkinan artinya. Alat ini tidak dapat memastikan maksud pengirim.'],
['Bagaimana berlatih grammar bahasa Inggris gratis?','Pilih topik, jawab soal, baca penjelasan, lalu ulangi soal yang salah.'],
['Bagaimana cara kerja roda pengacak nama?','Masukkan nama atau pilihan, periksa daftar, lalu putar roda untuk memilih satu item secara acak.'],
['Apakah teks saya disimpan?','Alat teks bekerja di browser. Kata pencarian dapat muncul di URL dan layanan web dapat memproses data penjelajahan. Hindari informasi rahasia.'],
['Bagaimana melaporkan kesalahan?','Gunakan halaman kontak dan sertakan tautan entri serta alasan koreksi tanpa menyertakan percakapan pribadi.']
]),
tr:pack('Sık sorulan sorular','Soru ve yanıtları ara','Eşleşen soru bulunamadı.','Bir mesajın anlamını nasıl çözersiniz?','Kısaltmalar konuşmanın bağlamına göre değişebilir. Yanıt vermeden önce tanımı, örnekleri ve mesajın tonunu karşılaştırın.',[
['Terimi arayın','Bilmediğiniz kelimeyi arayın. BRB genellikle kişinin birazdan döneceğini belirtir.'],
['Bağlamı kontrol edin','Arkadaş sohbetindeki bir ifade iş mesajında farklı anlaşılabilir.'],
['Pratik yapın','Kendi cümlenizi kurun ve dil bilgisi alıştırmalarıyla kontrol edin.']
],[
['Lexraa nedir?','İnternet dili, İngilizce kelimeler ve günlük ifadeleri örnekler ve etkileşimli araçlarla açıklayan bir başvuru kaynağıdır.'],
['Bir mesajın tamamını çözebilir miyim?','Argo çözümleyici bilinen kısaltmaları bulur ve olası anlamlarını gösterir. Gönderenin niyetini kesin olarak belirleyemez.'],
['Ücretsiz İngilizce dil bilgisi nasıl çalışılır?','Bir konu seçin, soruları yanıtlayın, açıklamaları okuyun ve yanlış yaptıklarınızı tekrarlayın.'],
['Rastgele seçim çarkı nasıl çalışır?','İsimleri veya seçenekleri girin, listeyi kontrol edin ve bir öğe seçmek için çarkı döndürün.'],
['Yazdığım metin saklanıyor mu?','Metin araçları tarayıcıda çalışır. Aramalar URL’de görünebilir ve site hizmetleri gezinme verilerini işleyebilir. Özel bilgileri girmeyin.'],
['Bir hatayı nasıl bildirebilirim?','İletişim sayfasından ilgili bağlantıyı ve düzeltme nedenini paylaşın.']
]),
ar:pack('الأسئلة الشائعة','ابحث في الأسئلة والإجابات','لم نجد سؤالًا مطابقًا.','كيف تفهم معنى الرسالة؟','قد يتغير معنى الاختصار حسب سياق المحادثة. اقرأ التعريف والأمثلة وانتبه إلى أسلوب الرسالة قبل الرد.',[
['ابحث عن المصطلح','ابحث عن الكلمة المجهولة. يعني BRB غالبًا أن المرسل سيعود بعد قليل.'],
['تحقق من السياق','قد يختلف معنى العبارة بين محادثة مع الأصدقاء ورسالة عمل.'],
['تدرّب','اكتب جملة من عندك واستخدم تمارين القواعد لفهم سبب الاختيار الصحيح.']
],[
['ما هو Lexraa؟','مرجع لمفردات الإنترنت واللغة الإنجليزية والتعبيرات اليومية مع أمثلة وأدوات تفاعلية.'],
['هل يمكنني فك رموز رسالة كاملة؟','تتعرف أداة الاختصارات على المصطلحات المعروفة وتعرض المعاني المحتملة، لكنها لا تضمن معرفة قصد المرسل.'],
['كيف أتدرب على قواعد الإنجليزية مجانًا؟','اختر موضوعًا وأجب عن الأسئلة واقرأ الشرح ثم أعد الأسئلة التي أخطأت فيها.'],
['كيف تعمل عجلة الاختيار العشوائي؟','أدخل الأسماء أو الخيارات وراجع القائمة ثم أدر العجلة لاختيار عنصر عشوائي.'],
['هل يتم حفظ النص الذي أدخله؟','تعالج أدوات النص مدخلاتك في المتصفح. قد تظهر كلمات البحث في عنوان URL وقد تعالج خدمات الموقع بيانات التصفح. لا تدخل معلومات سرية.'],
['كيف أبلغ عن خطأ؟','استخدم صفحة الاتصال وأرسل رابط المدخل وسبب التصحيح دون مشاركة رسائل خاصة.']
]),
ja:pack('よくある質問','質問と回答を検索','一致する質問がありません。','メッセージの意味を読み取る方法','略語の意味は会話の場面によって変わります。定義と用例を比べ、相手との関係や文脈を確認してから返信しましょう。',[
['知らない語を調べる','略語や単語を検索します。BRB は多くの場合「すぐ戻る」という意味です。'],
['文脈を確認する','友人との会話と仕事のメッセージでは同じ表現でも使い方が異なります。'],
['自分で練習する','新しい例文を作り、英文法の問題で正しい使い方を確認します。']
],[
['Lexraa とは何ですか？','ネット用語、英単語、日常表現を用例と学習ツールで説明する言葉の参考サイトです。'],
['チャット全体の意味を解読できますか？','スラング解読ツールは登録済みの略語を検出し、考えられる意味を表示します。相手の意図を確実に判断するものではありません。'],
['英文法を無料で練習するには？','テーマを選んで問題に答え、解説を読み、間違えた問題を復習しましょう。'],
['ランダム抽選ルーレットの使い方は？','名前や選択肢を入力し、リストを確認してから回すと一つの項目が選ばれます。'],
['入力した文章は保存されますか？','文章ツールはブラウザー内で処理します。検索語は URL に含まれることがあり、サイトのサービスが閲覧データを処理する場合があります。機密情報は入力しないでください。'],
['間違いを報告するには？','お問い合わせページから該当ページの URL と修正理由を伝えてください。個人的なメッセージは共有しないでください。']
]),
zh:pack('常见问题','搜索问题和答案','未找到匹配的问题。','如何理解一条消息','同一个缩写在不同对话中可能有不同含义。回复前先了解定义、例句和语境。',[
['查找词语','搜索不熟悉的单词或缩写。BRB 通常表示“马上回来”。'],
['判断语境','朋友聊天与工作消息的表达方式可能不同。'],
['进行练习','自己造一个句子，再用语法练习检查理解。']
],[
['Lexraa 是什么？','这是提供网络用语、英语词汇和日常表达释义的参考网站，包含例句和互动学习工具。'],
['可以解读整条聊天消息吗？','俚语解读工具会识别已收录的缩写并展示可能含义，但无法保证判断出发送者的真实意图。'],
['如何免费练习英语语法？','选择主题，完成题目，阅读解析，再练习错题。'],
['随机抽取转盘如何使用？','输入名字或选项，确认列表后转动转盘，随机选出一个项目。'],
['输入的文本会被保存吗？','文本工具在浏览器中处理内容。搜索词可能出现在网址中，网站服务也可能处理浏览数据。请勿输入机密信息。'],
['如何报告错误？','通过联系页面提供词条链接和简要的修改理由，不要公开私人聊天内容。']
]),
ru:pack('Часто задаваемые вопросы','Поиск по вопросам и ответам','Подходящих вопросов нет.','Как понять смысл сообщения','Сокращения могут иметь разные значения в разных ситуациях. Сравнивайте определения, примеры и контекст, прежде чем отвечать.',[
['Найдите слово','Поищите незнакомое слово или сокращение. BRB обычно означает, что человек скоро вернётся.'],
['Проверьте контекст','Выражение в дружеском чате может иметь другой оттенок в рабочем сообщении.'],
['Потренируйтесь','Составьте своё предложение и проверьте правило в грамматических упражнениях.']
],[
['Что такое Lexraa?','Это справочник интернет-сленга, английской лексики и повседневных выражений с примерами и интерактивными упражнениями.'],
['Можно ли расшифровать целое сообщение?','Декодер находит известные сокращения и показывает возможные значения. Он не может гарантировать понимание намерения отправителя.'],
['Как бесплатно практиковать английскую грамматику?','Выберите тему, ответьте на вопросы, прочитайте объяснения и повторите задания с ошибками.'],
['Как работает колесо случайного выбора?','Введите имена или варианты, проверьте список и запустите колесо для случайного выбора одного пункта.'],
['Сохраняется ли введённый текст?','Текстовые инструменты работают в браузере. Поисковый запрос может быть виден в URL, а сервисы сайта могут обрабатывать данные о посещениях. Не вводите конфиденциальные сведения.'],
['Как сообщить об ошибке?','На странице контактов укажите ссылку на словарную статью и причину исправления, не раскрывая личную переписку.']
]),
ko:pack('자주 묻는 질문','질문과 답변 검색','일치하는 질문이 없습니다.','메시지의 의미를 이해하는 방법','같은 약어라도 대화 상황에 따라 뜻이 달라질 수 있습니다. 답장하기 전에 정의, 예문, 말투를 비교하세요.',[
['모르는 표현 찾기','단어나 약어를 검색하세요. BRB는 흔히 곧 돌아오겠다는 뜻입니다.'],
['문맥 확인하기','친구와의 대화와 업무 메시지는 표현의 쓰임이 다를 수 있습니다.'],
['연습하기','직접 문장을 만들고 문법 연습 문제로 규칙을 확인하세요.']
],[
['Lexraa는 어떤 사이트인가요?','인터넷 속어, 영어 어휘, 일상 표현을 예문과 학습 도구로 설명하는 언어 참고 사이트입니다.'],
['채팅 메시지 전체를 해석할 수 있나요?','해독 도구는 등록된 약어를 찾아 가능한 의미를 보여 줍니다. 작성자의 의도를 확실하게 판단하지는 않습니다.'],
['영어 문법을 무료로 연습하려면?','주제를 선택하고 문제를 푼 뒤 설명을 읽고 틀린 문제를 다시 연습하세요.'],
['무작위 선택 룰렛은 어떻게 사용하나요?','이름이나 선택지를 입력하고 목록을 확인한 후 룰렛을 돌리면 한 항목이 선택됩니다.'],
['입력한 텍스트가 저장되나요?','텍스트 도구는 브라우저에서 처리합니다. 검색어가 URL에 표시될 수 있고 사이트 서비스가 방문 데이터를 처리할 수 있습니다. 기밀 정보는 입력하지 마세요.'],
['오류를 어떻게 신고하나요?','문의 페이지에서 해당 항목 링크와 수정 이유를 알려 주세요. 개인 메시지는 공유하지 마세요.']
]),
fi:pack('Usein kysytyt kysymykset','Hae kysymyksistä ja vastauksista','Hakua vastaavia kysymyksiä ei löytynyt.','Näin tulkitset viestin','Sama lyhenne voi tarkoittaa eri asioita eri keskusteluissa. Tarkista määritelmä, esimerkki ja asiayhteys ennen vastaamista.',[
['Etsi ilmaus','Hae tuntematonta sanaa tai lyhennettä. BRB tarkoittaa yleensä, että henkilö palaa pian.'],
['Huomioi asiayhteys','Ystävien keskustelussa ja työviestissä voidaan käyttää samaa sanaa eri tavoin.'],
['Harjoittele','Kirjoita oma lause ja tarkista sääntö kielioppiharjoituksilla.']
],[
['Mikä Lexraa on?','Se on verkkokielen, englannin sanaston ja arkisten ilmausten hakuteos, jossa on esimerkkejä ja harjoituksia.'],
['Voiko kokonaisen viestin tulkita?','Slangityökalu tunnistaa tunnettuja lyhenteitä ja näyttää mahdollisia merkityksiä, muttei voi varmistaa lähettäjän tarkoitusta.'],
['Miten harjoittelen englannin kielioppia ilmaiseksi?','Valitse aihe, vastaa kysymyksiin, lue selitykset ja toista väärin vastatut tehtävät.'],
['Miten satunnainen valintapyörä toimii?','Syötä nimet tai vaihtoehdot, tarkista lista ja pyöräytä valitaksesi yhden satunnaisesti.'],
['Tallennetaanko kirjoittamani teksti?','Tekstityökalut toimivat selaimessa. Hakusanat voivat näkyä URL-osoitteessa ja sivuston palvelut voivat käsitellä selaustietoja. Vältä luottamuksellisia tietoja.'],
['Miten ilmoitan virheestä?','Käytä yhteyssivua ja kerro sanan linkki sekä korjauksen peruste. Älä jaa yksityisiä viestejä.']
]),
fil:pack('Mga madalas itanong','Maghanap sa mga tanong at sagot','Walang tumutugmang tanong.','Paano unawain ang kahulugan ng mensahe','Maaaring mag-iba ang ibig sabihin ng abbreviation depende sa usapan. Ihambing ang kahulugan, halimbawa at tono bago sumagot.',[
['Hanapin ang salita','I-search ang hindi pamilyar na salita o abbreviation. Ang BRB ay karaniwang nangangahulugang babalik agad.'],
['Tingnan ang konteksto','Maaaring iba ang gamit ng isang expression sa chat ng magkakaibigan at sa mensahe sa trabaho.'],
['Magpraktis','Gumawa ng sariling pangungusap at subukan ang mga grammar exercise.']
],[
['Ano ang Lexraa?','Isa itong sanggunian para sa internet slang, English vocabulary at pang-araw-araw na expressions na may mga halimbawa at interactive na tool.'],
['Maaari bang i-decode ang buong chat message?','Natutukoy ng decoder ang mga kilalang abbreviation at ipinapakita ang posibleng kahulugan. Hindi nito tiyak na malalaman ang intensiyon ng nagpadala.'],
['Paano magpraktis ng English grammar nang libre?','Pumili ng paksa, sagutan ang mga tanong, basahin ang paliwanag at ulitin ang mga maling sagot.'],
['Paano gamitin ang random picker wheel?','Ilagay ang mga pangalan o pagpipilian, suriin ang listahan at paikutin ang wheel para pumili ng isang item.'],
['Sine-save ba ang text na inilalagay ko?','Sa browser pinoproseso ng text tools ang input. Maaaring lumabas ang search term sa URL at magproseso ng browsing data ang mga serbisyo ng site. Iwasan ang pribadong impormasyon.'],
['Paano mag-report ng maling kahulugan?','Gamitin ang contact page at ibigay ang link ng entry at dahilan ng pagwawasto, nang hindi nagbabahagi ng pribadong mensahe.']
])
};
// The larger English FAQ answers distinct intents instead of creating near-duplicate keyword pages.
homeValue.en.faq.push(...[
['What does an acronym mean in texting?','An abbreviation shortens a word or phrase; an initialism uses individual letters, while an acronym is sometimes pronounced as a word. In casual chat these labels overlap. For example, FYI stands for “for your information” and usually introduces useful information.','tools/acronym-finder'],
['What is the difference between slang and an idiom?','Slang is informal vocabulary associated with a community or period. An idiom is a conventional expression whose meaning cannot always be worked out literally, such as “call it a day”, meaning to stop working for now. An expression can be both informal and idiomatic.','guides/english-idioms-with-meanings'],
['What does BRB mean in a chat?','BRB means “be right back.” If someone writes “BRB, answering the door”, they are telling you they expect to return shortly. It is casual shorthand, not a promise of an exact time.','brb-meaning-in-text'],
['What is the difference between LOL and JK?','LOL commonly stands for “laughing out loud” and can signal amusement or soften the tone. JK means “just kidding”, making clear that a preceding statement was intended as a joke. Neither abbreviation automatically makes an unkind comment harmless.','jk-meaning'],
['How can I tell whether a slang word is rude?','Check the context, the relationship between speakers, and the usage notes in the entry. A term may be friendly in one group and insulting in another. If uncertain, avoid using it toward someone and ask for clarification.','editorial-policy'],
['How do I find the meaning of a phrase I cannot spell?','Use the dictionary search with the parts you remember. Try searching the likely expansion or a related expression. The reverse dictionary matches descriptions against curated meanings, so it can help when you know the idea but not the exact word.','tools/reverse-dictionary'],
['How do I find better synonyms for an English word?','Read the word’s meaning, then choose a synonym that fits the sentence and register. “Happy” can describe general satisfaction, “delighted” suggests stronger pleasure, and “content” can express quiet satisfaction. They are not always interchangeable.','thesaurus/happy'],
['What is an antonym?','An antonym is a word with an opposite or contrasting meaning. “Careful” contrasts with “careless” in many contexts. The correct opposite depends on the sense of the original word, so compare meanings rather than swapping words mechanically.','thesaurus'],
['What is a phrasal verb in English?','A phrasal verb combines a verb with a particle, such as “give up”, “look after” or “put off”. Some meanings are predictable, while others must be learned as a whole. Read examples to see how the verb behaves with its object.','guides/phrasal-verbs-with-examples'],
['How can I learn everyday English sentences?','Practice small conversations about familiar situations: making plans, asking for directions, ordering food or responding politely. Read the example aloud, then change a detail and say it again. Learn the purpose of each sentence, not just its translation.','guides/daily-use-english-sentences'],
['What is the difference between formal and informal English?','Formal language is often more suitable for professional or unfamiliar audiences; informal language suits many everyday chats. For example, “Could you send the file, please?” feels more suitable for a work request than a very casual “Send it over?”. Consider the relationship and purpose.','guides/formal-vs-informal-english'],
['What is the difference between borrow and lend?','Borrow means receive something temporarily, while lend means give something temporarily. “Can I borrow your pen?” and “Can you lend me your pen?” describe the same transfer from different perspectives.','guides/borrow-vs-lend'],
['When should I use since and for?','Use since for the starting point of a period, such as “since Monday”. Use for for its duration, such as “for three days”. The tense depends on whether the situation is continuing or finished.','guides/since-vs-for'],
['How does the online word counter work?','Paste or type text to count words, readable characters and lines, and estimate reading time. The estimate is based on a reading-rate assumption; it is not a measurement of how quickly an individual will read. Counts can differ from other editors because languages and punctuation are segmented differently.','tools/word-counter'],
['How can I convert uppercase to lowercase?','Use the case converter to change text to upper, lower, title or sentence case. Always review names, acronyms and language-specific casing after conversion because automatic formatting does not know the intended style.','tools/case-converter'],
['What is a text cleaner used for?','A text cleaner removes unwanted spacing and repeated blank lines from copied text without rewriting the words. Review the result before replacing the original, especially when spacing carries meaning in code, poetry or a table.','tools/text-cleaner'],
['Can the punctuation checker correct every grammar mistake?','No. It reviews simple issues such as repeated spaces and unmatched brackets, with optional English spacing checks. It does not understand all sentence structures or the writer’s intended meaning; check the grammar guide when you need to choose a construction.','tools/punctuation-checker'],
['How do I practice vocabulary with flashcards?','Read the prompt, recall the meaning or example before revealing the answer, and mark difficult cards for further practice. Revisiting words in new sentences is more useful than recognizing the same definition repeatedly.','tools/vocabulary-flashcards'],
['What is the Grammar Fireworks game?','It is a short English grammar game with difficulty choices and multiple-choice questions. Correct answers trigger a visual celebration and explanations help you understand the construction. It is practice, not an official language proficiency assessment.','tools/grammar-fireworks'],
['Can I print English practice worksheets?','The printable worksheet tool provides original grammar and vocabulary exercises with optional answer keys. Choose a topic, print the worksheet, answer independently and use the key to review. It can support a class activity or self-study.','tools/printable-english-worksheets'],
['Do I need an account or subscription?','The current dictionary, games and language tools are available without an account or subscription. A modern web browser is enough; some interactive features need JavaScript.','tools'],
['Does Lexraa use machine translation for every term?','The language editions contain localized explanations where a translation or an original local entry has been prepared. Not every English term has an equivalent page in each language. Language switching can take you to the selected edition’s home when a corresponding page is unavailable.','dictionary'],
['How are definitions and example sentences prepared?','Entries are written as educational explanations, using editorial examples, context and source links where available. Uncertain or sensitive meanings are described with caution. Examples illustrate usage; they are not quotations from someone’s private messages.','editorial-policy'],
['Does a dictionary definition prove what someone meant?','No. Definitions describe established or possible usage, not the intent of an individual author. When a message could be interpreted in several ways, ask the sender what they meant rather than treating a dictionary entry as proof.','dictionary']
].map(([q,a,slug])=>({q,a,slug})));
