import {nativeChatExpansion} from "./native-chat-expansion.mjs";
import {regionalNativeRows} from "./regional-native-expansion.mjs";
import {idResearchRows} from "./seo-research-expansion.mjs";
// Locale-only entries. These are original editorial explanations of local expressions.
// Native terms use unique locale-relative slugs; they are not claimed to translate an English entry.
const nativeRows={
fr:[
["MDR","mdr-signification","Mort de rire","MDR exprime l'amusement dans un SMS ou un commentaire. Il peut aussi marquer un ton léger après une maladresse, sans que l'auteur rie vraiment.","J'ai mis mes lunettes sur ma tête et je les cherchais partout, mdr.","L'auteur se moque gentiment de sa propre distraction.","Avec quelqu'un qui raconte une mauvaise nouvelle, une réponse MDR peut sembler insensible."],
["TKT","tkt-signification","T'inquiète (ne t'inquiète pas)","TKT est une formule brève pour rassurer son interlocuteur ou dire qu'un petit problème n'est pas grave. Elle peut aussi signifier que la personne va s'occuper d'une demande.","Désolée, j'arrive avec dix minutes de retard. — Tkt, je t'attends.","La réponse rassure la personne en retard.","TKT ne fixe pas de délai. Si l'enjeu est important, explique ce que tu vas faire."]
],
de:[
["HDL","hdl-bedeutung","Hab dich lieb","HDL drückt Zuneigung aus, oft am Ende einer privaten Nachricht. Das Kürzel kann unter Familienmitgliedern oder guten Freunden verwendet werden und muss keine Liebeserklärung sein.","Gute Reise, pass auf dich auf! HDL.","Die Nachricht verbindet einen Abschiedsgruß mit Zuneigung.","Bei unbekannten Kontakten oder formellen Nachrichten ist das Kürzel meistens unpassend."],
["LG","lg-bedeutung","Liebe Grüße","LG ist eine kurze Grußformel am Ende einer Nachricht. Sie passt ins persönliche Umfeld und in manche lockere berufliche Korrespondenz, je nach Beziehung.","Das Buch liegt morgen im Büro. LG, Nora.","Nora schließt ihre Mitteilung freundlich ab.","In einer formellen E-Mail ist eine ausgeschriebene Grußformel eine sichere Wahl."]
],
es:[
["TQM","tqm-significado","Te quiero mucho","TQM expresa cariño en un mensaje de texto. Puede aparecer entre familiares, amistades o parejas y no demuestra por sí solo una intención romántica.","Gracias por acompañarme hoy. TQM.","La persona agradece el gesto y expresa afecto.","Si no sabes qué grado de confianza existe, usa una frase de agradecimiento en vez de presuponer intimidad."],
["NTP","ntp-significado","No te preocupes","NTP se usa para tranquilizar a alguien o indicar que una dificultad no es un problema. Dependiendo del mensaje también puede sonar demasiado breve.","Perdón, no pude llamar. — Ntp, hablamos mañana.","La respuesta quita importancia al retraso y propone hablar otro día.","Si hay un problema que requiere solución, no basta con tranquilizar: explica el siguiente paso."]
],
pt:[
["VC","vc-significado","Você","VC costuma substituir você em conversas informais, sobretudo no português do Brasil. É uma abreviação gráfica, não um tratamento diferente.","Vc consegue enviar a foto mais tarde?","O remetente pergunta diretamente ao interlocutor se pode enviar a foto.","Em comunicações formais, prefira escrever a palavra completa e usar o tratamento adequado à relação."],
["VDD","vdd-significado","Verdade","VDD abrevia verdade e pode funcionar como uma resposta de concordância ou como parte de uma pergunta. Em « é vdd? », a pessoa pede confirmação.","O ônibus passa mais cedo hoje. — Vdd? Vou conferir o horário.","A pessoa ainda quer confirmar a informação.","Concordar por mensagem não comprova um fato; verifique a fonte quando for importante."]
],
nl:[
["FF","ff-betekenis","Even","FF is informele spelling voor even, bijvoorbeeld bij een korte handeling of een verzoek om te wachten. Het zegt niet precies hoe lang iets duurt.","Wacht ff, ik zoek de sleutel.","De afzender vraagt om een korte pauze.","In een afspraak of werkinstructie kun je beter een tijd noemen."],
["IDD","idd-betekenis","Inderdaad","IDD is een informele afkorting van inderdaad, vaak als bevestiging van een eerdere opmerking. Het is niet hetzelfde als onafhankelijk controleren of iets klopt.","Het pad is glad vandaag. — Idd, ik loop voorzichtig.","De tweede spreker herkent de situatie en past zijn gedrag aan.","Bij belangrijke informatie is een complete bevestiging duidelijker."]
],
it:[
["CMQ","cmq-significato","Comunque","CMQ è una forma abbreviata di comunque nei messaggi informali. Può introdurre un nuovo argomento oppure comunicare che una decisione resta valida nonostante un ostacolo.","Piove, ma cmq vengo a piedi.","La pioggia non cambia il programma della persona.","In scrittura professionale usa comunque per esteso."],
["TVB","tvb-significato","Ti voglio bene","TVB è un modo sintetico di esprimere affetto. Può essere rivolto a un amico, a un familiare o a una persona cara; il tipo di rapporto dipende dal contesto.","Grazie per essermi stata vicino. TVB.","Il messaggio esprime gratitudine e affetto.","Non interpretare automaticamente TVB come una dichiarazione sentimentale."]
],
hi:[
["bje","bje-meaning-in-hindi","बजे (baje)","रोमन हिंदी की अनौपचारिक चैट में bje को बजे के रूप में पढ़ा जा सकता है, विशेषकर किसी संख्या के बाद। इसकी कोई एक मानक वर्तनी नहीं है।","Kal 6 bje library ke bahar milte hain.","यहाँ मिलने का समय छह बजे है।","सुबह या शाम साफ़ न हो तो समय की पुष्टि करें।"],
["kr","kr-meaning-in-hindi","कर (kar)","रोमन हिंदी संदेशों में kr कभी-कभी कर का छोटा रूप होता है। इसका अर्थ पूरे वाक्य से समझना ज़रूरी है, क्योंकि दूसरी भाषा या विषय में यही अक्षर कुछ और भी हो सकते हैं।","Please file check kr lo.","व्यक्ति फ़ाइल की जाँच करने को कह रहा है।","काम के ज़रूरी संदेश में पूरा शब्द और स्पष्ट निर्देश लिखें।"]
],
id:[
["GPP","arti-gpp","Gak apa-apa / tidak apa-apa","GPP adalah bentuk singkat yang dipakai dalam chat santai untuk mengatakan bahwa sesuatu bukan masalah. Bisa berfungsi sebagai ungkapan penerimaan atau menenangkan seseorang.","Maaf belum sempat telepon. — Gpp, besok saja.","Penerima tidak mempermasalahkan telepon yang tertunda.","Jika masalah belum selesai, jangan hanya memberi balasan singkat; jelaskan apa yang perlu dilakukan."],
["BGT","arti-bgt","Banget","BGT menyingkat banget, kata informal untuk memberi penekanan. Biasanya mengikuti kata sifat atau penilaian, misalnya untuk mengatakan bahwa sesuatu terasa sangat nyaman.","Sepatunya nyaman bgt buat jalan jauh.","BGT memperkuat penilaian nyaman.","Dalam tulisan resmi, gunakan sangat atau bentuk lengkap sesuai konteks."]
],
tr:[
["TMM","tmm-ne-demek","Tamam","TMM, mesajlarda tamam kelimesinin kısaltması olarak kullanılabilir. Bir bilgiyi aldığını veya öneriye katıldığını gösterebilir; tek başına bütün ayrıntıları onaylamaz.","Akşam saat yedide oradayım. — tmm, görüşürüz.","Karşı taraf bildirilen saati kabul ediyor gibi görünüyor.","Kesin bir görev veya sözleşme için yalnızca kısa bir tmm yanıtına güvenmeyin."],
["LTF","ltf-ne-demek","Lütfen","LTF, lütfen sözcüğünün yazışmalardaki kısaltmasıdır. Bir ricayı kısa biçimde belirtir ancak her zaman nazik bir ton garantilemez.","Konumunu gönderir misin ltf?","Kişi karşısındakinden konum bilgisini istiyor.","Resmî mesajlarda lütfen sözcüğünü açık yazmak daha anlaşılırdır."]
],
ar:[
["3adi","maana-3adi","عادي","في العربيزي قد يُكتب حرف العين باستخدام الرقم 3، لذلك يمكن قراءة 3adi على أنها عادي. وقد تعني أن أمرًا ما طبيعي أو أن المتحدث لا يمانع، بحسب سياق الجملة.","آسف على التأخير. — 3adi، نشوفك قريب.","يرد الطرف الآخر بأن التأخير ليس مشكلة كبيرة في هذا الموقف.","العربيزي لا يتبع قواعد موحدة لكل اللهجات؛ إذا كانت الرسالة مهمة فاطلب التوضيح."],
["7amdulillah","maana-7amdulillah","الحمد لله","في الكتابة بالحروف اللاتينية والأرقام يمثل الرقم 7 غالبًا حرف الحاء. ويمكن أن تكون 7amdulillah طريقة غير رسمية لكتابة الحمد لله للتعبير عن الشكر أو الرد على سؤال عن الحال.","كيف حالك اليوم؟ — 7amdulillah، بخير.","يرد المتحدث بأنه بخير ويعبر عن الشكر.","يمكن كتابة العبارة بالعربية كاملة في السياقات التي تناسبها، خاصة عند مخاطبة من لا يفهم العربيزي."]
],
ja:[
["りょ","ryo-imi","了解","りょ は了解を短くしたチャット表現です。内容を受け取ったと伝える簡潔な返事ですが、細かな条件を確認したとは限りません。","明日10時に駅でね。 — りょ、また明日。","待ち合わせの連絡を承知したと読めます。","仕事上の依頼や変更には「了解しました。10時に伺います」のように具体的に答えると安心です。"],
["おつ","otsu-imi","お疲れさま","おつ はお疲れさまを縮めた表現です。ゲーム終了時のあいさつや、一緒に作業した相手へのねぎらいとして使うことがあります。","今日の作業終わった！ — おつ、ゆっくり休んでね。","相手の努力をねぎらう言葉です。","相手との関係によっては、お疲れさまですと書く方が丁寧です。"]
],
zh:[
["yyds","yyds-shenme-yisi","永远的神","yyds 是永远的神的拼音首字母缩写，用来夸赞某人或某件事特别出色。也可能是夸张的玩笑，并不表示客观评价。","这道难题被你解出来了，yyds！","说话者在夸奖对方解决难题的能力。","面对严肃讨论时，最好用具体理由说明为什么欣赏某个表现。"],
["xswl","xswl-shenme-yisi","笑死我了","xswl 是笑死我了的拼音首字母缩写，表示觉得很有趣或好笑。它是一种夸张反应，不应按字面理解。","我把左脚鞋穿成右脚了，xswl。","说话者用笑声表达自己觉得这件事滑稽。","别人在诉说困扰时，轻率使用笑声缩写可能显得不尊重。"]
],
ru:[
["спс","sps-chto-znachit","Спасибо","спс — сокращённая форма слова спасибо в неофициальной переписке. Она выражает благодарность, но выглядит менее развёрнутой, чем полное слово.","Я отправил тебе конспект. — спс, помогло!","Получатель благодарит за полезный конспект.","В официальном письме или при значительной помощи лучше выразить благодарность полными словами."],
["пж","pzh-chto-znachit","Пожалуйста","пж — краткая форма слова пожалуйста в чатах. Она часто сопровождает просьбу, но не уточняет её содержание или срок.","Скинь ссылку, пж, вечером посмотрю.","Собеседник вежливо просит прислать ссылку.","Для адресата, который не знает сокращения, пишите пожалуйста полностью."]
],
ko:[
["ㅋㅋ","kk-chat-meaning","웃음 표현 (크크)","ㅋㅋ는 한국어 채팅에서 웃음을 나타내는 자음 표현입니다. 재미있거나 가벼운 분위기를 표현할 수 있지만, 문맥에 따라 조롱처럼 보일 수도 있습니다.","오늘 우산 들고 나갔는데 비가 안 왔네 ㅋㅋ","말하는 사람이 자신의 실수를 가볍게 웃어넘깁니다.","상대가 진지한 이야기를 할 때는 웃음 표시 대신 구체적인 공감의 말을 쓰세요."],
["ㄱㄷ","gd-chat-meaning","기다려 / 기다리다","ㄱㄷ은 기다려 또는 기다리다의 자음을 줄여 쓴 표현으로, 게임이나 친한 사람 사이의 채팅에서 잠시 기다리라는 뜻이 될 수 있습니다.","같이 나갈래? — ㄱㄷ, 신발 신고 있어.","상대는 신발을 신을 동안 기다려 달라고 합니다.","정확한 시간이 중요한 약속이라면 몇 분 기다려야 하는지 말하는 것이 좋습니다."]
],
fi:[
["emt","emt-merkitys","En mä tiedä","emt on rento kirjoituslyhenne ilmauksesta en mä tiedä. Se kertoo, ettei vastauksen kirjoittaja tiedä tai ole vielä päättänyt asiaa.","Ootko tulossa lauantaina? — emt vielä.","Lauantain suunnitelma ei ole vielä varma.","Tärkeässä asiassa kannattaa selittää, mitä tietoa puuttuu."],
["kiitti","kiitti-merkitys","Kiitos","Kiitti on puhekielinen kiitoksen ilmaus. Sillä voi kiittää tutussa seurassa tai rennossa viestissä, vaikka muodolliseen yhteydenottoon sopii tavallisesti kiitos.","Lähetin kuvan sulle. — Kiitti, sain sen!","Vastaanottaja kiittää ja vahvistaa saaneensa kuvan.","Jos kiitos liittyy suureen apuun, kerro myös mikä siinä auttoi."]
],
fil:[
["po","po-kahulugan","Paggalang sa kausap","Ang po ay salitang Filipino na idinadagdag sa pahayag o tanong bilang tanda ng paggalang. Hindi ito English acronym at hindi nangangahulugang sumasang-ayon ang nagsasalita sa lahat ng sinabi.","Magandang hapon po, maaari po bang magtanong?","Magalang na bumabati ang nagsasalita bago humingi ng pahintulot.","Iba-iba ang dalas ng paggamit ayon sa wika, rehiyon at relasyon; huwag husgahan ang tao batay sa isang salita."],
["opo","opo-kahulugan","Magalang na oo","Ang opo ay magalang na paraan ng pagsagot ng oo, kadalasang ginagamit kapag ang kausap ay nakatatanda o sa sitwasyong nangangailangan ng paggalang. Hindi ito daglat para sa English.","Natanggap mo na ba ang dokumento? — Opo, salamat po.","Kinukumpirma ng kausap na natanggap niya ang dokumento.","Kung mahalaga ang susunod na hakbang, idagdag ang malinaw na detalye sa halip na huminto sa opo."]
]
};
nativeRows.id.push(...idResearchRows);
for (const [l,rows] of Object.entries(regionalNativeRows)) nativeRows[l].push(...rows);
export const nativeEntries=Object.fromEntries(Object.entries(nativeRows).map(([l,rows])=>[l,[...rows.map(([term,slug,full,meaning,example,interpretation,note])=>({term,slug,full,meaning,example,interpretation,note,category:'text',native:true,reviewRequired:false})),...(nativeChatExpansion[l]||[]).map(e=>({...e,category:'text',native:true,reviewRequired:false}))]]));
