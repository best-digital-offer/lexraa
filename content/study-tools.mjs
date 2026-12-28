import {academyCopy} from './academy-local.mjs';
import {studyCopy} from './study-local.mjs';
import {words,localizedWords} from './thesaurus.mjs';
import {locales} from './locales.mjs';
import {gameCopy} from './game-local.mjs';
import {learningCopy} from './learning-copy.mjs';
export const studySlugs=['word-scramble','vocabulary-flashcards','synonyms-antonyms-game','spelling-quiz','random-team-generator'];
export const studyMetadata=l=>studyCopy[l].titles.map((title,i)=>[title,studyCopy[l].descs[i]]);
const aliases={
en:['word scramble;unscramble English words;word scramble game','vocabulary flashcards;English flashcards;word cards','synonyms and antonyms game;synonym quiz;antonym quiz','spelling quiz;English spelling test','random team generator;random group generator;classroom team maker'],
pt:['jogo de palavras embaralhadas','flashcards inglês','quiz de sinônimos e antônimos em inglês','quiz de ortografia inglês','sorteador de grupos;gerador de times aleatórios'],
es:['juego de palabras desordenadas en inglés','tarjetas de vocabulario inglés','quiz de sinónimos en inglés','test de ortografía en inglés','generador de equipos aleatorios'],
fr:['jeu de mots mélangés anglais','flashcards anglais','quiz synonymes anglais','quiz orthographe anglais','générateur d’équipes aléatoires'],
it:['gioco parole inglesi anagrammi','flashcards inglese','quiz sinonimi inglese','quiz ortografia inglese','generatore squadre casuali'],
ru:['игра составь английское слово','карточки английских слов','тест синонимы английский','тест правописание английских слов','генератор случайных команд'],
tr:['ingilizce kelime karıştırma oyunu','ingilizce kelime kartlari','ingilizce eş anlamlı kelime testi','ingilizce yazım testi','rastgele takım oluşturucu'],
id:['game susun kata bahasa inggris','flashcard kosakata bahasa inggris','kuis sinonim antonim bahasa inggris','kuis ejaan bahasa inggris','generator kelompok acak'],
zh:['英文單字重組遊戲','英文單字卡','英文同義詞測驗','英文拼字測驗','隨機分組產生器']
};
export function studySearch(l,p){return studyMetadata(l).map(([term,meaning],i)=>({term,meaning,full:gameCopy[l].section,path:p(l,'tools/'+studySlugs[i]),aliases:[...aliases.en[i].split(';'),...(aliases[l]?.[i]||'').split(';').filter(Boolean),term]}))}
const spellings={
happy:['hapy','happey','happpy'],important:['importent','imporant','importatnt'],good:['goood','goud','godd'],help:['hlep','hellp','hepl'],improve:['impruve','imporve','improove'],beautiful:['beautifull','beutiful','beauteful'],brave:['barve','braev','bravve'],difficult:['dificult','difficut','diffcult'],quick:['quik','qiuck','qucik'],clear:['claer','cleer','clearr'],calm:['clamm','calmm','caml'],kind:['kiind','knid','kinnd'],start:['strat','starrt','satrt'],finish:['finich','finsh','finisch'],contact:['contakt','contatc','conntact'],choose:['chooose','choos','chosee'],explain:['explane','exlpain','expalin'],continue:['contineu','contiue','continuue']
};
// Deliberately unrelated distractors for the stated sense; only use unambiguous opposite pairs.
const distractors={
happy:['rapid','round','heavy'],important:['quiet','round','blue'],good:['wooden','late','round'],help:['measure','paint','count'],improve:['measure','fold','count'],beautiful:['heavy','round','late'],brave:['round','blue','tall'],difficult:['red','round','metallic'],quick:['round','wooden','red'],clear:['tall','round','heavy'],calm:['square','wooden','tall'],kind:['metallic','round','tall'],start:['measure','paint','count'],finish:['measure','paint','count'],contact:['measure','paint','count'],choose:['measure','paint','count'],explain:['measure','paint','count'],continue:['measure','paint','count']
};
export function studyData(l){
 return words.filter(w=>spellings[w.word]).map(w=>{
  const tr=l==='en'?w:localizedWords[l][w.word];
  return {word:w.word,meaning:tr.meaning,example:w.example,note:tr.note,synonym:w.synonyms[0],opposite:['contact','choose','explain','brave'].includes(w.word)?null:w.antonyms[0],distractors:distractors[w.word],spellings:spellings[w.word]};
 });
}
export function studyCards(l,{esc,p},exclude=null){return '<div class="tool-grid">'+studyMetadata(l).map(([name,desc],i)=>i===exclude?'':'<a class="tool-card" href="'+p(l,'tools/'+studySlugs[i])+'"><span class="tool-icon" aria-hidden="true">'+['A↔Z','▤','↔','Aa','⊞'][i]+'</span><h3>'+esc(name)+'</h3><p>'+esc(desc)+'</p></a>').join('')+'</div>'}
export function studyPage(r,h){
 const {l,key}=r,{esc,p,link,headerPage,shell}=h,c=studyCopy[l],t=locales[l],i=studySlugs.indexOf(key),[title,desc]=studyMetadata(l)[i],data=studyData(l),ids=['beautiful','important','improve','difficult','choose','explain'];
 const button=(id,name,cls='study-secondary',extra='')=>'<button type="button" id="'+id+'" class="'+cls+'" '+extra+'>'+esc(name)+'</button>';
 const panel=i===4?
 '<div class="study-team-input"><label for="study-names">'+esc(gameCopy[l].entries)+'</label><textarea id="study-names" rows="9" maxlength="24000" placeholder="Alex&#10;Sam&#10;Jordan&#10;Casey&#10;Taylor&#10;Morgan"></textarea><label for="study-count">'+esc(c.number)+'</label><input id="study-count" type="number" inputmode="numeric" min="2" max="200" value="2">'+button('study-generate',c.generate,'study-primary')+'<p class="study-footnote">'+esc(c.privacy)+'</p></div><p id="study-status" role="status"></p><div id="study-teams" class="study-team-grid"></div>'+button('study-copy',t.copy,'study-secondary','hidden'):
 '<div class="study-progress"><span id="study-progress-label">1 / '+data.length+'</span><span id="study-score">0</span></div><progress id="study-progress" max="'+data.length+'" value="0"></progress><div id="study-stage" class="study-stage" aria-live="polite"><p id="study-prompt-label" class="study-label">'+esc(t.meaning)+'</p><h2 id="study-prompt" class="study-prompt">'+esc(i===1?data[0].word:data[0].meaning)+'</h2><p id="study-clue"></p><form id="study-form" class="study-answer" '+(i===0?'':'hidden')+'><label for="study-answer">'+esc(c.answer)+'</label><input id="study-answer" lang="en" dir="ltr" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="50"><button class="study-primary" type="submit">'+esc(c.check)+'</button></form><div id="study-options" class="study-options" lang="en" dir="ltr"></div><div id="study-feedback" role="status" class="study-feedback" hidden></div><div id="study-actions" class="study-actions">'+button('study-hint',c.hint,'study-secondary','hidden')+button('study-skip',c.skip,'study-secondary','hidden')+button('study-reveal',c.reveal,'study-primary','hidden')+button('study-known',c.known,'study-primary','hidden')+button('study-review',c.review,'study-secondary','hidden')+button('study-next',t.next,'study-primary','hidden')+button('study-missed',c.missed,'study-primary','hidden')+button('study-restart',c.restart,'study-secondary','hidden')+'</div></div>';
 const wordLinks=i===4?'<p>'+esc(gameCopy[l].classroom)+'</p>'+link(p(l,'tools/picker-wheel'),gameCopy[l].wheelTitle):'<p>'+esc(t.example)+'</p><ul class="study-examples">'+data.filter(w=>ids.includes(w.word)).slice(0,4).map(w=>'<li><a href="'+p(l,'thesaurus/'+w.word)+'" lang="en" dir="ltr">'+esc(w.word)+'</a> — '+esc(w.meaning)+'<span lang="en" dir="ltr">'+esc(w.example)+'</span></li>').join('')+'</ul>'+link(p(l,'thesaurus'),learningCopy[l].thesaurus);
 const body=headerPage(l,title,desc,[[t.tools,p(l,'tools')],[title,null]])+'<section class="section"><div class="wrap study-layout"><div class="study-panel">'+panel+'<noscript><p>'+esc(desc)+'</p></noscript></div><aside class="study-aside"><h2>'+esc(t.usage)+'</h2><p>'+esc(desc)+'</p>'+wordLinks+'<p>'+link(p(l,i===3?'guides/commonly-misspelled-english-words':i===4?'guides/classroom-word-games':'tools/english-vocabulary-quiz'),academyCopy[l].titles[i===3?4:i===4?5:0])+'</p></aside></div></section><section class="section"><div class="wrap"><h2>'+esc(gameCopy[l].section)+'</h2>'+studyCards(l,h,i)+'<div class="study-related">'+link(p(l,'tools/grammar-fireworks'),gameCopy[l].grammarTitle)+link(p(l,'tools/english-idioms-quiz'),gameCopy[l].idiomQuiz)+link(p(l,'tools/picker-wheel'),gameCopy[l].wheelTitle)+'</div></div></section>';
 return shell(r,title,desc,body,[{"@context":"https://schema.org","@type":"WebApplication",name:title,description:desc,applicationCategory:i===4?"UtilitiesApplication":"EducationalApplication",operatingSystem:"Any",browserRequirements:"Requires JavaScript",offers:{"@type":"Offer",price:0,priceCurrency:"USD"},inLanguage:l}],{study:{kind:i,copy:c,items:data}});
}
