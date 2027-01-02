// Original descriptions and common verb senses in the site's 17 interface languages.
// Glosses follow the order of academy-data.mjs; they illustrate one common sense per verb.
const copy={
 en:['Free English flashcards: 30 words, three difficulty levels, meanings and example sentences. Review the words you miss.','Practise past simple and past participle forms, then search a table of 28 irregular verbs with common meanings.','All levels'],
 fr:['30 flashcards d’anglais par niveau : sens, phrases exemples et révision des mots à retenir.','Entraînez-vous au prétérit et au participe passé. Consultez 28 verbes irréguliers anglais avec leur traduction.','Tous les niveaux'],
 de:['30 englische Vokabelkarten nach Schwierigkeitsgrad mit Bedeutung, Beispielsatz und Wiederholung.','Übe Simple Past und Past Participle. Durchsuche 28 unregelmäßige englische Verben mit deutscher Bedeutung.','Alle Stufen'],
 es:['30 tarjetas de vocabulario inglés por nivel, con significado, frases de ejemplo y repaso.','Practica el pasado simple y el participio. Consulta 28 verbos irregulares ingleses con su significado.','Todos los niveles'],
 pt:['30 flashcards de inglês por nível, com significado, frases de exemplo e revisão das palavras.','Pratique o passado simples e o particípio. Consulte 28 verbos irregulares em inglês com tradução.','Todos os níveis'],
 nl:['30 Engelse woordkaartjes per niveau met betekenis, voorbeeldzinnen en herhaling.','Oefen de verleden tijd en het voltooid deelwoord. Zoek in 28 onregelmatige Engelse werkwoorden met betekenis.','Alle niveaus'],
 it:['30 flashcard di inglese per livello, con significato, frasi di esempio e ripasso.','Esercitati con il past simple e il past participle. Consulta 28 verbi irregolari inglesi con traduzione.','Tutti i livelli'],
 hi:['तीन कठिनाई स्तरों पर 30 अंग्रेज़ी शब्दों के फ़्लैशकार्ड, अर्थ, उदाहरण वाक्य और दोहराने की सुविधा।','सिंपल पास्ट और पास्ट पार्टिसिपल का अभ्यास करें। 28 अनियमित अंग्रेज़ी क्रियाओं के रूप और अर्थ खोजें।','सभी स्तर'],
 id:['30 kartu kosakata bahasa Inggris menurut tingkat kesulitan, dengan arti, contoh kalimat dan ulasan.','Latih simple past dan past participle. Cari 28 kata kerja tidak beraturan bahasa Inggris beserta artinya.','Semua tingkat'],
 tr:['Üç seviyede 30 İngilizce kelime kartı: anlam, örnek cümle ve tekrar.','Simple past ve past participle çalışın. Anlamlarıyla birlikte 28 düzensiz İngilizce fiili arayın.','Tüm seviyeler'],
 ar:['30 بطاقة لتعلّم مفردات الإنجليزية حسب مستوى الصعوبة، مع المعنى والجمل النموذجية والمراجعة.','تدرّب على الماضي البسيط والتصريف الثالث. ابحث في جدول 28 فعلاً إنجليزياً شاذاً مع معانيها.','جميع المستويات'],
 ja:['難易度別の英単語カード30枚。意味と例文を確認し、覚えていない単語を復習できます。','英語の過去形と過去分詞を練習し、意味付きの不規則動詞28語の表で検索できます。','全レベル'],
 zh:['按难度学习30张英语单词卡，包含词义、例句和复习功能。','练习一般过去时和过去分词，查找带有中文释义的28个英语不规则动词。','所有级别'],
 ru:['30 карточек английских слов по уровням: значение, пример предложения и повторение.','Практикуйте Past Simple и Past Participle. Ищите 28 неправильных глаголов с переводом.','Все уровни'],
 ko:['난이도별 영어 단어 카드 30개로 뜻과 예문을 익히고 모르는 단어를 복습하세요.','과거형과 과거분사를 연습하고 뜻이 있는 불규칙 동사 28개를 검색하세요.','모든 수준'],
 fi:['30 englannin sanakorttia vaikeustason mukaan: merkitykset, esimerkkilauseet ja kertaus.','Harjoittele imperfektiä ja partisiippia. Hae 28 englannin epäsäännöllistä verbiä merkityksineen.','Kaikki tasot'],
 fil:['30 English flashcard ayon sa antas, na may kahulugan, halimbawang pangungusap at pag-uulit.','Magsanay ng past simple at past participle. Hanapin ang 28 irregular na pandiwa sa Ingles na may kahulugan.','Lahat ng antas']
};
const glosses={
 en:'exist or be in a state|come to be|start|damage or split|carry here|purchase|catch or capture|select|move here|perform|consume a liquid|consume food|discover|fail to remember|receive or obtain|hand to someone|move away|possess|be aware of|create|encounter someone|move quickly on foot|perceive with the eyes|talk|carry or accept|help someone learn|consider|put words in writing',
 fr:'être|devenir|commencer|casser|apporter|acheter|attraper|choisir|venir|faire|boire|manger|trouver|oublier|obtenir|donner|aller|avoir|savoir|fabriquer|rencontrer|courir|voir|parler|prendre|enseigner|penser|écrire',
 de:'sein|werden|beginnen|zerbrechen|bringen|kaufen|fangen|auswählen|kommen|tun|trinken|essen|finden|vergessen|bekommen|geben|gehen|haben|wissen|herstellen|treffen|laufen|sehen|sprechen|nehmen|unterrichten|denken|schreiben',
 es:'ser o estar|convertirse en|empezar|romper|traer|comprar|atrapar|elegir|venir|hacer|beber|comer|encontrar|olvidar|obtener|dar|ir|tener|saber|fabricar|encontrarse con|correr|ver|hablar|tomar|enseñar|pensar|escribir',
 pt:'ser ou estar|tornar-se|começar|quebrar|trazer|comprar|apanhar|escolher|vir|fazer|beber|comer|encontrar|esquecer|obter|dar|ir|ter|saber|criar|encontrar alguém|correr|ver|falar|pegar|ensinar|pensar|escrever',
 nl:'zijn|worden|beginnen|breken|brengen|kopen|vangen|kiezen|komen|doen|drinken|eten|vinden|vergeten|krijgen|geven|gaan|hebben|weten|maken|ontmoeten|rennen|zien|spreken|nemen|lesgeven|denken|schrijven',
 it:'essere|diventare|iniziare|rompere|portare|comprare|afferrare|scegliere|venire|fare|bere|mangiare|trovare|dimenticare|ottenere|dare|andare|avere|sapere|creare|incontrare|correre|vedere|parlare|prendere|insegnare|pensare|scrivere',
 hi:'होना|बन जाना|शुरू करना|तोड़ना|लाना|खरीदना|पकड़ना|चुनना|आना|करना|पीना|खाना|ढूँढ़ पाना|भूलना|प्राप्त करना|देना|जाना|पास होना|जानना|बनाना|मिलना|दौड़ना|देखना|बोलना|लेना|सिखाना|सोचना|लिखना',
 id:'ada atau menjadi|menjadi|memulai|memecahkan|membawa|membeli|menangkap|memilih|datang|melakukan|minum|makan|menemukan|melupakan|mendapatkan|memberi|pergi|memiliki|mengetahui|membuat|bertemu|berlari|melihat|berbicara|mengambil|mengajar|berpikir|menulis',
 tr:'olmak|haline gelmek|başlamak|kırmak|getirmek|satın almak|yakalamak|seçmek|gelmek|yapmak|içmek|yemek|bulmak|unutmak|elde etmek|vermek|gitmek|sahip olmak|bilmek|üretmek|buluşmak|koşmak|görmek|konuşmak|almak|öğretmek|düşünmek|yazmak',
 ar:'يكون|يصبح|يبدأ|يكسر|يحضر شيئًا معه|يشتري|يمسك|يختار|يأتي|يفعل|يشرب|يأكل|يجد|ينسى|يحصل على|يعطي|يذهب|يملك|يعرف|يصنع|يلتقي|يركض|يرى|يتحدث|يأخذ|يعلّم|يفكر|يكتب',
 ja:'〜である・いる|〜になる|始める|壊す|持ってくる|買う|捕まえる|選ぶ|来る|する|飲む|食べる|見つける|忘れる|手に入れる|与える|行く|持っている|知っている|作る|会う|走る|見る|話す|取る|教える|考える|書く',
 zh:'是；处于某种状态|成为|开始|打破|带来|购买|抓住|选择|来|做|喝|吃|找到|忘记|获得|给予|去|拥有|知道|制作|遇见|跑步|看见|说话|拿取|教|思考|写',
 ru:'быть|становиться|начинать|ломать|приносить|покупать|ловить|выбирать|приходить|делать|пить|есть|находить|забывать|получать|давать|идти|иметь|знать|создавать|встречать|бегать|видеть|говорить|брать|учить|думать|писать',
 ko:'있다, ~이다|~이 되다|시작하다|깨뜨리다|가져오다|사다|잡다|고르다|오다|하다|마시다|먹다|찾다|잊다|얻다|주다|가다|가지고 있다|알다|만들다|만나다|달리다|보다|말하다|가져가다|가르치다|생각하다|쓰다',
 fi:'olla|tulla joksikin|aloittaa|rikkoa|tuoda|ostaa|ottaa kiinni|valita|tulla|tehdä|juoda|syödä|löytää|unohtaa|saada|antaa|mennä|omistaa|tietää|valmistaa|tavata|juosta|nähdä|puhua|ottaa|opettaa|ajatella|kirjoittaa',
 fil:'maging o umiral|maging|magsimula|basagin|magdala|bumili|sumalo|pumili|dumating|gumawa|uminom|kumain|makahanap|makalimot|makakuha|magbigay|pumunta|magkaroon|malaman|lumikha|makipagkita|tumakbo|makakita|magsalita|kumuha|magturo|mag-isip|magsulat'
};
export const studyDiscovery=Object.fromEntries(Object.entries(copy).map(([l,[flashcards,irregularVerbs,allLevels]])=>[l,{flashcards,irregularVerbs,allLevels}]));
export const verbGlosses=l=>glosses[l].split('|');

// Additional local search terms for the existing flashcard and verb tools.
export const studyIntent={
 en:['English vocabulary cards by level;English flashcards with examples','irregular verbs with meanings;irregular verbs table'],
 fr:['cartes mémoire vocabulaire anglais','verbes irréguliers anglais avec traduction'],
 de:['Englisch Vokabelkarten;Englisch Karteikarten','unregelmäßige englische Verben mit Übersetzung'],
 es:['flashcards inglés vocabulario','verbos irregulares inglés con significado'],
 pt:['cartões de vocabulário inglês','verbos irregulares em inglês com tradução'],
 nl:['Engelse woordkaartjes;Engels flashcards','onregelmatige werkwoorden Engels met betekenis'],
 it:['flashcard vocaboli inglesi','verbi irregolari inglese con traduzione'],
 hi:['अंग्रेज़ी शब्दों के फ़्लैशकार्ड','अनियमित अंग्रेज़ी क्रियाओं की सूची'],
 id:['kartu kosakata bahasa Inggris','kata kerja tidak beraturan bahasa Inggris dan artinya'],
 tr:['İngilizce kelime kartları','İngilizce düzensiz fiiller ve Türkçe anlamları'],
 ar:['بطاقات مفردات إنجليزية','الأفعال الشاذة في الإنجليزية مع الترجمة'],
 ja:['英単語カード;英語フラッシュカード','英語 不規則動詞 一覧 意味'],
 zh:['英语单词卡片;英语词汇闪卡','英语不规则动词表 中文意思'],
 ru:['карточки английских слов с переводом','неправильные глаголы английского с переводом'],
 ko:['영어 단어 암기 카드','영어 불규칙 동사 표 뜻'],
 fi:['englannin sanakortit','englannin epäsäännölliset verbit suomeksi'],
 fil:['English vocabulary flashcards na may kahulugan','irregular verbs sa Ingles na may kahulugan']
};
