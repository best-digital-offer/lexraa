// Original editorial examples for the 16 highest-appearance paths in the saved
// 29 Dec 2026 AI citation inventory. Historical citation counts are not ranking signals.
const source=(name,url)=>[name,url];
export const citationPriority={
 BW:{refs:[source("Slang.net — BW in messages","https://slang.net/meaning/bw"),source("Slang.net — b/w as between","https://slang.net/meaning/b/w"),source("Oxford Learner's Dictionaries — b/w","https://www.oxfordlearnersdictionaries.com/definition/english/b-w")],contexts:[
 ["Thanks for your help. BW, Ana","A friendly closing: best wishes."],
 ["Choose b/w the two blue folders.","Between: there are two alternatives."],
 ["Please print the sketch in b/w.","Black and white: the printing instruction concerns color."]],
 answer:["Does BW always mean best wishes?","No. A sign-off followed by a name supports best wishes; a choice between two objects or an instruction about a photo can support a different reading. If a decision matters, write out the words."],related:["TYT","TTYL","YW","QTY"]},
 HN:{refs:[source("Hacker News — welcome and community overview","https://news.ycombinator.com/newswelcome.html")],contexts:[
 ["The developer shared a demo on HN.","The technology community Hacker News fits this subject."],
 ["HN?","An isolated pair of initials does not establish a stable meaning."]],
 answer:["What does HN mean in a text from a friend?","It may be a private abbreviation or someone's initials. The official Hacker News site uses HN for its own community, but that is evidence for technology discussions, not proof of an everyday texting expansion. Ask what the letters refer to."],related:["OP","DM","JS","WYM"]},
 Bev:{refs:[source("Collins — community word suggestion for bev (not a dictionary entry)","https://www.collinsdictionary.com/submission/26205/bev%2B%28informal%29"),source("US Department of Energy — electric vehicles","https://afdc.energy.gov/vehicles/electric")],contexts:[
 ["Let's have a bev while we wait.","Informal shortening of beverage. The type of drink is unspecified."],
 ["The BEV needs a charging stop.","The topic is a battery electric vehicle, not a drink."],
 ["Bev is meeting us at the station.","Bev is being used as a person's name."]],
 answer:["Does a BEV have the same powertrain as an HEV?","No. BEV refers to a battery-powered all-electric vehicle; HEV is a hybrid with a combustion engine and an electric motor. PHEV is a plug-in hybrid. The automotive terms are not derived from beverage."],related:["QTY","MMS","DSL"]},
 DT:{refs:[source("Dictionary.com — DT, including double tap and other readings","https://www.dictionary.com/browse/dt"),source("ProperSlang — reported down-to use (informal glossary; contains mature terms)","https://properslang.com/define/dt"),source("ASHA — d/t in documentation","https://www.asha.org/practice-portal/professional-issues/documentation-in-health-care/common-medical-abbreviations")],contexts:[
 ["DT play a round after dinner?","A possible invitation: are you down to play? The expansion is reported in informal slang glossaries, not a universal rule."],
 ["DT the photo if you like it.","In a social-media instruction, double tap is another documented reading."],
 ["DT","Without a topic, the initials are ambiguous."]],
 answer:["What is a clear reply to DT?","If the message is clearly an invitation, you could say ‘Sure, what time?’ Otherwise ask ‘Do you mean down to, or something else?’ Double tap and down to are different uses; do not infer consent or intentions from the abbreviation alone."],related:["WYD","WYM","FS","WBU"]},
 YH:{refs:[source("Collins Dictionary — yh","https://www.collinsdictionary.com/dictionary/english/yh"),source("Slang.net — yh","https://slang.net/meaning/yh")],contexts:[
 ["Did you get my message? — yh, thanks.","A brief confirmation of receipt."],
 ["Can you join at eight? — yh, see you then.","Agreement with the proposed time."]],
 answer:["Is YH rude or a sign of romantic interest?","Not inherently. YH abbreviates yeah. A bare reply may sound abrupt to some readers, but the surrounding conversation determines whether it is friendly, dismissive or simply efficient. Add a few words when the tone could be misunderstood."],related:["MK","FS","MHM","YW"]},
 TTYL:{refs:[source("Oxford Learner's Dictionaries — TTYL","https://www.oxfordlearnersdictionaries.com/definition/english/ttyl")],contexts:[
 ["My bus is here, TTYL!","The conversation is ending for now."],
 ["BRB, answering the door.","BRB suggests a shorter interruption and a possible return to the same chat."]],
 answer:["Does TTYL have a special meaning in dating or intimate messages?","The standard expansion is talk to you later. A dating conversation does not change that ordinary meaning by itself; it is not evidence of attraction or a particular intimate intent. It also does not guarantee a reply at a specific time."],related:["BRB","GTG","CYA","TYT"]},
 NTN:{refs:[source("Slang.org — visitor-submitted nothing reading (limited evidence)","https://www.slang.org/ntn-meaning-definition/"),source("Slang.net — no thanks needed","https://slang.net/meaning/ntn")],contexts:[
 ["What are you up to? — ntn much.","The reported nothing interpretation fits this casual question; data on frequency are limited."],
 ["Thanks for checking the list. — NTN.","No thanks needed is another reported expansion that could fit a response to gratitude."]],
 answer:["Is NTN the same as NTM or NM?","Nothing can be shortened in several ways, but NTN is not a consistently established universal texting form. NTM and NM can also be ambiguous. If the sentence does not establish the meaning, ask instead of assuming a specific expansion."],related:["NTM","NM","WYD","YW"]},
 DSL:{refs:[source("Cambridge Dictionary — DSL","https://dictionary.cambridge.org/dictionary/english/dsl")],contexts:[
 ["Does this modem support DSL?","The writer is asking about internet access over telephone-line infrastructure."],
 ["DSL is the only connection available here.","The topic is broadband availability, not a chat expression."]],
 answer:["Why can DSL mean different things in a message?","Technical and informal communities can use the same letters differently. Digital subscriber line is the documented networking expansion. A separate vulgar use is not appropriate as a label for someone; the technical source does not establish a slang definition."],related:["MMS","JS","DM"]},
 FMP:{refs:[],contexts:[
 ["Our facilities team is preparing for the FMP credential.","The workplace context points toward Facility Management Professional."],
 ["FMP, this thing won't turn on.","The surrounding frustration is not enough to establish a particular expansion."]],
 answer:["How should I interpret FMP on social media?","There is not enough reliable evidence to define a universal social-media meaning. Platform or device mentions alone do not settle the phrase. The most accurate response is to ask the writer to spell it out."],related:["WYM","WDYM","JS","MMS"]},
 JS:{refs:[source("Slang.net — JS in chat","https://slang.net/meaning/js"),source("MDN — JavaScript glossary","https://developer.mozilla.org/en-US/docs/Glossary/JavaScript")],contexts:[
 ["We might miss the first train, js.","An informal just-saying aside, not a command."],
 ["The JS loads after the HTML.","The web-development context points to JavaScript."]],
 answer:["What is the difference between JS and JK?","JS may introduce or soften a comment; JK means just kidding and can mark a statement as a joke. They are not interchangeable. Neither makes an unkind statement automatically harmless."],related:["JK","TBH","IMHO","WYM"]},
 MK:{refs:[source("Hushed Support — MK texting shorthand","https://support.hushed.com/hc/en-us/articles/39533673000205-What-does-MK-mean-in-text")],contexts:[
 ["I'll email you the map. — mk, thanks!","A casual confirmation."],
 ["We need to restart. — mk.","An acknowledgment with an unclear tone; it does not prove annoyance."]],
 answer:["Is MK the same as OK?","They can serve a similar purpose in informal chat. MK is a conversational spelling, sometimes read as mm, okay. If a reply seems unclear, ask directly or use ‘Okay, that works’ to make agreement explicit."],related:["YH","MHM","FS","YW"]},
 MMS:{refs:[source("NIST — Multimedia Messaging Service definition","https://csrc.nist.gov/glossary/term/multimedia_messaging_service"),source("Apple Support — iMessage, RCS and SMS/MMS differences","https://support.apple.com/en-in/104972")],contexts:[
 ["My carrier says that photo was sent via MMS.","The picture traveled using multimedia messaging."],
 ["The plain text arrived as SMS.","SMS stands for Short Message Service. A plain text is different from a picture attachment."]],
 answer:["Is MMS the same as RCS or an app message?","No. MMS is a carrier-supported messaging standard for media, while RCS is another messaging standard with different supported features. Internet messaging apps can use their own services. Device, plan and recipient support can affect the delivery method."],related:["SMS","DM","DSL","JS"]},
 OP:{refs:[source("Slang.net — OP in gaming and forums","https://slang.net/meaning/op")],contexts:[
 ["OP added the missing details in an edit.","The author who started the thread is the original poster."],
 ["That shield is OP in this game mode.","The speaker thinks the shield is overpowered."]],
 answer:["How can I tell which meaning of OP fits?","When OP refers to a person who made a post, original poster is usually appropriate. When OP describes a weapon, character, skill or game mechanic, overpowered is more likely. The two senses are distinct."],related:["Noob","NPC","AFK","DM"]},
 QTY:{refs:[],contexts:[
 ["QTY 2; unit: carton; 12 per carton.","There are two cartons, containing 24 individual items altogether."],
 ["QTY 7; unit: piece.","Seven individual pieces are requested."]],
 answer:["Does QTY mean price or the number of items?","QTY stands for quantity. It does not give the price, and it counts whatever unit the listing specifies. Check the unit and pack size first; then multiply the number of packages by the number per package if you need the individual-item total."],related:["PPL","FYI","MMS"]},
 SB:{refs:[],contexts:[
 ["Here's a photo from the park. SB when you're free.","In a Snapchat context, an optional request to send a snap back."],
 ["Did sb leave a water bottle here?","Somebody fits the grammatical position of a person."]],
 answer:["Does SB mean someone has to reply?","No. In a casual Snapchat message, snap back may be a request for a response, not an obligation. A separate somebody reading can appear in ordinary text. The letters alone do not reveal the sender's private intentions."],related:["PU","CFS","JSP","DM"]},
 WYD:{refs:[source("Dictionary.com — WYD acronym","https://www.dictionary.com/culture/acronyms/wyd")],contexts:[
 ["WYD this afternoon?","A question about plans or availability."],
 ["WYD with the spare keys?","A literal question about what someone is doing with an object."]],
 answer:["How do I answer WYD?","Choose a reply that matches what you want to share: ‘Finishing a project,’ ‘Not much, WBU?’ or ‘Busy right now, talk later.’ The question can start a casual conversation, but it is not necessarily an invitation or a flirtation."],related:["WBU","HRU","HYB","WYM"]}
};
export const citationPriorityAliases={
 BW:["bw meaning in text","what does bw mean","bw meaning in email"],
 HN:["hn meaning in text","what does hn mean","hn hacker news meaning"],
 Bev:["bev meaning","bev meaning in slang","define bev","bev vs hev","what does bev stand for"],
 DT:["dt meaning in text","what does dt mean in text","dt meaning on social media"],
 YH:["yh meaning in text","what does yh mean in a text"],
 TTYL:["ttyl meaning in text","what does ttyl mean","ttyl meaning in chat"],
 NTN:["ntn meaning in text","what does ntn mean","ntn meaning in slang"],
 DSL:["dsl meaning","what does dsl stand for","dsl meaning in slang"],
 FMP:["fmp meaning in text","what does fmp mean in text","what does fmp mean"],
 JS:["js meaning in text","what does js mean in texting"],
 MK:["mk meaning in text","what does mk mean in text"],
 MMS:["mms meaning","what does mms stand for","multimedia messaging service meaning"],
 OP:["op meaning in slang","op meaning in gaming","original poster meaning"],
 QTY:["qty meaning","abbreviation of quantity","abbreviation quantity","what does qty mean"],
 SB:["sb meaning on snapchat","sb meaning in text","what does sb mean"],
 WYD:["wyd meaning in text","what does wyd mean","wyd meaning in chat"]
};
