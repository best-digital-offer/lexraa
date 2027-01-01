// Internal site-search phrases, not claims of search volume in every locale.
// English phrases were observed in the historical Google Search Console report.
// Local forms are original learner-friendly queries for already existing entries.
const fsShortForm={
 en:"for sure abbreviation",
 fr:"abréviation de for sure",
 de:"abkürzung für for sure",
 es:"abreviatura de for sure",
 pt:"abreviação de for sure",
 nl:"afkorting van for sure",
 it:"abbreviazione di for sure",
 hi:"for sure का शॉर्ट फॉर्म",
 id:"singkatan for sure",
 tr:"for sure kısaltması",
 ar:"اختصار for sure",
 ja:"for sure の略語",
 zh:"for sure 的缩写",
 ru:"сокращение for sure",
 ko:"for sure 줄임말",
 fi:"for sure lyhenne",
 fil:"daglat ng for sure"
};
export const historicalChatSearchAliases=Object.fromEntries(Object.entries(fsShortForm).map(([l,localized])=>[l,{
 NTN:["ntn meaning","what does ntn mean in text","ntn meaning in chat","what does ntn mean in a text from a girl","ntn full form in chat"],
 FS:["fs meaning in chat","fs meaning in selling","fs meaning","for sure short form","fs meaning in relationship",localized],
 XO:["xo meaning","what does xo mean","what does xo mean in text","xo meaning in chat","what does xo mean from a girl"]
}]));
