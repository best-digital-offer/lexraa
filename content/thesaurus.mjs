import {gapVocabularyBase,gapVocabularyEnglish} from "./gap-vocabulary.mjs";
import {gapVocabularyLocalized} from "./gap-vocabulary-local.mjs";
import {synonymEnglish,synonymLocalized} from "./synonym-enrichment.mjs";
import {learningLocalizedWords} from "./language-learning-thesaurus.mjs";
import {priorityWords,priorityLocalizedWords} from "./priority-thesaurus.mjs";
// Meaning-specific synonyms, not interchangeable word lists. Examples are original.
export const words=[
["happy","adjective","Feeling pleased or satisfied with something.",["pleased","delighted","content","cheerful"],["unhappy","sad","disappointed"],"She was happy with the result.","Pleased fits a particular result; delighted is stronger. Content suggests quiet satisfaction, while cheerful describes a positive mood."],
["important","adjective","Having significance or deserving attention.",["significant","essential","crucial","major","key"],["unimportant","minor","trivial"],"It is important to confirm the deadline.","Essential means necessary; crucial suggests that the outcome depends on it. Significant may indicate importance without urgency."],
["good","adjective","Of satisfactory or high quality in a particular respect.",["excellent","effective","reliable","satisfactory","suitable"],["poor","bad","unsatisfactory"],"We received good advice about the schedule.","Effective suits a method that works; reliable fits a source or person you can depend on. Excellent is stronger than good. Use a different sense for good meaning morally right."],
["help","verb","To make a task easier or support someone in doing it.",["assist","support","aid","facilitate"],["hinder","obstruct","impede"],"Could you help me prepare the presentation?","Assist is slightly formal; support can include ongoing encouragement or resources. Facilitate is useful when making a process easier, not when doing every task yourself."],
["improve","verb","To make or become better.",["enhance","refine","strengthen","upgrade"],["worsen","diminish","deteriorate"],"The feedback helped us improve the report.","Refine means make careful adjustments; strengthen makes something more robust. Upgrade often refers to replacing a component or moving to a better version."],
["beautiful","adjective","Pleasant to look at or aesthetically appealing.",["lovely","elegant","attractive","stunning"],["unattractive","plain"],"The garden looked beautiful in the morning light.","Elegant suggests graceful simplicity; stunning indicates a strong visual impression. Plain can mean simple rather than unattractive, so context matters."],
["brave","adjective","Willing to face danger, fear or difficulty.",["courageous","bold","valiant","daring"],["fearful","timid","cowardly"],"It was brave of her to acknowledge the mistake.","Courageous can imply acting despite fear; daring often stresses taking a risk. Cowardly is a strong judgment, not a neutral description of someone who feels afraid."],
["difficult","adjective","Requiring considerable effort, skill or understanding.",["challenging","demanding","complex","hard"],["easy","simple","straightforward"],"This was a difficult question to answer.","Challenging often suggests a worthwhile task; complex describes interrelated parts; demanding emphasizes effort. Something can be complex without being hard for an expert."],
["quick","adjective","Done or happening in a short time.",["fast","rapid","swift","prompt"],["slow","gradual","delayed"],"Thank you for the quick response.","Prompt describes an action taken without delay; rapid describes high speed. Swift works for rapid action or movement."],
["clear","adjective","Easy to understand; free from confusion.",["understandable","explicit","straightforward","unambiguous"],["unclear","ambiguous","confusing"],"The instructions were clear enough to follow.","Explicit means directly stated. Unambiguous means having only one reasonable interpretation. Clear can also mean transparent, which is a separate sense."],
["small","adjective","Limited in size, amount or extent.",["little","compact","modest","tiny"],["large","big","substantial"],"We made a small adjustment to the plan.","Tiny emphasizes very little size; modest describes a limited scale without necessarily being physically small; compact is useful for something designed to fit into a small space."],
["strong","adjective","Able to withstand pressure or exert considerable force.",["powerful","sturdy","robust","resilient"],["weak","fragile","feeble"],"The box needed a strong handle.","Sturdy and robust suit physical construction or reliable systems; resilient describes the ability to recover. Strong can also refer to evidence, flavor or emotion."],
["interesting","adjective","Likely to attract and hold attention.",["engaging","intriguing","fascinating","thought-provoking"],["boring","uninteresting","dull"],"The speaker offered an interesting example.","Intriguing invites curiosity. Fascinating is stronger. Thought-provoking suggests an idea worth reflecting on, rather than simply entertaining."],
["useful","adjective","Practical or helpful for a particular purpose.",["helpful","practical","valuable","handy"],["useless","unhelpful","impractical"],"The checklist was useful during the review.","Handy is informal and suggests convenience; valuable can mean offering significant benefit, even if not immediately practical."],
["calm","adjective","Not agitated, anxious or excited.",["composed","relaxed","tranquil","collected"],["agitated","anxious","restless"],"She remained calm during the discussion.","Composed and collected emphasize self-control. Relaxed suggests ease. Tranquil often describes a place or atmosphere."],
["honest","adjective","Truthful and not deliberately misleading.",["truthful","sincere","candid","forthright"],["dishonest","deceitful","misleading"],"We appreciated his honest feedback.","Candid suggests openness; forthright suggests directness. Sincere emphasizes genuine feeling, which is distinct from factual accuracy."],
["careful","adjective","Giving attention to avoid mistakes or harm.",["cautious","attentive","meticulous","thoughtful"],["careless","reckless","inattentive"],"Please be careful when checking the names.","Meticulous stresses exact detail; cautious emphasizes avoiding risk. Thoughtful may mean considering how others feel, not just avoiding mistakes."],
["kind","adjective","Considerate or helpful toward others.",["considerate","caring","compassionate","thoughtful"],["unkind","cruel","inconsiderate"],"It was kind of you to make time for us.","Compassionate emphasizes concern for suffering. Considerate means accounting for others' needs. Kind also has a noun sense, meaning a type."],
["start","verb","To begin an activity or process.",["begin","commence","initiate","launch"],["finish","end","stop"],"We will start the meeting at nine.","Commence is formal; initiate suits a process or action; launch fits a new project or product. Finish means complete, while stop may mean ending before completion."],
["finish","verb","To bring an activity or task to completion.",["complete","conclude","finalize","wrap up"],["begin","start","initiate"],"We need to finish the draft before Friday.","Finalize implies settling remaining details. Conclude fits meetings or discussions. Wrap up is informal. Stopping a task is not necessarily finishing it."]
,...priorityWords,...gapVocabularyBase].map(([word,pos,meaning,synonyms,antonyms,example,note])=>({word,pos,meaning,synonyms,antonyms,example,note,...synonymEnglish[word],...gapVocabularyEnglish[word]}));
const raw={
fr:`happy|Content ou satisfait d’un résultat.|Pleased indique la satisfaction; delighted est plus fort; content exprime un bien-être tranquille.
important|Qui mérite de l’attention ou a du poids.|Essential signifie indispensable; crucial implique que l’issue dépend de ce point.
good|D’une qualité satisfaisante dans un contexte donné.|Reliable convient à ce qui est fiable; effective à ce qui fonctionne; excellent renforce l’éloge.
help|Rendre une tâche plus facile ou soutenir une personne.|Assist est plutôt formel; support peut désigner un accompagnement durable; facilitate concerne un processus.
improve|Rendre meilleur ou devenir meilleur.|Refine signifie affiner; strengthen signifie renforcer; upgrade suggère une mise à niveau.
beautiful|Agréable à regarder, esthétiquement séduisant.|Elegant évoque la grâce; stunning une forte impression visuelle; lovely est plus doux.
brave|Disposé à affronter la peur ou une difficulté.|Courageous implique souvent d’agir malgré la peur; daring insiste sur la prise de risque.
difficult|Qui exige des efforts ou des connaissances.|Challenging peut être stimulant; complex décrit plusieurs éléments liés; demanding insiste sur l’effort.`,
de:`happy|Erfreut oder zufrieden mit etwas.|Pleased passt zu einem Ergebnis; delighted ist stärker; content beschreibt ruhige Zufriedenheit.
important|Bedeutsam oder beachtenswert.|Essential heißt notwendig; crucial betont, dass ein Ergebnis davon abhängt.
good|In einer bestimmten Hinsicht von zufriedenstellender Qualität.|Reliable bedeutet zuverlässig; effective wirksam; excellent hebt die Qualität stärker hervor.
help|Jemandem eine Aufgabe erleichtern oder Unterstützung geben.|Assist klingt formeller; support kann längerfristige Hilfe meinen; facilitate erleichtert einen Ablauf.
improve|Etwas besser machen oder besser werden.|Refine heißt verfeinern; strengthen verstärken; upgrade auf eine bessere Version wechseln.
beautiful|Ästhetisch ansprechend oder schön anzusehen.|Elegant betont Anmut; stunning eine starke Wirkung; lovely klingt sanfter.
brave|Bereit, sich trotz Angst einer Schwierigkeit zu stellen.|Courageous betont Mut trotz Angst; daring hebt das Risiko hervor.
difficult|Mit erheblichem Aufwand oder Wissen verbunden.|Challenging kann positiv herausfordernd sein; complex beschreibt Zusammenhänge; demanding betont die Anstrengung.`,
es:`happy|Contento o satisfecho con algo.|Pleased expresa satisfacción; delighted es más intenso; content sugiere bienestar tranquilo.
important|Que tiene relevancia o merece atención.|Essential significa necesario; crucial indica que de ello depende el resultado.
good|De calidad satisfactoria en un contexto determinado.|Reliable significa fiable; effective se aplica a lo que funciona; excellent intensifica el elogio.
help|Facilitar una tarea o apoyar a alguien.|Assist es más formal; support puede ser apoyo continuo; facilitate se centra en el proceso.
improve|Hacer que algo mejore o volverse mejor.|Refine implica pulir; strengthen reforzar; upgrade cambiar a una versión superior.
beautiful|Agradable a la vista o estéticamente atractivo.|Elegant sugiere gracia; stunning una impresión intensa; lovely es más suave.
brave|Dispuesto a afrontar el miedo o una dificultad.|Courageous destaca actuar pese al miedo; daring destaca asumir un riesgo.
difficult|Que requiere un esfuerzo o conocimiento considerables.|Challenging puede ser un reto positivo; complex tiene partes relacionadas; demanding exige esfuerzo.`,
pt:`happy|Contente ou satisfeito com algo.|Pleased expressa satisfação; delighted é mais intenso; content sugere tranquilidade.
important|Que tem relevância ou merece atenção.|Essential significa indispensável; crucial indica que o resultado depende disso.
good|De qualidade satisfatória em determinado contexto.|Reliable significa confiável; effective significa eficaz; excellent expressa um elogio maior.
help|Facilitar uma tarefa ou apoiar alguém.|Assist é mais formal; support pode indicar apoio contínuo; facilitate enfatiza o processo.
improve|Tornar algo melhor ou melhorar.|Refine significa aperfeiçoar detalhes; strengthen reforçar; upgrade atualizar para uma versão superior.
beautiful|Agradável à vista ou esteticamente atraente.|Elegant sugere graça; stunning causa forte impressão; lovely é mais suave.
brave|Disposto a enfrentar medo ou dificuldade.|Courageous destaca agir apesar do medo; daring enfatiza correr riscos.
difficult|Que exige esforço ou conhecimento considerável.|Challenging pode ser um desafio positivo; complex tem partes interligadas; demanding exige esforço.`,
nl:`happy|Blij of tevreden over iets.|Pleased past bij tevredenheid; delighted is sterker; content duidt rustige voldoening aan.
important|Van betekenis of aandacht waard.|Essential betekent noodzakelijk; crucial geeft aan dat een uitkomst ervan afhangt.
good|In een bepaald opzicht van voldoende of hoge kwaliteit.|Reliable is betrouwbaar; effective is doeltreffend; excellent is sterker dan good.
help|Een taak makkelijker maken of iemand ondersteunen.|Assist is formeler; support kan langdurige steun betekenen; facilitate draait om een proces.
improve|Iets beter maken of beter worden.|Refine betekent verfijnen; strengthen versterken; upgrade overstappen op een betere versie.
beautiful|Mooi om te zien of esthetisch aantrekkelijk.|Elegant benadrukt gratie; stunning maakt grote indruk; lovely is zachter.
brave|Bereid om angst of moeilijkheden tegemoet te treden.|Courageous benadrukt handelen ondanks angst; daring benadrukt risico.
difficult|Vraagt veel inspanning of kennis.|Challenging kan een positieve uitdaging zijn; complex heeft samenhangende onderdelen; demanding vraagt veel inzet.`,
it:`happy|Contento o soddisfatto di qualcosa.|Pleased indica soddisfazione; delighted è più intenso; content suggerisce serenità.
important|Di rilievo o meritevole di attenzione.|Essential significa indispensabile; crucial indica che l'esito dipende da quel fattore.
good|Di qualità soddisfacente in un determinato contesto.|Reliable significa affidabile; effective efficace; excellent esprime un elogio maggiore.
help|Facilitare un compito o sostenere qualcuno.|Assist è più formale; support può indicare aiuto continuo; facilitate riguarda un processo.
improve|Rendere migliore o diventare migliore.|Refine significa perfezionare; strengthen rafforzare; upgrade passare a una versione superiore.
beautiful|Gradevole alla vista o esteticamente attraente.|Elegant suggerisce grazia; stunning forte impressione; lovely è più delicato.
brave|Disposto ad affrontare paura o difficoltà.|Courageous sottolinea agire nonostante la paura; daring evidenzia il rischio.
difficult|Che richiede notevole sforzo o competenza.|Challenging può essere stimolante; complex riguarda parti interconnesse; demanding sottolinea lo sforzo.`,
hi:`happy|किसी बात से प्रसन्न या संतुष्ट होना।|Pleased किसी परिणाम की संतुष्टि है; delighted अधिक तीव्र खुशी और content शांत संतोष बताता है।
important|जिसका महत्व हो या जिस पर ध्यान देना चाहिए।|Essential अनिवार्य है; crucial बताता है कि परिणाम उस बात पर निर्भर है।
good|किसी संदर्भ में संतोषजनक या अच्छी गुणवत्ता वाला।|Reliable भरोसेमंद है; effective कारगर है; excellent अधिक प्रशंसा दर्शाता है।
help|किसी का काम आसान बनाना या सहायता देना।|Assist थोड़ा औपचारिक है; support लगातार मदद भी हो सकती है; facilitate प्रक्रिया आसान बनाता है।
improve|बेहतर बनाना या बेहतर होना।|Refine बारीक सुधार है; strengthen मज़बूत करना है; upgrade बेहतर संस्करण अपनाना है।
beautiful|दिखने में सुंदर या कलात्मक रूप से आकर्षक।|Elegant में शालीनता है; stunning बहुत प्रभावशाली है; lovely हल्की, स्नेहपूर्ण प्रशंसा है।
brave|भय या कठिनाई का सामना करने को तैयार।|Courageous डर के बावजूद कदम उठाना है; daring जोखिम उठाने पर ज़ोर देता है।
difficult|जिसके लिए काफी मेहनत या समझ चाहिए।|Challenging सकारात्मक चुनौती भी हो सकती है; complex में जुड़े हुए हिस्से हैं; demanding मेहनत पर ज़ोर देता है।`,
id:`happy|Merasa senang atau puas terhadap sesuatu.|Pleased menandakan kepuasan; delighted lebih kuat; content berarti puas dengan tenang.
important|Memiliki arti penting atau layak diperhatikan.|Essential berarti diperlukan; crucial berarti hasilnya bergantung pada hal itu.
good|Memiliki mutu memuaskan dalam konteks tertentu.|Reliable dapat diandalkan; effective berhasil mencapai tujuan; excellent lebih kuat daripada good.
help|Memudahkan tugas atau mendukung orang lain.|Assist lebih formal; support bisa berarti dukungan berkelanjutan; facilitate memudahkan proses.
improve|Membuat atau menjadi lebih baik.|Refine memperhalus; strengthen memperkuat; upgrade beralih ke versi yang lebih baik.
beautiful|Enak dipandang atau menarik secara estetis.|Elegant menonjolkan keanggunan; stunning kesan kuat; lovely lebih lembut.
brave|Bersedia menghadapi rasa takut atau kesulitan.|Courageous menekankan tindakan meski takut; daring menekankan risiko.
difficult|Memerlukan usaha atau pemahaman yang besar.|Challenging bisa menjadi tantangan positif; complex memiliki bagian terkait; demanding menuntut usaha.`,
tr:`happy|Bir şeyden memnun veya mutlu olmak.|Pleased memnuniyeti, delighted daha güçlü sevinci, content sakin hoşnutluğu anlatır.
important|Önem taşıyan veya dikkat gerektiren.|Essential gerekli; crucial ise sonucun ona bağlı olduğunu belirtir.
good|Belirli bir açıdan yeterli ya da yüksek kaliteye sahip.|Reliable güvenilir; effective etkili; excellent daha güçlü övgüdür.
help|Bir işi kolaylaştırmak veya birine destek olmak.|Assist daha resmîdir; support süreklilik gösterebilir; facilitate süreci kolaylaştırır.
improve|Daha iyi duruma getirmek veya gelmek.|Refine ince ayar yapmak; strengthen güçlendirmek; upgrade daha iyi sürüme geçmektir.
beautiful|Göze hoş gelen veya estetik açıdan çekici.|Elegant zarif; stunning çarpıcı; lovely daha yumuşak bir övgüdür.
brave|Korku veya zorlukla yüzleşmeye hazır.|Courageous korkuya rağmen hareket etmeyi, daring risk almayı vurgular.
difficult|Çaba veya bilgi gerektiren.|Challenging olumlu bir meydan okuma olabilir; complex bağlantılı parçalara işaret eder; demanding çaba gerektirir.`,
ar:`happy|سعيد أو راضٍ عن أمر ما.|تدل pleased على الرضا عن نتيجة، وdelighted على فرح أشد، وcontent على قناعة هادئة.
important|ذو أهمية أو جدير بالاهتمام.|تعني essential أنه ضروري، وcrucial أن النتيجة تعتمد عليه.
good|ذو جودة مرضية في سياق معين.|تعني reliable أنه موثوق، وeffective أنه فعّال، وexcellent مدحاً أقوى.
help|تسهيل مهمة أو دعم شخص في إنجازها.|تبدو assist أكثر رسمية؛ وقد تدل support على دعم مستمر؛ أما facilitate فتركز على تسهيل العملية.
improve|جعل شيء أفضل أو تحسّنه.|تعني refine صقل التفاصيل، وstrengthen التقوية، وupgrade الانتقال إلى نسخة أفضل.
beautiful|جميل المنظر أو جذاب من الناحية الجمالية.|تشير elegant إلى الأناقة، وstunning إلى أثر بصري قوي، وlovely إلى إعجاب ألطف.
brave|مستعد لمواجهة الخوف أو الصعوبات.|تؤكد courageous التصرف رغم الخوف، بينما تركز daring على المجازفة.
difficult|يتطلب جهداً أو فهماً كبيراً.|قد تكون challenging تحدياً إيجابياً، وتدل complex على ترابط أجزاء، وdemanding على كثرة الجهد.`,
ja:`happy|物事をうれしく感じたり、満足している状態。|pleased は結果への満足、delighted は強い喜び、content は穏やかな満足を表します。
important|重要性があり、注意を払う価値がある。|essential は不可欠、crucial は結果を左右するほど重要という意味です。
good|特定の点で満足できる、または質が高い。|reliable は信頼できる、effective は有効、excellent はより強い称賛です。
help|仕事を楽にしたり、人を支援したりすること。|assist はややフォーマル、support は継続的な支援、facilitate は手順を円滑にすることです。
improve|物事をより良くする、または良くなること。|refine は細部を磨く、strengthen は強化する、upgrade はより良い版へ更新することです。
beautiful|見た目が美しい、または美的に魅力がある。|elegant は上品、stunning は強い印象、lovely は柔らかい称賛です。
brave|恐れや困難に立ち向かう意思がある。|courageous は恐れがあっても行動する勇気、daring は危険を取ることを強調します。
difficult|多くの努力や知識を必要とする。|challenging はやりがいのある課題にも使え、complex は複雑な構造、demanding は負担の大きさです。`,
zh:`happy|对某事感到高兴或满意。|pleased 表示对结果满意，delighted 表达更强烈的喜悦，content 表示平静的满足。
important|有重要意义或值得关注。|essential 表示必不可少，crucial 强调结果取决于此。
good|在特定方面具有令人满意或较高的质量。|reliable 表示可靠，effective 表示有效，excellent 的赞扬程度更强。
help|使任务更容易或给予他人支持。|assist 较正式，support 可指持续支持，facilitate 侧重帮助流程顺利进行。
improve|使事情变得更好，或自身好转。|refine 表示细致改进，strengthen 表示加强，upgrade 表示升级到更好的版本。
beautiful|外观赏心悦目或具有美感。|elegant 强调优雅，stunning 强调震撼的视觉印象，lovely 语气较柔和。
brave|愿意面对恐惧或困难。|courageous 强调即使害怕也采取行动，daring 侧重敢于冒险。
difficult|需要付出较多努力、知识或理解。|challenging 可以是积极的挑战，complex 指结构复杂，demanding 强调耗费精力。`,
ru:`happy|Радостный или довольный чем-либо.|Pleased выражает удовлетворение, delighted — сильную радость, content — спокойную удовлетворённость.
important|Имеющий значение или заслуживающий внимания.|Essential означает необходимый; crucial подчёркивает зависимость результата от этого фактора.
good|Удовлетворительного или высокого качества в определённом отношении.|Reliable — надёжный, effective — эффективный, excellent выражает более сильную похвалу.
help|Облегчать задачу или поддерживать человека.|Assist звучит формальнее; support может подразумевать длительную поддержку; facilitate облегчает процесс.
improve|Делать что-либо лучше или становиться лучше.|Refine — оттачивать детали, strengthen — укреплять, upgrade — переходить на улучшенную версию.
beautiful|Приятный внешне или эстетически привлекательный.|Elegant подчёркивает изящество, stunning — сильное впечатление, lovely звучит мягче.
brave|Готовый столкнуться со страхом или трудностями.|Courageous подчёркивает действие несмотря на страх, daring — готовность рисковать.
difficult|Требующий значительных усилий или знаний.|Challenging может быть интересным вызовом; complex описывает сложную структуру; demanding подчёркивает усилия.`,
ko:`happy|어떤 일에 기쁘거나 만족하는 상태.|pleased는 결과에 대한 만족, delighted는 더 강한 기쁨, content는 평온한 만족입니다.
important|의미가 크거나 주의를 기울일 가치가 있는.|essential은 필수적임을, crucial은 결과를 좌우할 정도임을 강조합니다.
good|특정 상황에서 만족스럽거나 품질이 좋은.|reliable은 신뢰할 수 있는, effective는 효과적인, excellent는 더 강한 칭찬입니다.
help|일을 쉽게 만들거나 누군가를 지원하는 것.|assist는 다소 격식 있고 support는 지속적 지원, facilitate는 절차를 원활하게 하는 것입니다.
improve|더 나아지게 하거나 개선되는 것.|refine은 세부를 다듬고 strengthen은 강화하며 upgrade는 더 나은 버전으로 전환하는 것입니다.
beautiful|보기에 아름답거나 미적으로 매력적인.|elegant는 우아함, stunning은 강렬한 인상, lovely는 부드러운 칭찬입니다.
brave|두려움이나 어려움에 맞설 준비가 된.|courageous는 두려움에도 행동하는 용기, daring은 위험을 감수하는 점을 강조합니다.
difficult|상당한 노력이나 이해가 필요한.|challenging은 긍정적인 도전일 수 있고 complex는 복잡한 구조, demanding은 큰 노력을 뜻합니다.`,
fi:`happy|Iloinen tai tyytyväinen johonkin.|Pleased kuvaa tyytyväisyyttä; delighted voimakkaampaa iloa; content rauhallista tyytyväisyyttä.
important|Merkityksellinen tai huomion arvoinen.|Essential tarkoittaa välttämätöntä; crucial korostaa, että lopputulos riippuu asiasta.
good|Tietyssä mielessä tyydyttävän tai korkean laatuinen.|Reliable tarkoittaa luotettavaa; effective toimivaa; excellent on voimakkaampi kehu.
help|Helpottaa tehtävää tai tukea jotakuta.|Assist on muodollisempi; support voi olla jatkuvaa tukea; facilitate helpottaa prosessia.
improve|Tehdä paremmaksi tai parantua.|Refine tarkoittaa hienosäätöä; strengthen vahvistamista; upgrade siirtymistä parempaan versioon.
beautiful|Silmää miellyttävä tai esteettisesti viehättävä.|Elegant viittaa tyylikkyyteen; stunning voimakkaaseen vaikutelmaan; lovely on lempeämpi kehu.
brave|Valmis kohtaamaan pelkoa tai vaikeuksia.|Courageous korostaa toimintaa pelosta huolimatta; daring riskin ottamista.
difficult|Paljon vaivaa tai ymmärrystä vaativa.|Challenging voi olla myönteinen haaste; complex kuvaa monimutkaista rakennetta; demanding vaivannäköä.`,
fil:`happy|Masaya o nasisiyahan sa isang bagay.|Ang pleased ay kasiyahan sa resulta; mas matindi ang delighted; ang content ay payapang kasiyahan.
important|May kabuluhan o dapat bigyan ng pansin.|Essential ay kailangan; crucial ay kapag nakasalalay rito ang resulta.
good|May sapat o mataas na kalidad sa partikular na konteksto.|Reliable ay maaasahan; effective ay mabisa; mas mataas ang papuri ng excellent.
help|Padaliin ang gawain o suportahan ang isang tao.|Mas pormal ang assist; maaaring tuloy-tuloy ang support; ang facilitate ay pagpapadali ng proseso.
improve|Gawing mas mabuti o bumuti.|Refine ay pagpapahusay ng detalye; strengthen ay pagpapatibay; upgrade ay paglipat sa mas magandang bersiyon.
beautiful|Maganda sa paningin o kaakit-akit sa estetika.|Elegant ay may pino at kaaya-ayang anyo; stunning ay matinding impresyon; lovely ay mas banayad.
brave|Handang humarap sa takot o hirap.|Courageous ay pagkilos kahit natatakot; daring ay pagbibigay-diin sa pagsasapalaran.
difficult|Nangangailangan ng malaking pagsisikap o kaalaman.|Challenging ay maaaring magandang hamon; complex ay maraming magkakaugnay na bahagi; demanding ay nangangailangan ng malaking pagsisikap.`
};
export const localizedWords=Object.fromEntries(Object.entries(raw).map(([l,rows])=>[l,{...Object.fromEntries(rows.split("\n").map(row=>{const [word,meaning,note]=row.split("|");return [word,{meaning,note}]})),...priorityLocalizedWords[l],...learningLocalizedWords[l],...synonymLocalized[l],...gapVocabularyLocalized[l]}]));
