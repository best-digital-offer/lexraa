// Local explanations for four recovered high-use terms; English examples are retained.
const raw={
fr:`WDYM|« What do you mean? » demande de préciser ce qui vient d’être dit. Cela peut exprimer la surprise ou l'incompréhension.|La personne veut connaître le nouvel horaire.|Demandez précisément ce qui est flou dans une conversation importante.
IKR|« I know, right? » exprime un accord enthousiaste ou une réaction partagée.|Les deux lecteurs ont été surpris par la fin.|Cette formule n'est pas une vérification indépendante d’un fait.
ICYMI|« In case you missed it » introduit une information que le destinataire n'a peut-être pas vue.|L'expéditeur rappelle l'heure de fermeture de la bibliothèque.|Pour une information urgente, précisez l’action et l’échéance.
FYP|Sur TikTok, FYP désigne le fil For You. À l'université, les mêmes lettres peuvent désigner un projet de fin d'études.|La vidéo est apparue dans un fil de recommandations.|Le hashtag FYP ne garantit pas la diffusion.`,
de:`WDYM|« What do you mean? » bittet um eine Erklärung. Es kann Unverständnis oder Überraschung ausdrücken.|Die Person möchte die neue Uhrzeit wissen.|Bei wichtigen Themen die konkrete Frage ausschreiben.
IKR|« I know, right? » drückt begeisterte Zustimmung oder eine gemeinsame Reaktion aus.|Beide Leser waren vom Ende überrascht.|Die Zustimmung ist kein unabhängiger Beweis für eine Tatsache.
ICYMI|« In case you missed it » leitet eine Information ein, die jemand vielleicht übersehen hat.|Der Absender erinnert an die Schließzeit der Bibliothek.|Bei dringenden Nachrichten Handlung und Frist direkt nennen.
FYP|Auf TikTok steht FYP für den For-You-Feed. An Hochschulen kann es ein Abschlussprojekt bezeichnen.|Das Video erschien in einem Empfehlungsfeed.|Der Hashtag FYP garantiert keine Reichweite.`,
es:`WDYM|« What do you mean? » pide una aclaración y puede expresar sorpresa o confusión.|La persona quiere saber la nueva hora de la reunión.|En una conversación importante, formula la pregunta concreta.
IKR|« I know, right? » expresa acuerdo entusiasta o una reacción compartida.|Los dos lectores se sorprendieron con el desenlace.|Estar de acuerdo no es verificar un hecho de forma independiente.
ICYMI|« In case you missed it » introduce información que quizá no vio el destinatario.|El remitente recuerda el horario de cierre de la biblioteca.|Si es urgente, indica claramente qué hacer y cuándo.
FYP|En TikTok, FYP se refiere al feed Para ti. En la universidad puede significar proyecto de fin de carrera.|El vídeo apareció en un feed de recomendaciones.|La etiqueta FYP no garantiza alcance.`,
pt:`WDYM|« What do you mean? » pede esclarecimento e pode indicar surpresa ou confusão.|A pessoa quer saber o novo horário da reunião.|Em conversas importantes, faça a pergunta específica.
IKR|« I know, right? » expressa concordância entusiasmada ou reação compartilhada.|Os dois leitores ficaram surpresos com o final.|Concordar não é verificar um fato de forma independente.
ICYMI|« In case you missed it » apresenta uma informação que alguém talvez não tenha visto.|O remetente relembra o horário de fechamento da biblioteca.|Se for urgente, indique a ação e o prazo.
FYP|No TikTok, FYP é o feed Para Você. Na universidade pode significar projeto de conclusão de curso.|O vídeo apareceu nas recomendações.|A hashtag FYP não garante alcance.`,
nl:`WDYM|« What do you mean? » vraagt om verduidelijking en kan verbazing of verwarring uitdrukken.|De persoon wil de nieuwe vergadertijd weten.|Stel bij belangrijke zaken de concrete vraag.
IKR|« I know, right? » drukt enthousiaste instemming of een gedeelde reactie uit.|Beide lezers waren verrast door het einde.|Instemmen is geen onafhankelijke verificatie.
ICYMI|« In case you missed it » introduceert informatie die iemand misschien gemist heeft.|De afzender herinnert aan de sluitingstijd van de bibliotheek.|Noem bij urgentie de actie en deadline.
FYP|Op TikTok is FYP de For You-feed. Op een opleiding kan het een afstudeerproject betekenen.|De video verscheen bij aanbevelingen.|De hashtag FYP garandeert geen bereik.`,
it:`WDYM|« What do you mean? » chiede una spiegazione e può esprimere sorpresa o confusione.|La persona chiede il nuovo orario della riunione.|Nelle conversazioni importanti, formula la domanda precisa.
IKR|« I know, right? » esprime accordo entusiasta o una reazione condivisa.|Entrambi i lettori sono rimasti sorpresi dal finale.|L’accordo non è una verifica indipendente dei fatti.
ICYMI|« In case you missed it » introduce informazioni che il destinatario potrebbe non aver visto.|Il mittente ricorda l’orario di chiusura della biblioteca.|Per le urgenze indica l’azione e la scadenza.
FYP|Su TikTok, FYP indica il feed Per te. In ambito universitario può riferirsi a un progetto finale.|Il video è apparso nei suggerimenti.|L’hashtag FYP non garantisce la diffusione.`,
hi:`WDYM|« What do you mean? » का अर्थ है आप क्या कहना चाहते हैं। यह स्पष्टीकरण, आश्चर्य या उलझन दिखा सकता है।|व्यक्ति मीटिंग का नया समय जानना चाहता है।|ज़रूरी बातचीत में स्पष्ट सवाल लिखें।
IKR|« I know, right? » उत्साह के साथ सहमति या समान प्रतिक्रिया दिखाता है।|दोनों पाठक अंत से हैरान हुए।|सहमति किसी तथ्य का स्वतंत्र प्रमाण नहीं है।
ICYMI|« In case you missed it » ऐसी जानकारी दोबारा बताने के लिए है जो सामने वाला पहले न देख पाया हो।|भेजने वाला लाइब्रेरी बंद होने का समय याद दिलाता है।|ज़रूरी सूचना में काम और समय-सीमा साफ़ लिखें।
FYP|TikTok पर FYP का अर्थ For You फ़ीड है। कॉलेज में इसके अक्षर final-year project के लिए भी हो सकते हैं।|वीडियो सुझावों की फ़ीड में आया।|FYP हैशटैग पहुँच की गारंटी नहीं देता।`,
id:`WDYM|« What do you mean? » meminta penjelasan dan bisa menyatakan kebingungan atau kejutan.|Orang tersebut ingin tahu jadwal rapat yang baru.|Dalam percakapan penting, ajukan pertanyaan yang spesifik.
IKR|« I know, right? » menyatakan persetujuan antusias atau reaksi yang sama.|Kedua pembaca terkejut dengan bagian akhir.|Persetujuan bukan verifikasi fakta secara mandiri.
ICYMI|« In case you missed it » memperkenalkan informasi yang mungkin belum dilihat penerima.|Pengirim mengingatkan jam tutup perpustakaan.|Untuk pesan mendesak, sebutkan tindakan dan tenggat.
FYP|Di TikTok, FYP adalah feed For You. Di kampus singkatan ini juga dapat berarti proyek tahun terakhir.|Video muncul di feed rekomendasi.|Tagar FYP tidak menjamin jangkauan.`,
tr:`WDYM|« What do you mean? » açıklama ister; şaşkınlık veya kafa karışıklığını da ifade edebilir.|Kişi toplantının yeni saatini öğrenmek istiyor.|Önemli konuşmalarda somut soruyu açıkça yazın.
IKR|« I know, right? » coşkulu bir katılma veya ortak tepki ifadesidir.|İki okur da sona şaşırmış.|Katılmak, bir gerçeği bağımsız olarak doğrulamak değildir.
ICYMI|« In case you missed it » alıcının gözden kaçırmış olabileceği bilgiyi sunar.|Gönderen kütüphanenin kapanış saatini hatırlatıyor.|Acil mesajlarda eylemi ve son tarihi belirtin.
FYP|TikTok'ta FYP For You akışıdır. Üniversitede bitirme projesi anlamına da gelebilir.|Video öneri akışında karşısına çıkmış.|FYP etiketi erişimi garanti etmez.`,
ar:`WDYM|تعني « What do you mean? » ماذا تقصد؟ وقد تعبّر عن الاستغراب أو طلب التوضيح.|يريد الشخص معرفة الموعد الجديد للاجتماع.|في المحادثات المهمة، اكتب السؤال المحدد بوضوح.
IKR|تعبّر « I know, right? » عن موافقة حماسية أو رد فعل مشترك.|تفاجأ القارئان بنهاية القصة.|الموافقة ليست دليلاً مستقلاً على صحة المعلومة.
ICYMI|تقدّم « In case you missed it » معلومة ربما لم يطّلع عليها المتلقي من قبل.|يذكّر المرسل بوقت إغلاق المكتبة.|في المعلومات العاجلة، اذكر الإجراء والموعد بوضوح.
FYP|يشير FYP في تيك توك إلى صفحة For You، وقد يعني في الجامعة مشروع السنة النهائية.|ظهر الفيديو في موجز التوصيات.|لا يضمن الوسم FYP انتشار المحتوى.`,
ja:`WDYM|「What do you mean?」の略で、説明を求めたり驚きや困惑を表したりします。|相手は会議の新しい時刻を確認したいのです。|重要な話では具体的な質問を書きましょう。
IKR|「I know, right?」の略で、強い共感や同じ反応を表します。|二人とも物語の結末に驚きました。|共感は事実を独立に確認した証拠ではありません。
ICYMI|「In case you missed it」の略で、相手が見落とした可能性のある情報を伝えます。|図書館の閉館時刻を改めて知らせています。|急ぎの場合は必要な行動と期限を明記しましょう。
FYP|TikTokではFor Youフィードを指します。大学では最終学年の課題を表すこともあります。|おすすめフィードに動画が表示されたという意味です。|FYPのハッシュタグは拡散を保証しません。`,
zh:`WDYM|是 « What do you mean? » 的缩写，用来询问对方是什么意思，也可能表达惊讶或困惑。|对方想确认会议的新时间。|重要沟通中直接写出具体问题。
IKR|是 « I know, right? » 的缩写，表示强烈赞同或共同感受。|两位读者都对结局感到意外。|赞同并不代表独立核实事实。
ICYMI|是 « In case you missed it » 的缩写，用于提醒对方可能错过的信息。|发送者再次提醒图书馆的闭馆时间。|紧急消息应明确行动和截止时间。
FYP|在 TikTok 指 For You 推荐页面，在大学语境中也可能指毕业项目。|视频出现在推荐信息流中。|FYP 标签并不能保证曝光量。`,
ru:`WDYM|« What do you mean? » означает «Что ты имеешь в виду?» и может передавать удивление или непонимание.|Собеседник хочет уточнить новое время встречи.|В важных разговорах задавайте конкретный вопрос.
IKR|« I know, right? » выражает эмоциональное согласие или общую реакцию.|Оба читателя удивлены концовкой.|Согласие не является независимым подтверждением факта.
ICYMI|« In case you missed it » представляет информацию, которую получатель мог пропустить.|Отправитель напоминает время закрытия библиотеки.|В срочном сообщении укажите действие и срок.
FYP|В TikTok FYP означает ленту For You, а в университете может обозначать выпускной проект.|Видео появилось в ленте рекомендаций.|Хештег FYP не гарантирует охват.`,
ko:`WDYM|« What do you mean? »의 줄임말로, 무슨 뜻인지 묻거나 놀람과 혼란을 나타냅니다.|상대방은 회의가 변경된 시간을 확인하려고 합니다.|중요한 대화에서는 궁금한 내용을 구체적으로 질문하세요.
IKR|« I know, right? »의 줄임말로 강한 동의나 공감을 표현합니다.|두 독자 모두 결말에 놀랐습니다.|동의가 독립적으로 사실을 확인했다는 의미는 아닙니다.
ICYMI|« In case you missed it »의 줄임말로 상대방이 놓쳤을 수 있는 정보를 알려 줍니다.|발신자가 도서관 폐관 시간을 다시 알립니다.|긴급한 정보에는 필요한 행동과 기한을 명시하세요.
FYP|TikTok에서 FYP는 For You 추천 피드입니다. 대학에서는 졸업 프로젝트를 뜻할 수도 있습니다.|영상이 추천 피드에 나타났습니다.|FYP 해시태그가 노출을 보장하지는 않습니다.`,
fi:`WDYM|« What do you mean? » pyytää selvennystä ja voi ilmaista hämmästystä tai hämmennystä.|Henkilö haluaa tietää kokouksen uuden ajan.|Kysy tärkeissä asioissa täsmällinen kysymys.
IKR|« I know, right? » ilmaisee innostunutta samanmielisyyttä tai yhteistä reaktiota.|Molemmat lukijat yllättyivät lopusta.|Samanmielisyys ei ole riippumaton todiste tosiasiasta.
ICYMI|« In case you missed it » esittelee tiedon, jonka vastaanottaja on saattanut ohittaa.|Lähettäjä muistuttaa kirjaston sulkemisajasta.|Kiireellisessä viestissä kerro toimenpide ja määräaika.
FYP|TikTokissa FYP viittaa For You -syötteeseen. Opiskelussa se voi tarkoittaa lopputyötä.|Video ilmestyi suositussyötteeseen.|FYP-tunniste ei takaa näkyvyyttä.`,
fil:`WDYM|Ang « What do you mean? » ay humihingi ng paglilinaw at maaaring magpahayag ng pagtataka o pagkalito.|Gustong malaman ng tao ang bagong oras ng meeting.|Sa mahalagang usapan, itanong ang partikular na detalye.
IKR|Ang « I know, right? » ay masiglang pagsang-ayon o parehong reaksyon.|Parehong nagulat ang dalawang mambabasa sa katapusan.|Ang pagsang-ayon ay hindi hiwalay na pagpapatunay ng impormasyon.
ICYMI|Ang « In case you missed it » ay nagpapakilala ng impormasyong maaaring hindi nakita ng kausap.|Ipinaaalala ng sender ang oras ng pagsasara ng library.|Kung urgent, sabihin ang kailangang gawin at deadline.
FYP|Sa TikTok, ang FYP ay For You feed. Sa kolehiyo, maaari rin itong final-year project.|Lumitaw ang video sa recommendation feed.|Hindi garantiya ng reach ang FYP hashtag.`
};
export const batch5=Object.fromEntries(Object.entries(raw).map(([l,rows])=>[l,Object.fromEntries(rows.split("\n").map(line=>{const [term,meaning,interpretation,note]=line.split("|");return [term,{meaning,interpretation,note}]}))]));
