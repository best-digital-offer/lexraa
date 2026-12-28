// Original English-learning material. Levels describe these exercises, not certified CEFR levels.
import {studyData} from './study-tools.mjs';
// [word, full original sentence with blank, three distractors]
const vocabularyRows=[
 ['happy','Mia felt ___ when she heard the good news.','empty|salty|wooden'],
 ['kind','It was ___ of Leo to carry his neighbour’s heavy bag.','round|noisy|wet'],
 ['quick','We took a ___ five-minute break before the meeting.','deep|square|sleepy'],
 ['start','The film will ___ at seven, so arrive a little early.','fold|paint|swim'],
 ['finish','Please ___ your homework before you play outside.','melt|boil|climb'],
 ['help','Can you ___ me lift this box?','taste|shine|sleep'],
 ['borrow','May I ___ your pen for a moment? I will return it.','break|throw|sell'],
 ['return','Please ___ the library book by Friday.','boil|plant|count'],
 ['arrive','The train will ___ at the station at ten.','draw|wash|hide'],
 ['quiet','Please keep your voice ___ while the baby is sleeping.','salty|bright|sharp'],
 ['important','It is ___ to check the address before sending the parcel.','wooden|striped|purple'],
 ['improve','Regular practice can ___ your reading skills.','weigh|freeze|fold'],
 ['clear','The instructions were ___, so everyone knew what to do.','noisy|salty|heavy'],
 ['choose','You can ___ one activity from the list.','spill|melt|shine'],
 ['explain','Could you ___ why the bus was late?','weigh|fold|boil'],
 ['contact','Please ___ the office if you need to change your appointment.','boil|paint|fold'],
 ['prepare','We need to ___ the room before the guests arrive.','borrow|taste|melt'],
 ['avoid','To ___ the busy road, take the path through the park.','admire|borrow|measure'],
 ['notice','Did you ___ the new sign near the entrance?','lend|pack|pour'],
 ['reliable','A ___ clock keeps accurate time day after day.','unreliable|broken|inaccurate'],
 ['beautiful','The garden looked ___ with all its flowers in bloom and won first prize.','barren|lifeless|bare'],
 ['difficult','This puzzle was so ___ that nobody solved it quickly.','simple|obvious|effortless'],
 ['brave','The child was ___ enough to admit the mistake, despite being afraid of criticism.','cowardly|dishonest|unwilling'],
 ['calm','Even when the schedule changed suddenly, Nina stayed ___ and spoke without showing worry.','furious|panicked|agitated'],
 ['continue','After the short break, we will ___ the discussion from where we stopped.','cancel|abandon|end'],
 ['good','The coach gave us ___ advice that helped us improve.','striped|salty|wooden'],
 ['accurate','Check the measurements again to make sure they are exact and ___.','approximate|incorrect|vague'],
 ['efficient','The new schedule is more ___ because it saves time and reduces wasted effort.','wasteful|time-consuming|ineffective'],
 ['flexible','Our meeting time is ___; we can move it if necessary.','fixed|final|unchangeable'],
 ['essential','Clean drinking water is ___ for human survival.','optional|unnecessary|decorative']
];
const newWords=['borrow','return','arrive','quiet','prepare','avoid','notice','reliable','accurate','efficient','flexible','essential'];
const meanings={
en:'take temporarily and give back|give back or go back|reach a place|making little noise|make ready in advance|keep away from|become aware of|able to be trusted|correct and exact|achieving results without waste|able to change to suit a situation|absolutely necessary',
fr:'emprunter puis rendre|rendre ou revenir|arriver à un endroit|qui fait peu de bruit|préparer à l’avance|éviter|remarquer, prendre conscience|digne de confiance|exact et précis|efficace, sans gaspillage|adaptable à la situation|absolument nécessaire',
de:'etwas ausleihen und zurückgeben|zurückgeben oder zurückkehren|an einem Ort ankommen|leise, mit wenig Geräusch|im Voraus vorbereiten|meiden|bemerken|zuverlässig|richtig und genau|effizient, ohne Verschwendung|anpassungsfähig|unbedingt notwendig',
es:'tomar prestado y devolver|devolver o regresar|llegar a un lugar|que hace poco ruido|preparar de antemano|evitar|darse cuenta|fiable, digno de confianza|correcto y preciso|eficiente, sin desperdicio|adaptable a la situación|absolutamente necesario',
pt:'pegar emprestado e devolver|devolver ou voltar|chegar a um lugar|silencioso, com pouco ruído|preparar com antecedência|evitar|perceber|confiável|correto e exato|eficiente, sem desperdício|adaptável à situação|absolutamente necessário',
nl:'lenen en teruggeven|teruggeven of terugkeren|op een plaats aankomen|weinig geluid makend|vooraf klaarmaken|vermijden|opmerken|betrouwbaar|juist en nauwkeurig|efficiënt, zonder verspilling|aanpasbaar aan de situatie|absoluut noodzakelijk',
it:'prendere in prestito e restituire|restituire o ritornare|arrivare in un luogo|che fa poco rumore|preparare in anticipo|evitare|notare, accorgersi|affidabile|corretto e preciso|efficiente, senza sprechi|adattabile alla situazione|assolutamente necessario',
hi:'कुछ समय के लिए उधार लेकर लौटाना|वापस देना या लौटना|किसी स्थान पर पहुँचना|कम आवाज़ वाला, शांत|पहले से तैयार करना|बचना या दूर रहना|ध्यान देना, गौर करना|विश्वसनीय|सही और सटीक|बिना बेकार खर्च के प्रभावी|परिस्थिति के अनुसार बदल सकने वाला|अत्यंत आवश्यक',
id:'meminjam lalu mengembalikan|mengembalikan atau kembali|tiba di suatu tempat|tidak banyak bersuara|mempersiapkan sebelumnya|menghindari|menyadari atau memperhatikan|dapat dipercaya|tepat dan akurat|efisien tanpa pemborosan|dapat disesuaikan dengan keadaan|sangat diperlukan',
tr:'ödünç alıp geri vermek|geri vermek veya dönmek|bir yere varmak|az ses çıkaran, sessiz|önceden hazırlamak|kaçınmak|fark etmek|güvenilir|doğru ve kesin|israf etmeden sonuç veren, verimli|duruma uyarlanabilen|kesinlikle gerekli',
ar:'استعارة شيء وإعادته|إعادة شيء أو الرجوع|الوصول إلى مكان|قليل الضوضاء، هادئ|التجهيز مسبقاً|تجنب شيء|ملاحظة شيء أو الانتباه إليه|جدير بالثقة|صحيح ودقيق|فعّال دون هدر|قابل للتكيف مع الموقف|ضروري للغاية',
ja:'一時的に借りて返す|返す、または戻る|場所に到着する|音が少なく静かな|前もって準備する|避ける|気づく|信頼できる|正確な|無駄なく効率的な|状況に合わせて変更できる|不可欠な',
zh:'暂时借用并归还|归还或返回|到达某地|安静的，声音很小的|提前准备|避免|注意到|可靠的|正确而精确的|高效且不浪费的|能根据情况调整的|必不可少的',
ru:'взять на время и вернуть|возвращать или возвращаться|прибыть на место|тихий, негромкий|подготовить заранее|избегать|заметить|надёжный|точный и правильный|эффективный, без лишних затрат|гибкий, приспосабливаемый|крайне необходимый',
ko:'잠시 빌리고 돌려주는 것|돌려주거나 돌아가다|장소에 도착하다|소리가 작고 조용한|미리 준비하다|피하다|알아차리다|믿을 수 있는|정확한|낭비 없이 효율적인|상황에 따라 조정 가능한|반드시 필요한',
fi:'lainata ja palauttaa|palauttaa tai palata|saapua paikkaan|hiljainen, vähän ääntä aiheuttava|valmistella etukäteen|välttää|huomata|luotettava|oikea ja tarkka|tehokas ilman hukkaa|tilanteeseen mukautuva|välttämätön',
fil:'humiram at ibalik|ibalik o bumalik|dumating sa isang lugar|tahimik, kaunti ang ingay|maghanda nang maaga|umiwas|mapansin|maaasahan|tama at eksakto|mahusay nang walang pag-aaksaya|naaangkop sa sitwasyon|lubos na kailangan'
};
export const vocabulary=l=>{
 const known=new Map(studyData(l).map(w=>[w.word,w.meaning]));
 const local=Object.fromEntries(newWords.map((w,i)=>[w,meanings[l].split('|')[i]]));
 const order=['happy','kind','quick','start','finish','help','borrow','return','arrive','good','quiet','important','improve','clear','choose','explain','contact','prepare','avoid','notice','reliable','beautiful','difficult','brave','calm','continue','accurate','efficient','flexible','essential'];
 return order.map((w,i)=>{const [word,sentence,wrong]=vocabularyRows.find(row=>row[0]===w);return {word,sentence,level:Math.floor(i/10),meaning:known.get(word)||local[word],options:[word,...wrong.split('|')]}});
};
// [base, simple past, past participle, past example, perfect example, wrong past, wrong participle]
export const verbs=[
 ['be','was / were','been','Yesterday, we ___ at the library.','She has ___ busy all morning.','beed|being|been','was|be|being'],
 ['become','became','become','He ___ a teacher last year.','The class has ___ quieter.','becomed|become|becoming','became|becomed|becoming'],
 ['begin','began','begun','The lesson ___ at nine yesterday.','The film has already ___.','beginned|begun|begin','began|beginned|begin'],
 ['break','broke','broken','I accidentally ___ the cup last night.','Someone has ___ the window.','breaked|broken|break','broke|breaked|break'],
 ['bring','brought','brought','She ___ snacks to class yesterday.','They have ___ their notebooks.','bringed|brang|bring','brung|bringed|bring'],
 ['buy','bought','bought','We ___ fruit at the market yesterday.','He has ___ a new pencil.','buyed|buying|buy','buyed|buying|buy'],
 ['catch','caught','caught','She ___ the bus this morning.','We have ___ the last train.','catched|catching|catch','catched|catch|catching'],
 ['choose','chose','chosen','They ___ the blue poster yesterday.','I have ___ my topic.','choosed|chosen|choose','chose|choosed|choose'],
 ['come','came','come','Sam ___ home late yesterday.','The visitors have ___.','comed|come|coming','came|comed|coming'],
 ['do','did','done','Mia ___ her homework yesterday.','She has ___ the washing up.','doed|done|do','did|doed|do'],
 ['drink','drank','drunk','He ___ a glass of water after the race.','I have ___ enough water today.','drinked|drunk|drink','drank|drinked|drink'],
 ['eat','ate','eaten','We ___ breakfast at seven yesterday.','They have already ___ lunch.','eated|eaten|eat','ate|eated|eat'],
 ['find','found','found','I ___ my keys under the sofa yesterday.','She has ___ her missing book.','finded|founded|find','finded|finding|find'],
 ['forget','forgot','forgotten','He ___ his bag at school yesterday.','I have ___ the password.','forgetted|forgotten|forget','forgot|forgetted|forget'],
 ['get','got','got / gotten','They ___ a message yesterday.','She has ___ much better at drawing.','getted|gotten|get','getted|get|getting'],
 ['give','gave','given','She ___ me a card yesterday.','They have ___ us plenty of time.','gived|given|give','gave|gived|give'],
 ['go','went','gone','We ___ to the park yesterday.','He has ___ to the shop and is not back yet.','goed|gone|go','went|goed|go'],
 ['have','had','had','I ___ a sandwich for lunch yesterday.','They have ___ enough rest.','haved|having|have','haved|having|have'],
 ['know','knew','known','She ___ the answer yesterday.','I have ___ him for years.','knowed|known|know','knew|knowed|know'],
 ['make','made','made','We ___ a paper boat yesterday.','They have ___ a cake.','maked|making|make','maked|making|make'],
 ['meet','met','met','I ___ my friend at the station yesterday.','We have ___ before.','meeted|meeting|meet','meeted|meeting|meet'],
 ['run','ran','run','He ___ around the field yesterday.','She has ___ five kilometres today.','runned|run|running','ran|runned|running'],
 ['see','saw','seen','I ___ a rainbow yesterday.','We have ___ that film twice.','seed|seen|see','saw|seed|see'],
 ['speak','spoke','spoken','She ___ to the teacher yesterday.','They have ___ about the problem.','speaked|spoken|speak','spoke|speaked|speak'],
 ['take','took','taken','He ___ his umbrella yesterday.','I have ___ my medicine today.','taked|taken|take','took|taked|take'],
 ['teach','taught','taught','She ___ us a new song yesterday.','He has ___ in this school for years.','teached|teaching|teach','teached|teaching|teach'],
 ['think','thought','thought','I ___ about your idea last night.','She has ___ carefully about it.','thinked|thunk|think','thinked|thinking|think'],
 ['write','wrote','written','She ___ a letter yesterday.','I have ___ three pages today.','writed|written|write','wrote|writed|write']
];
// Irregular forms with accepted regional variants shown in the table; quiz uses unambiguous sentence-specific answers.
export const verbQuestions=()=>verbs.flatMap(([base,past,part,s1,s2,w1,w2])=>{
 const a=base==='be'?'were':past, b=base==='get'?'gotten':part;
 return [{word:base,form:1,sentence:s1,options:[a,...w1.split('|')],meaning:[base,past,part].join(' · ')},{word:base,form:2,sentence:s2,options:[b,...w2.split('|')],meaning:[base,past,part].join(' · ')}]
});
// [standard spelling, nonstandard misspelling(s), orthographic chunk, original example]
export const spellingRows=[
 ['accommodate','acommodate / accomodate','ac·com·mo·date','The hall can accommodate fifty people.'],
 ['address','adress','ad·dress','Write the address clearly.'],
 ['beginning','begining','be·gin·ning','The beginning of the story was funny.'],
 ['beautiful','beutiful / beautifull','beau·ti·ful','The garden looked beautiful in spring.'],
 ['believe','beleive','be·lieve','I believe you can solve the puzzle.'],
 ['business','buisness','busi·ness','They run a small family business.'],
 ['definitely','definately','de·finite·ly','I will definitely bring my notebook.'],
 ['different','diffrent','dif·fer·ent','Try a different way to solve the question.'],
 ['embarrass','embarass','em·bar·rass','Do not embarrass someone for making a mistake.'],
 ['environment','enviroment','en·viron·ment','Keep the classroom environment tidy.'],
 ['friend','freind','friend','My friend lent me a pencil.'],
 ['necessary','neccessary / necesary','ne·ces·sa·ry','A ticket is necessary to enter.'],
 ['occasion','ocassion','oc·ca·sion','We decorated the room for the special occasion.'],
 ['receive','recieve','re·ceive','You will receive a reply tomorrow.'],
 ['separate','seperate','sep·a·rate','Keep the wet and dry clothes separate.'],
 ['tomorrow','tommorow / tomorow','to·mor·row','We will visit the museum tomorrow.'],
 ['until','untill','un·til','Wait until the lesson ends.'],
 ['writing','writting','writ·ing','She is writing a short story.']
];
