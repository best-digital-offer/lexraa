import {words,localizedWords} from './thesaurus.mjs';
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
