// Curated next steps from existing dictionary pages. These are instructional
// connections, not sitewide keyword blocks. All destinations already exist
// in the same language and use their published localized names.
const guide=slug=>'guides/'+slug;
const tool=slug=>'tools/'+slug;
const register=guide('formal-vs-informal-english');
const conversation=guide('english-conversation-for-beginners');
const gratitude=guide('different-ways-to-say-thank-you');
const email=guide('professional-email-phrases');
const questions=guide('when-can-i-vs-when-i-can');
const modals=tool('modal-verbs-exercises');
const worksheets=tool('printable-english-worksheets');

export const learningPaths={
 BW:[register,email], // best wishes as a sign-off
 NTN:[gratitude,register], // possible response to thanks; unclear shorthand
 XO:[register,email], // personal vs professional sign-offs
 QTY:[guide('much-vs-many')], // quantities and countable/uncountable nouns
 JS:[register], // when an informal aside is appropriate
 FTF:[conversation,modals], // in-person conversation and arranging a meeting
 DT:[modals,register], // expressing willingness instead of ambiguous shorthand
 FS:[modals,register], // clear commitments, replies and certainty
 NTM:[tool('conjunctions-quiz'),register], // adding information to a sentence
 HBY:[conversation,guide('daily-use-english-sentences')], // returning a question
 WYM:[questions,conversation], // asking directly for clarification
 WYW:[questions,tool('reported-questions-and-commands-quiz')], // embedded questions
 YH:[conversation,register], // informal acknowledgment
 TTYL:[guide('daily-use-english-sentences'),register], // ending a conversation
 'Sorry for the inconvenience':[guide('other-ways-to-say-sorry'),register],
 'Thank you for your concern':[gratitude,register],
 'Thank you for the update':[guide('polite-ways-to-ask-for-an-update'),gratitude],
 'I look forward to hearing from you':[tool('gerunds-and-infinitives-exercises'),worksheets],
 'At your earliest convenience':[modals,worksheets],
 NP:[tool('subject-verb-agreement-quiz'),worksheets], // alternate noun-phrase meaning
 'Rain check':[modals,guide('daily-use-english-sentences')], // alternative scheduling
 'Keep me posted':[tool('phrasal-verbs-quiz'),guide('polite-ways-to-ask-for-an-update')]
};

// Headings are short, natural, and appropriate to either lessons or practice.
export const learningPathHeading={
 en:'Continue learning',
 fr:'Poursuivre l’apprentissage',
 de:'Weiterlernen',
 es:'Sigue aprendiendo',
 pt:'Continue aprendendo',
 nl:'Verder leren',
 it:'Continua a imparare',
 hi:'आगे सीखें',
 id:'Lanjutkan belajar',
 tr:'Öğrenmeye devam edin',
 ar:'تابع التعلّم',
 ja:'次の学習へ',
 zh:'继续学习',
 ru:'Продолжить обучение',
 ko:'이어서 학습하기',
 fi:'Jatka oppimista',
 fil:'Magpatuloy sa pag-aaral'
};
