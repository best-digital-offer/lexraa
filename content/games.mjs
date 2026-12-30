import {gameCopy} from './game-local.mjs';
import {idioms,idiomMeanings,gameLevels,idiomQuestions} from './game-questions.mjs';
import {locales} from './locales.mjs';
import {practiceCopy} from './practice-local.mjs';
import {learningCopy} from './learning-copy.mjs';
export const gameSlugs=['picker-wheel','grammar-fireworks','english-idioms-quiz'];
export const idiomGuideSlug='english-idioms-with-meanings';
const aliasRows={
en:'picker wheel;spin the wheel;random name picker;wheel of names;classroom name picker|grammar games;english grammar games;grammar quiz for kids;grammar fireworks|idioms quiz;english idioms quiz|english idioms with meanings;common english idioms;english idioms examples',
fr:'roue des prénoms;roue aléatoire;tirage au sort prénom|jeu grammaire anglais;jeu anglais grammaire|quiz expressions idiomatiques anglaises|expressions idiomatiques anglaises',
de:'namensrad;zufallsrad;zufallsgenerator namen|englisch grammatik spiel;englisch grammatik quiz spiel|englische redewendungen quiz|englische redewendungen',
es:'ruleta de nombres;ruleta aleatoria;ruleta para elegir|juegos de gramática inglesa;quiz de inglés juego|quiz de modismos|modismos en inglés',
pt:'roleta de nomes;roleta aleatória;sorteador de nomes|jogo de gramática em inglês;jogo quiz de inglês|quiz expressões idiomáticas|expressões idiomáticas em inglês',
nl:'rad van namen;willekeurig rad;naamrad|engelse grammatica spel|engelse uitdrukkingen quiz|engelse uitdrukkingen',
it:'ruota dei nomi;ruota casuale;estrazione nomi|gioco quiz grammatica inglese|quiz modi di dire inglesi|modi di dire inglesi',
hi:'नाम चुनने वाला पहिया;रैंडम नाम पिकर;नाम का चक्का|अंग्रेजी व्याकरण का खेल;अंग्रेज़ी व्याकरण गेम|अंग्रेज़ी मुहावरे क्विज़|अंग्रेजी मुहावरे',
id:'roda acak;roda nama;acak nama|game grammar bahasa inggris;permainan grammar|kuis idiom bahasa inggris|idiom bahasa inggris',
tr:'isim çarkı;rastgele çark;isim seçme çarkı|ingilizce gramer oyunu|ingilizce deyimler testi|ingilizce deyimler',
ar:'عجلة الأسماء;عجلة الاختيار العشوائي;قرعة أسماء|لعبة قواعد اللغة الإنجليزية|اختبار التعابير الاصطلاحية|تعابير اصطلاحية إنجليزية',
ja:'ルーレット 名前;ランダム ルーレット;名前抽選|英文法 ゲーム|英語 イディオム クイズ|英語 イディオム',
zh:'随机抽签转盘;名字转盘;隨機抽籤轉盤;名字轉盤|英语语法游戏;英文文法遊戲|英语习语测验|英语习语;英文慣用語',
ru:'колесо имён;колесо случайного выбора;рандомайзер имён|игра английская грамматика|тест английские идиомы|английские идиомы',
ko:'랜덤 이름 룰렛;이름 뽑기 룰렛|영어 문법 게임|영어 관용구 퀴즈|영어 관용구',
fi:'nimipyörä;satunnainen pyörä|englannin kielioppipeli|englannin idiomivisa|englannin idiomit',
fil:'bunutan ng pangalan;random name picker|english grammar game;laro sa english grammar|english idioms quiz|english idioms'
};
export const gameAliases=Object.fromEntries(Object.entries(aliasRows).map(([l,s])=>[l,s.split('|').map(x=>x.split(';'))]));
export function gameMetadata(l){const c=gameCopy[l];return [[c.wheelTitle,c.wheelDesc],[c.grammarTitle,c.grammarDesc],[c.idiomQuiz,c.idiomDesc]]}
export function idiomGuide(l){const c=gameCopy[l];return {slug:idiomGuideSlug,title:c.idiomTitle,desc:c.idiomDesc,sections:[[c.idiomTitle,c.idiomTip],...idioms.map(([term,sentence],i)=>[term,idiomMeanings[l][i]+" — "+sentence])],terms:idioms.map(x=>x[0]),cluster:'figurative',idiomLesson:true}}
export function gamePage(r,h){
 const {l,key}=r,{esc,p,link,headerPage,shell,assetUrl,available}=h,t=locales[l],c=gameCopy[l],pr=practiceCopy[l],m=gameMetadata(l),i=gameSlugs.indexOf(key),[title,desc]=m[i],wheel=i===0,idiom=i===2;
 const b=(id,label,cls='btn',attrs='')=>'<button type="button" id="'+id+'" class="'+cls+'" '+attrs+'>'+esc(label)+'</button>';
 const label=(id,txt,checked=false)=>'<label><input type="checkbox" id="'+id+'" '+(checked?'checked':'')+'> '+esc(txt)+'</label>';
 const ref=(slug,txt)=>link(p(l,slug),txt);
 const celebrate=label('game-celebrate',c.celebrations,true);
 const options=(entries)=>entries.map(([value,label])=>'<option value="'+esc(value)+'">'+esc(label)+'</option>').join('');
 let content,data;
 if(wheel){
 content='<div class="game-card wheel-app" data-game><div class="wheel-stage" id="wheel-stage"><div class="wheel-face"><canvas id="picker-canvas" width="600" height="600" aria-label="'+esc(c.wheelTitle)+'"></canvas><div class="wheel-pointer" aria-hidden="true"></div>'+b('wheel-spin',c.spin,'wheel-spin')+'</div><div id="wheel-result" class="wheel-result" hidden><div>'+esc(t.results)+'</div><h2 id="wheel-winner" role="status" tabindex="-1"></h2><div class="actions">'+b('wheel-again',c.again,'btn primary')+b('wheel-drop',c.drop)+b('wheel-close',c.close)+'</div></div></div><div class="wheel-controls"><label for="wheel-items">'+esc(c.entries)+'</label><textarea id="wheel-items" maxlength="15000" spellcheck="false" data-wheel-lock>Alex\nSam\nMia\nNoah\nAsha\nRavi</textarea><span id="wheel-count">6 / 100</span><p id="wheel-warning" class="wheel-warning" role="status" hidden>'+esc(c.invalid)+'</p><div class="wheel-control-row"><label for="wheel-presets">'+esc(c.presets)+'</label><select id="wheel-presets" data-wheel-lock>'+options([['','—'],['names',c.names],['yesno',c.yesno.join(' / ')],['numbers',c.numbers],['letters',c.letters],['days',c.days],['idioms',c.idiomQuiz]])+'</select></div><div class="wheel-control-row">'+b('wheel-shuffle',c.shuffle,'btn','data-wheel-lock')+b('wheel-sort',c.sort,'btn','data-wheel-lock')+b('wheel-clear',t.clear,'btn','data-wheel-lock')+b('wheel-full',c.fullscreen)+'</div><div class="wheel-control-row"><label>'+esc(c.duration)+' <select id="wheel-time" data-wheel-lock>'+options([['3','3 s'],['6','6 s'],['10','10 s'],['15','15 s']])+'</select></label><label>'+esc(c.colors)+' <select id="wheel-colors" data-wheel-lock>'+options([['0','1'],['1','2'],['2','3']])+'</select></label></div><div class="wheel-control-row">'+label('wheel-remove',c.remove)+label('wheel-mystery',c.mystery)+celebrate+'</div><div class="wheel-control-row"><strong>'+esc(c.history)+'</strong>'+b('wheel-wipe',c.clearHistory)+'</div><ol class="wheel-history" id="wheel-history" aria-live="polite"></ol></div></div>';
 data={mode:'wheel',copy:c,ui:t,idioms:idioms.map(x=>x[0])};
 }else{
 const levels=idiom?[{title:c.idiomQuiz,questions:idiomQuestions(l)}]:gameLevels(l);
 content='<div class="game-card" data-game><div class="wheel-control-row">'+celebrate+'</div><section id="game-menu" class="game-quiz-stage"><h2>'+esc(idiom?c.idiomQuiz:c.chooseLevel)+'</h2><div class="game-setup">'+levels.map((x,i)=>'<button class="game-level" type="button" data-level="'+i+'"><span aria-hidden="true">'+(i+1)+'</span>'+esc(x.title)+'</button>').join('')+'</div></section><section id="game-play" class="game-quiz-stage" hidden><p id="game-status" class="quiz-meta" aria-live="polite"></p><progress id="game-progress" max="8" value="0" aria-label="'+esc(pr.question)+'"></progress><p class="game-prompt" id="game-question" tabindex="-1" lang="en" dir="ltr"></p><p>'+esc(pr.choose)+'</p><div id="game-options" class="game-options" '+(idiom?'':'lang="en" dir="ltr"')+'></div><div id="game-feedback" class="game-feedback" role="status" aria-live="polite"></div><div class="actions">'+b('game-next',t.next,'btn primary','disabled')+b('game-change',c.chooseLevel)+'</div></section><section id="game-end" class="game-quiz-stage" hidden><h2 class="game-score-label">'+esc(pr.score)+'</h2><div class="game-score" id="game-final-score" tabindex="-1"></div><div class="actions">'+b('game-reset',t.retry,'btn primary')+b('game-missed',pr.missed,'btn','hidden')+b('game-menu-back',c.chooseLevel)+'</div></section><noscript><details><summary>'+esc(pr.review)+'</summary><ol>'+levels.flatMap(x=>x.questions).map(q=>'<li><p lang="en" dir="ltr">'+esc(q.sentence)+'</p><p>'+esc(q.options[q.correct])+' — '+esc(q.note)+'</p></li>').join('')+'</ol></details></noscript></div>';
 data={mode:idiom?'idiom':'grammar',copy:c,ui:t,practice:{question:pr.question,score:pr.score,wrong:pr.wrong},levels};
 }
 const side='<aside class="side"><h2>'+esc(c.section)+'</h2>'+gameSlugs.map((slug,j)=>j===i?'':ref('tools/'+slug,m[j][0])).join('')+ref('guides/'+idiomGuideSlug,c.idiomTitle)+ref('tools/grammar-practice',learningCopy[l].grammar)+ref('guides/make-vs-do',l==='en'?'Make vs do':'Make / Do')+'</aside>';
 const how=wheel?'<div class="game-how"><h2>'+esc(t.usage)+'</h2><p>'+esc(c.odds)+'</p><h2>'+esc(t.example)+'</h2><p>'+esc(c.classroom)+'</p></div>':'<div class="game-how"><h2>'+esc(t.example)+'</h2>'+(idiom?'<p>'+esc(c.idiomTip)+'</p><p lang="en" dir="ltr">'+esc(idioms[0][1])+'</p><p>'+esc(idiomMeanings[l][0])+'</p>':'<p lang="en" dir="ltr">I see ___ elephant. → I see an elephant.</p><p>'+esc(gameLevels(l)[0].questions[0].note)+'</p>')+ref('guides/'+idiomGuideSlug,c.idiomTitle)+'</div>';
 const body=headerPage(l,title,desc,[[t.tools,p(l,'tools')],[title,null]])+'<section class="section"><div class="wrap">'+(wheel?content+'<div class="game-layout game-how">'+how+side+'</div>':'<div class="game-layout"><div>'+content+how+'</div>'+side+'</div>')+'</div></section>';
 return shell(r,title,desc,body,[{"@context":"https://schema.org","@type":"WebApplication",name:title,description:desc,inLanguage:l,applicationCategory:wheel?"UtilitiesApplication":"EducationalApplication",operatingSystem:"Any",browserRequirements:"Requires JavaScript",offers:{"@type":"Offer",price:0,priceCurrency:"USD"},url:"https://www.lexraa.com"+p(l,r.slug)}],{game:data});
}
export function idiomPage(r,h){
 const {l}=r,{esc,p,link,crumbs,shell,available,sourceBlock}=h,t=locales[l],c=gameCopy[l],g=idiomGuide(l);
 const cards=idioms.map(([term,sentence,slug],i)=>'<section class="idiom-card"><h2 lang="en" dir="ltr">'+esc(term)+'</h2><p>'+esc(idiomMeanings[l][i])+'</p><blockquote lang="en" dir="ltr">'+esc(sentence)+'</blockquote>'+(available(l,slug)?link(p(l,slug),t.more):'')+'</section>').join('');
 const sources=[['University of Arkansas — Common English Idioms','https://walton.uark.edu/business-communication-lab/resources/downloads/Common_English_Idioms.pdf'],['Cambridge Dictionary — Idioms with ball','https://dictionaryblog.cambridge.org/2019/08/07/the-balls-in-your-court-now-idioms-with-ball/']];
 const body='<div class="wrap layout"><article class="article">'+crumbs(l,[[t.guides,p(l,'guides')],[g.title,null]])+'<h1>'+esc(g.title)+'</h1><p>'+esc(g.desc)+'</p><p>'+esc(c.idiomTip)+'</p><div class="idiom-table">'+cards+'</div><h2>'+esc(c.idiomQuiz)+'</h2>'+link(p(l,'tools/english-idioms-quiz'),c.idiomQuiz,'side-cta')+sourceBlock(sources,l)+'</article><aside class="side"><h2>'+esc(c.section)+'</h2>'+link(p(l,'tools/english-idioms-quiz'),c.idiomQuiz)+link(p(l,'tools/picker-wheel'),c.wheelTitle)+link(p(l,'tools/grammar-fireworks'),c.grammarTitle)+'</aside></div>';
 return shell(r,g.title,g.desc,body,[{"@context":"https://schema.org","@type":"Article",headline:g.title,description:g.desc,inLanguage:l,publisher:{"@type":"Organization",name:"Lexraa"},mainEntityOfPage:"https://www.lexraa.com"+p(l,r.slug)}]);
}
