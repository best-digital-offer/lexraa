"use strict";
(()=>{
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)];
const normalize=s=>String(s).normalize("NFKC").toLowerCase().replace(/\u0307/g,"").replace(/ı/g,"i").trim();
q("#language-select")?.addEventListener("change",e=>location.assign(e.target.value));
q(".menu-toggle")?.addEventListener("click",e=>{const nav=q(".topnav");nav.classList.toggle("open");e.currentTarget.setAttribute("aria-expanded",nav.classList.contains("open"));});
// Filter the static FAQ in the current browser; never submit the query to a server.
if(q("#home-faq-search")){
 const input=q("#home-faq-search"),clear=q("#home-faq-clear"),counter=q("#home-faq-count"),empty=q("#home-faq-empty");
 const items=qa(".faq-item");
 const key=s=>normalize(s).normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[^\p{L}\p{N}\p{M}]+/gu," ").trim();
 const searchable=items.map(item=>({item,haystack:key(item.textContent)}));
 function filter(){
  const terms=key(input.value).split(/\s+/).filter(Boolean);
  let count=0,match=null;
  for(const {item,haystack} of searchable){
   const visible=terms.every(term=>haystack.includes(term));item.hidden=!visible;
   if(visible){count++;match=item;}
   if(!terms.length)item.open=false;
  }
  counter.textContent=count+" / "+items.length;
  empty.hidden=count!==0;
  if(terms.length&&count===1)match.open=true;
 }
 input.addEventListener("input",filter);
 clear.addEventListener("click",()=>{input.value="";filter();input.focus();});
 q("#home-faq-controls").hidden=false;
 filter();
}
})();
