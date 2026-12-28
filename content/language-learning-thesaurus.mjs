// Existing English thesaurus words, now with meaning-specific localized guidance.
const keys=["start","finish","continue","explain"];
const rows={
fr:[
"Commencer une activité ou un processus.|Commence est formel ; initiate convient à un processus ; launch à un projet ou un produit. Stop ne veut pas forcément dire terminer.",
"Amener une tâche ou une activité à son terme.|Complete insiste sur l'achèvement ; finalize sur les derniers détails ; wrap up est informel. Stop permet un arrêt avant la fin.",
"Poursuivre une activité ou la reprendre après une interruption.|Resume suppose une interruption ; persist insiste sur l'effort malgré les difficultés ; proceed peut introduire l'étape suivante.",
"Rendre quelque chose compréhensible à l'aide de raisons, de détails ou d'instructions.|Clarify lève une ambiguïté ; describe donne des caractéristiques ; illustrate donne un exemple ; elaborate on développe."
],
de:[
"Eine Tätigkeit oder einen Vorgang beginnen.|Commence ist formell; initiate passt zu Vorgängen; launch zu neuen Projekten. Stop kann ein vorzeitiges Aufhören meinen.",
"Eine Tätigkeit oder Aufgabe zu Ende bringen.|Complete betont den Abschluss; finalize die letzten Einzelheiten; wrap up ist umgangssprachlich. Stop kann auch vor dem Abschluss erfolgen.",
"Eine Tätigkeit fortsetzen oder nach einer Unterbrechung wieder aufnehmen.|Resume setzt eine Unterbrechung voraus; persist betont Durchhaltevermögen; proceed bezeichnet häufig den nächsten Schritt.",
"Etwas mit Gründen, Einzelheiten oder Anweisungen verständlich machen.|Clarify beseitigt Unklarheit; describe beschreibt Merkmale; illustrate veranschaulicht; elaborate on führt etwas genauer aus."
],
es:[
"Comenzar una actividad o un proceso.|Commence es formal; initiate encaja con procesos; launch con proyectos nuevos. Stop puede indicar una interrupción antes del final.",
"Llevar una tarea o actividad a su conclusión.|Complete enfatiza que queda terminada; finalize, los últimos detalles; wrap up es informal. Stop no implica necesariamente acabar.",
"Seguir haciendo algo o retomarlo después de una interrupción.|Resume implica que hubo una pausa; persist destaca el esfuerzo pese a la dificultad; proceed suele introducir el siguiente paso.",
"Hacer que algo sea comprensible mediante razones, detalles o instrucciones.|Clarify resuelve una duda; describe expone características; illustrate aporta un ejemplo; elaborate on amplía la explicación."
],
pt:[
"Começar uma atividade ou um processo.|Commence é formal; initiate combina com processos; launch com projetos novos. Stop pode significar parar antes do fim.",
"Levar uma tarefa ou atividade até sua conclusão.|Complete enfatiza o término; finalize os detalhes finais; wrap up é informal. Stop nem sempre significa terminar.",
"Prosseguir com algo ou retomá-lo depois de uma interrupção.|Resume pressupõe uma pausa; persist enfatiza esforço apesar das dificuldades; proceed pode introduzir a próxima etapa.",
"Tornar algo compreensível com razões, detalhes ou instruções.|Clarify resolve dúvidas; describe apresenta características; illustrate mostra um exemplo; elaborate on acrescenta detalhes."
],
nl:[
"Een activiteit of proces beginnen.|Commence is formeel; initiate past bij processen; launch bij nieuwe projecten. Stop kan betekenen dat iets nog niet klaar is.",
"Een activiteit of taak voltooien.|Complete legt nadruk op voltooiing; finalize op de laatste details; wrap up is informeel. Stop hoeft niet te betekenen dat iets af is.",
"Iets blijven doen of na een onderbreking hervatten.|Resume veronderstelt een pauze; persist benadrukt volhouden; proceed wijst vaak op een volgende stap.",
"Iets begrijpelijk maken met redenen, details of instructies.|Clarify neemt onduidelijkheid weg; describe beschrijft kenmerken; illustrate geeft een voorbeeld; elaborate on werkt iets verder uit."
],
it:[
"Cominciare un'attività o un processo.|Commence è formale; initiate si usa per processi o azioni; launch per nuovi progetti. Stop può indicare un'interruzione anticipata.",
"Portare a termine un'attività o un compito.|Complete sottolinea il completamento; finalize gli ultimi dettagli; wrap up è informale. Stop non implica necessariamente la conclusione.",
"Proseguire un'attività o riprenderla dopo un'interruzione.|Resume presuppone una pausa; persist sottolinea la perseveranza; proceed spesso introduce il passo successivo.",
"Rendere qualcosa comprensibile con motivi, dettagli o istruzioni.|Clarify elimina un dubbio; describe presenta caratteristiche; illustrate mostra un esempio; elaborate on approfondisce."
],
hi:[
"किसी गतिविधि या प्रक्रिया को शुरू करना।|Commence अधिक औपचारिक है; initiate प्रक्रिया के लिए उचित है; launch नए प्रोजेक्ट के लिए। Stop का अर्थ बीच में रुकना भी हो सकता है।",
"किसी काम को पूरा करना।|Complete काम पूरा होने पर जोर देता है; finalize अंतिम विवरण तय करना है; wrap up अनौपचारिक है। Stop में काम अधूरा भी रह सकता है।",
"काम जारी रखना या रुकने के बाद उसे फिर शुरू करना।|Resume में पहले विराम हुआ होता है; persist मुश्किल के बावजूद लगे रहना है; proceed अक्सर अगला कदम बताता है।",
"कारण, विवरण या निर्देश देकर बात समझने योग्य बनाना।|Clarify अस्पष्टता दूर करना है; describe विशेषताएँ बताना; illustrate उदाहरण देना; elaborate on विस्तार से बताना है।"
],
id:[
"Memulai suatu kegiatan atau proses.|Commence lebih formal; initiate cocok untuk proses; launch untuk proyek baru. Stop bisa berarti berhenti sebelum selesai.",
"Menyelesaikan kegiatan atau tugas hingga tuntas.|Complete menekankan penyelesaian; finalize detail akhir; wrap up bersifat informal. Stop belum tentu berarti selesai.",
"Meneruskan kegiatan atau melanjutkannya setelah jeda.|Resume menyiratkan jeda; persist menekankan ketekunan; proceed sering menandai tahap berikutnya.",
"Membuat sesuatu mudah dipahami dengan alasan, rincian, atau petunjuk.|Clarify menghilangkan keraguan; describe menjelaskan ciri; illustrate memberi contoh; elaborate on menambah rincian."
],
tr:[
"Bir etkinliğe veya sürece başlamak.|Commence resmîdir; initiate süreçlere, launch yeni projelere uygundur. Stop tamamlamadan bırakmayı da ifade edebilir.",
"Bir etkinliği veya görevi tamamlamak.|Complete bitirmeyi, finalize son ayrıntıları, wrap up gündelik bir bitirişi vurgular. Stop her zaman tamamlamak değildir.",
"Bir işi sürdürmek ya da aradan sonra yeniden başlamak.|Resume ara verilmiş olmasını, persist zorluğa rağmen devamı, proceed çoğunlukla sonraki adımı ifade eder.",
"Bir şeyi nedenler, ayrıntılar veya yönergelerle anlaşılır kılmak.|Clarify belirsizliği giderir; describe özellikleri anlatır; illustrate örnekle açıklar; elaborate on ayrıntı ekler."
],
ar:[
"بدء نشاط أو عملية.|تأتي commence بأسلوب رسمي، وinitiate تناسب بدء عملية، وlaunch إطلاق مشروع. قد تعني stop التوقف قبل الإنجاز.",
"إتمام نشاط أو مهمة.|تؤكد complete اكتمال العمل، وfinalize حسم التفاصيل الأخيرة، وwrap up تعبير غير رسمي. لا تعني stop الإتمام بالضرورة.",
"مواصلة نشاط أو استئنافه بعد توقف.|تشير resume إلى الاستئناف بعد انقطاع، وpersist إلى المثابرة رغم الصعوبات، وproceed إلى الانتقال للخطوة التالية غالبًا.",
"جعل أمر ما مفهومًا بالأسباب أو التفاصيل أو التعليمات.|تزيل clarify الالتباس، وتصف describe السمات، وتوضح illustrate بمثال، وتضيف elaborate on تفاصيل."
],
ja:[
"活動や過程を始めること。|Commence は改まった表現、initiate は過程や行動を開始する場合、launch は新事業などに適します。Stop は途中でやめる場合もあります。",
"活動や課題を終わらせること。|Complete は完了、finalize は最後の詳細を確定すること、wrap up は会話的な表現です。Stop は完了を意味しないことがあります。",
"活動を続ける、または中断後に再開すること。|Resume は中断からの再開、persist は困難の中で続けること、proceed は次の段階に進むことを表す場合が多いです。",
"理由や詳細、手順を示して理解できるようにすること。|Clarify は曖昧さを解消し、describe は特徴を述べ、illustrate は例で示し、elaborate on は詳しく説明します。"
],
zh:[
"开始一项活动或过程。|Commence 较正式；initiate 适合启动过程；launch 适合推出新项目。Stop 也可能表示尚未完成就停止。",
"完成一项活动或任务。|Complete 强调完成；finalize 强调确定最后细节；wrap up 较口语。Stop 不一定表示做完。",
"继续某项活动，或者在中断后恢复。|Resume 指暂停后恢复；persist 强调克服困难坚持；proceed 常指进入下一步骤。",
"通过理由、细节或说明让别人理解某件事。|Clarify 消除疑惑；describe 描述特点；illustrate 用例子说明；elaborate on 进一步展开。"
],
ru:[
"Начать действие или процесс.|Commence звучит официально; initiate подходит для запуска процесса; launch — нового проекта. Stop может означать остановку до завершения.",
"Довести занятие или задачу до конца.|Complete подчёркивает завершённость; finalize — последние детали; wrap up разговорное. Stop не обязательно означает завершение.",
"Продолжать действие или возобновить его после перерыва.|Resume предполагает перерыв; persist подчёркивает упорство; proceed часто означает переход к следующему шагу.",
"Сделать что-либо понятным с помощью причин, деталей или инструкций.|Clarify устраняет неясность; describe описывает особенности; illustrate показывает на примере; elaborate on добавляет подробности."
],
ko:[
"활동이나 과정을 시작하는 것.|Commence는 격식 있는 표현, initiate는 과정의 시작, launch는 새 프로젝트의 시작에 어울립니다. Stop은 완료 전 중단을 뜻할 수도 있습니다.",
"활동이나 과제를 끝까지 마치는 것.|Complete는 완성, finalize는 마지막 세부 사항 결정, wrap up은 일상적인 마무리를 강조합니다. Stop은 반드시 완료를 뜻하지 않습니다.",
"활동을 계속하거나 중단 후 다시 시작하는 것.|Resume은 재개, persist는 어려움 속에서도 계속함, proceed는 다음 단계로 넘어가는 것을 주로 나타냅니다.",
"이유나 세부 정보, 지시를 통해 이해할 수 있게 만드는 것.|Clarify는 모호함을 해소하고, describe는 특징을 묘사하며, illustrate는 예를 들고, elaborate on은 상세히 설명합니다."
],
fi:[
"Aloittaa toiminta tai prosessi.|Commence on muodollinen; initiate sopii prosessiin; launch uuden hankkeen aloittamiseen. Stop voi tarkoittaa lopettamista ennen valmistumista.",
"Saattaa toiminta tai tehtävä loppuun.|Complete korostaa valmistumista, finalize viimeisiä yksityiskohtia ja wrap up on arkinen. Stop ei välttämättä tarkoita tehtävän valmistumista.",
"Jatkaa toimintaa tai palata siihen keskeytyksen jälkeen.|Resume edellyttää taukoa; persist korostaa sinnikkyyttä; proceed viittaa usein seuraavaan vaiheeseen.",
"Tehdä asia ymmärrettäväksi perusteluilla, yksityiskohdilla tai ohjeilla.|Clarify poistaa epäselvyyttä; describe kuvailee; illustrate havainnollistaa esimerkillä; elaborate on lisää yksityiskohtia."
],
fil:[
"Magsimula ng gawain o proseso.|Mas pormal ang commence; initiate para sa proseso; launch para sa bagong proyekto. Maaaring tumigil bago matapos kapag stop.",
"Tapusin ang isang gawain o aktibidad.|Ang complete ay pagtiyak na tapos na; finalize ay pag-aayos ng huling detalye; impormal ang wrap up. Hindi laging tapos ang gawain kapag stop.",
"Magpatuloy sa ginagawa o bumalik dito pagkatapos ng pahinga.|Ang resume ay pagpapatuloy matapos huminto; persist ay pagpupursige; proceed ay madalas na paglipat sa susunod na hakbang.",
"Gawing madaling maunawaan ang isang bagay sa pamamagitan ng dahilan, detalye, o tagubilin.|Ang clarify ay paglilinaw; describe ay paglalarawan; illustrate ay pagbibigay ng halimbawa; elaborate on ay pagdaragdag ng detalye."
]
};
export const learningLocalizedWords=Object.fromEntries(Object.entries(rows).map(([l,rs])=>[l,Object.fromEntries(rs.map((row,i)=>{const [meaning,note]=row.split("|");return [keys[i],{meaning,note}]}))]));
