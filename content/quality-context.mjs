import {contextRecoveryContext,contextRecoveryNavigation} from "./legacy-context-recovery.mjs";
import {legacyRecoveryContext,legacyRecoveryNavigation} from "./legacy-indexing-recovery.mjs";
import {gscRecoveryContext,gscRecoveryNavigation} from "./gsc-historical-recovery.mjs";
// Original context examples and practical distinctions for short, established entries.
// These are editorially chosen from the local content audit, not keyword-volume estimates.
const slang=(term)=>['Slang.net — '+term,'https://slang.net/meaning/'+term.toLowerCase()];
const cambridge=(term)=>['Cambridge Dictionary — '+term,'https://dictionary.cambridge.org/dictionary/english/'+term.toLowerCase()];
const item=(ref,examples,answer)=>({refs:[ref],examples,answer});
export const qualityContext={
 ...gscRecoveryContext,
 ...legacyRecoveryContext,
 ...contextRecoveryContext,
 IRL:item(slang('IRL'),[['We can discuss the rules in the forum, then try the board game IRL.','The writer contrasts an online discussion with an in-person activity.'],['Have you met them IRL or only in the group chat?','The question is about whether the people have met offline.']],['Is IRL the same as offline?','Often, but IRL emphasizes the contrast with an online or virtual setting. People can still use their phones during an IRL meeting. Say “in person” if you specifically mean physically meeting.']),
 OFC:item(slang('OFC'),[['Could you check my draft? — OFC, send it over.','An affirmative answer to a request.'],['You already saved a copy, right? — ofc.','A short confirmation; punctuation and the relationship may affect the tone.']],['OFC versus FS','Both may confirm agreement. OFC can signal that the request is expected or welcome; FS stresses certainty. In a formal message, write out your answer.']),
 GM:item(slang('GM'),[['GM! Ready for our Saturday walk?','A morning greeting followed by a separate question.'],['GM, team. Thanks for yesterday’s help.','A friendly opening to a group chat.']],['Does GM always mean good morning?','No. A business title may refer to a general manager, while gaming communities can use GM for a game master or a good match. A greeting at the start of a message supports good morning.']),
 WYM:item(slang('WYM'),[['We need to start from scratch. — WYM by that?','The reader asks for clarification about what needs to be redone.'],['WYM, the appointment is already booked?','The writer is surprised and wants confirmation.']],['WYM versus WDYM','Both ask for an explanation. WDYM includes the do in “what do you mean?” If there could be disagreement, ask a specific question such as “Which part should we change?”']),
 HBY:item(slang('HBY'),[['I prefer the early train. HBY?','The writer invites the other person to share a preference.'],['My week has been busy, hby?','A return question about how the other person is doing.']],['HBY versus HYD','HBY returns an existing question; HYD asks how someone is doing. HBU is another spelling of the same question. HBY and HBU depend on what was just asked.']),
 JK:item(slang('JK'),[['I finished the entire puzzle in a minute. JK — it took an hour.','The second sentence identifies the exaggeration as a joke.'],['You owe me a million cookies, jk!','The abbreviation signals that the demand is not literal.']],['JK versus LOL','JK clarifies that a statement was not serious. LOL can mark amusement without withdrawing a statement. If a joke caused harm, a sincere clarification is more helpful than JK alone.']),
 WBY:item(slang('WBY'),[['I chose the red notebook, wby?','The writer returns the question about the other person’s choice.'],['I can meet on Friday. WBY?','The writer asks about the other person’s availability.']],['WBY versus WBU','Both usually ask what about you? WBU uses U as a substitute for you; WBY writes the initial Y. Spelling out the question avoids confusion for unfamiliar readers.']),
 NTY:item(slang('NTY'),[['Would you like another round? — NTY, I need to head home.','A polite refusal of an invitation.'],['Want me to send the file again? — NTY, I have it.','The recipient does not need the extra help.']],['How can I decline an offer clearly?','NTY is a concise refusal, not a request for persuasion. “No, thank you” is easier to understand, particularly with a new contact. Give a reason only if you want to.']),
 IDK:item(cambridge('IDK'),[['Which room are we in? — IDK, let’s ask the organizer.','The writer admits not knowing and suggests how to find the answer.'],['IDK whether the shop is open on Sunday.','The uncertainty applies to a specific fact.']],['IDK versus IG','IDK signals that the person does not know. When IG means “I guess,” it may indicate a tentative answer or agreement. Neither expression establishes a fact.']),
 GOAT:item(['Dictionary.com — G.O.A.T.','https://www.dictionary.com/culture/slang/g-o-a-t'],[['That goalkeeper is the GOAT in my opinion.','The writer praises the player and identifies the judgment as personal.'],['Thanks for fixing my bike. You’re the GOAT!','A playful compliment for doing something especially well.']],['Is GOAT always a literal ranking?','No. It can be exaggerated praise among friends, and the animal word remains a separate meaning. A claim that someone ranks first in a real competition needs criteria and evidence.']),
 FS:item(slang('FS'),[['Are you coming to the rehearsal? — FS!','The reply strongly confirms the plan.'],['Two chairs FS; pickup only.','On a marketplace listing, FS is more likely to mean for sale.']],['How do I distinguish for sure from for sale?','Look for the topic and grammatical role. An answer to an invitation supports for sure; a listing with an item, price, or pickup arrangement supports for sale.']),
 NVM:item(slang('NVM'),[['Can you find the address? NVM, it’s on the ticket.','The earlier request is withdrawn because the answer is available.'],['I was going to ask about Saturday, but nvm.','The writer no longer wants to ask the question; the reason is unspecified.']],['NVM versus DW','NVM usually withdraws a request or discussion. DW reassures someone. If the situation is tense, explain what changed rather than sending only NVM.']),
 IG:item(slang('IG'),[['I can try the later bus, ig.','The writer tentatively accepts a suggestion.'],['I shared the drawing on IG.','The preposition on and a reference to a post support Instagram.']],['IG versus IDK','I guess implies a tentative view, whereas I don’t know identifies a lack of knowledge. IG can also name Instagram, especially near a handle, profile, or post.']),
 FOMO:item(cambridge('FOMO'),[['Everyone posted festival photos and I felt FOMO.','The person worries about missing a shared experience.'],['I was tempted to buy a ticket because of FOMO, but I decided to rest.','Fear of missing out is the stated motivation, not a requirement to participate.']],['Does FOMO mean the same as envy?','They can overlap, but FOMO focuses on the experience or chance someone fears missing. Envy concerns wanting what another person has. The slang is not a clinical diagnosis.']),
 ILY:item(slang('ILY'),[['You remembered my birthday — ILY!','A warm response to a thoughtful gesture.'],['Goodnight, ILY. Talk tomorrow.','An affectionate closing; the relationship determines its tone.']],['Does ILY mean someone wants a romantic relationship?','Not necessarily. Friends and family may use it too. An abbreviation is not evidence of a change in someone’s feelings or permission to assume a relationship.']),
 IMHO:item(slang('IMHO'),[['IMHO, we should move the title above the diagram.','The writer offers a preference, not a settled rule.'],['IMHO, the old schedule worked better. What do you think?','The speaker makes room for another opinion.']],['IMHO versus TBH','IMHO frames a statement as the writer’s opinion. TBH emphasizes candor; it need not mark a personal preference. Neither abbreviation makes a claim true.']),
 LMK:item(slang('LMK'),[['LMK by Friday if you can attend.','The sender needs a response by a specified day.'],['LMK when the document is ready to review.','A request for a future status update rather than an immediate answer.']],['LMK versus HMU','LMK asks for particular information or a decision. HMU invites someone to get in touch more generally. Specify the topic or deadline when it matters.']),
 DM:item(cambridge('DM'),[['I’ll DM you the meeting link.','DM acts as a verb describing the delivery method.'],['I received a DM about the art show.','DM acts as a noun naming an individual message.']],['DM versus GC','A DM is a direct message; a group chat has multiple participants. Neither label promises secrecy, because recipients may share or save messages.']),
 AFK:item(cambridge('AFK'),[['AFK for a moment — back after I answer the door.','A temporary absence with an expected return.'],['Our teammate is AFK; let’s wait before starting.','The writer explains that another player is currently unavailable.']],['AFK versus BRB','AFK describes a state of being away or inactive. BRB says the writer expects to return shortly. Use a specific return time if your teammates need to plan.']),
 GTG:item(slang('GTG'),[['GTG, the train is arriving.','The writer needs to leave.'],['All files uploaded; we’re GTG.','The task is ready to proceed, so good to go fits the context.']],['GTG versus TTYL','When GTG means got to go, it explains a departure. TTYL signals a later conversation instead. GTG can also mean good to go, so it cannot always replace TTYL.'])
};

// Curated entry-to-entry relationships, and genuinely relevant reading guides.
// Each term points only to existing same-language entries; flagged destinations
// are never inserted on non-flagged pages. Nothing is translated or synthesized at build time.
const read='how-to-read-texting-abbreviations',social='social-media-abbreviations',plans='english-messages-making-plans',etiquette='texting-etiquette',work='workplace-chat-short-forms',slangGuide='slang-words-meanings',privacy='chat-boundaries-and-wyll',learn='learn-internet-english',sensitive='understanding-sensitive-slang';
const nav=(terms,...guides)=>({terms,guides});
export const contextNavigation={
 ...gscRecoveryNavigation,
 ...legacyRecoveryNavigation,
 ...contextRecoveryNavigation,
 BW:nav(['YW','TYT','QTY'],read),HN:nav(['OP','JS','WYM'],read,social),Bev:nav(['QTY','MMS','DSL'],read),
 DT:nav(['WYD','WYM','FS'],read,plans),YH:nav(['OFC','FS','MK'],etiquette,plans),TTYL:nav(['GTG','BRB','CYA'],etiquette,plans),
 NTN:nav(['NM','NVM','NTY'],read),DSL:nav(['MMS','DLT','CMP'],read),FMP:nav(['WYM','CMP','WWA'],read),
 JS:nav(['JK','TBH','IMHO'],read,etiquette),MK:nav(['OFC','YH','FS'],etiquette,plans),MMS:nav(['DM','GC','DSL'],work,read),
 OP:nav(['DM','POV','Noob'],social,slangGuide),QTY:nav(['ETA','TBD','TOC'],work,read),SB:nav(['PU','DM','GC'],social,read),
 WYD:nav(['WYA','WBU','HBY'],plans,read),CYC:nav(['GC','DM','CMP'],social,read),DLT:nav(['DSL','MMS','CMP'],read),
 FTF:nav(['IRL','DM','GC'],plans,read),JIT:nav(['ETA','Noob','GOAT'],slangGuide,read),Smexy:nav(['Rizz','GOAT','Low-key'],slangGuide),
 TOC:nav(['QTY','FYI','TBD'],work,read),XO:nav(['ILY','IMY','TYSM'],etiquette,read),
 DW:nav(['YW','NVM','TYT'],etiquette,plans),GC:nav(['DM','CFS','IG'],social,read),IMAO:nav(['IMHO','TBH','JS'],etiquette,read),
 IMS:nav(['IMHO','NVM','WYM'],read),Moots:nav(['IG','DM','OOMF'],social,slangGuide),Noob:nav(['AFK','OP','NPC'],learn,slangGuide),
 BIL:nav(['DM','IRL','ILY'],read,etiquette),OMS:nav(['QTY','TOC','SSA','ETA'],work,read),OWO:nav(['LOL','XD','Rizz'],'emoji-meaning-and-context',slangGuide),
 PH:nav(['SYD','ETA','WYM'],read),PU:nav(['DM','SB','CFS'],social,read),'Stop the cap':nav(['No cap','FR','Bet'],slangGuide),
 SYD:nav(['PH','ETA','WYM'],read),CFS:nav(['GC','DM','IG'],social,privacy),WWA:nav(['WYM','WDYM','CMP'],read),
 YW:nav(['DW','NTY','TYSM'],etiquette,read),'304':nav(['DNI','WYM','SFW'],sensitive,read),ASL:nav(['DNI','WYA','DM'],privacy,read),
 ATP:nav(['LMK','HMB','WYM'],read),DWS:nav(['DW','TYT','WYM'],sensitive,read),EMA:nav(['DM','FYI','MMS'],work,read),
 FFS:nav(['NVM','DW','STG'],sensitive,etiquette),GTS:nav(['GTG','TTYL','GM'],etiquette,read),
 HMB:nav(['HMU','LMK','DM'],etiquette,plans),HY:nav(['YH','GM','OFC'],read),ION:nav(['IDK','NVM','BTW'],read),
 JSP:nav(['IDK','WYM','NVM'],read),MBN:nav(['FOMO','IMHO','TBH'],slangGuide,read),ASF:nav(['FR','No cap','FS'],sensitive,slangGuide),
 SSA:nav(['TOC','FYI','QTY'],work,read),STTM:nav(['DNI','NVM','WYM'],privacy,etiquette),Swass:nav(['DW','TMI','WYM'],sensitive,slangGuide),
 TLDR:nav(['PPL','FYI','TBH'],read,learn),Torta:nav(['DNI','WYM','TMI'],sensitive,slangGuide),
 CMP:nav(['WYM','WWA','FMP'],read),FN:nav(['AFK','OP','GTG'],read,learn),Ima:nav(['OTW','WYD','GTG'],plans,read),
 PPL:nav(['IDK','BTW','TLDR'],read,learn),
 // The shorter English entries with independently attested meanings.
 IRL:nav(['FTF','DM','AFK'],read,plans),OFC:nav(['FS','YH','MK'],plans,etiquette),GM:nav(['HY','HYD','YH'],etiquette,read),
 WYM:nav(['WDYM','IDK','HBY'],read,etiquette),HBY:nav(['WBU','WBY','HYD'],plans,read),JK:nav(['JP','LOL','JS'],etiquette,read),
 WBY:nav(['WBU','HBY','WYD'],plans,read),NTY:nav(['NVM','TYSM','DW'],plans,etiquette),IDK:nav(['WYM','IG','NVM'],read),
 GOAT:nav(['Noob','OP','Rizz'],slangGuide),FS:nav(['OFC','YH','FR'],plans,read),NVM:nav(['DW','NTY','IDK'],etiquette,read),
 IG:nav(['DM','IDK','CFS'],social,read),FOMO:nav(['MBN','FYP','GOAT'],slangGuide),ILY:nav(['IMY','XO','TYSM'],etiquette,read),
 IMHO:nav(['TBH','IMAO','JS'],etiquette,read),LMK:nav(['HMU','HMB','WBU'],plans,etiquette),DM:nav(['GC','PU','IG'],social,privacy),
 AFK:nav(['BRB','GTG','IRL'],learn,etiquette),GTG:nav(['TTYL','CYA','AFK'],plans,etiquette)
};

// Small, purpose-specific reciprocal additions to existing in-depth guides.
// We use their existing list UI rather than publishing more near-duplicate pages.
export const guideQualityTerms={
 [read]:['HN','CMP','WWA','DT','NTN','IG','FS','GTG'],
 [social]:['SB','PU','CFS','Moots','GC','IG'],
 [plans]:['WYD','HBY','WBY','NTY','LMK','OFC','FS','FTF'],
 [etiquette]:['DW','YW','NVM','JK','IMHO','IMS','XO'],
 [work]:['MMS','OMS','SSA','EMA','JIT','LGTM','AFAIK'],
 'professional-email-phrases':['Thanks for reaching out','Confirm receipt','LGTM'],
 [slangGuide]:['GOAT','Stop the cap','Noob','FOMO','MBN','Moots','Cooked','Delulu','Unc','Janky'],
 [privacy]:['STTM','CFS','DM'],
 [learn]:['IDK','AFK','IRL','GTS','TLDR','PPL'],
 'emoji-meaning-and-context':['OWO','XO','JK']
};

qualityContext.HBY.refs.push(slang("HBU"));
