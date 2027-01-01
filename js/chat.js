// Jazque Assistant: an automated, rule-based chat that runs entirely in the browser (no server, nothing sent or stored).
(()=>{
// Safe defaults so the chat still works if an older data.js is on the site.
const SO=typeof SOCIAL!=="undefined"?SOCIAL:{whatsapp:"https://wa.me/254741209140?text=Hello%20Jazque%20Technologies"};
const BZ=typeof BUSINESS!=="undefined"?BUSINESS:{email:"jazquetechnologies@gmail.com",phone:"+254 741 209 140",address:""};
console.info("Jazque chat assistant loaded");
const ok=u=>/^https:\/\/[^\s"'<>]+$/.test(u||"");
const wa=ok(SO.whatsapp)?SO.whatsapp:"";
const E=BZ.email,P=BZ.phone;
const a=(h,t,ext)=>`<a href="${h}"${ext?' target="_blank" rel="noopener noreferrer"':""}>${t}</a>`;
const contact=()=>`You can reach our team here:<br>✉ ${a("mailto:"+E,E,1)}<br>☎ ${a("tel:"+P.replace(/\s/g,""),P,1)}${wa?`<br>💬 ${a(wa,"Chat on WhatsApp",1)}`:""}${["tiktok","facebook","x"].filter(k=>ok(SO[k])).map(k=>`<br>${a(SO[k],{tiktok:"TikTok",facebook:"Facebook",x:"X"}[k],1)}`).join("")}<br>Or use the ${a("#contact","contact form")}.`;
const human=()=>`I'm an automated assistant, so I can't hold a full conversation, but a person from our team will reply once you contact us.<br>${contact()}`;
const byId=i=>PRODUCTS.find(p=>p.id==i);
const one=p=>`<strong>${p.n}</strong>: ${p.d}<br>From ${fmt(p.p)} (starting price). ${a("#shop","See it in the shop")}`;
const NOTE="Prices are starting prices in KES, may exclude taxes and third-party costs, and are confirmed in a written quote.";
const INTENTS=[
{k:["hello","hi","hey","jambo","habari","good morning","good afternoon","good evening"],a:()=>"Hello! I'm Jazque's automated assistant, available any time. Ask me about our services, prices, projects or how to reach us."},
{k:["thanks","thank you","asante","cheers"],a:()=>"You're welcome! Is there anything else I can help with?"},
{k:["bye","goodbye","see you"],a:()=>"Goodbye! You can come back to chat any time."},
{k:["human","agent","person","someone","representative","speak to","talk to","real person"],a:human},
{k:["contact","email","phone","call","whatsapp","reach","number","message you"],a:contact},
{k:["school","website","web","site","landing","business website"],a:()=>`${one(byId(1))}<br><br>${one(byId(2))}`},
{k:["support","ict","maintenance","it help","troubleshoot"],a:()=>one(byId(3))},
{k:["dashboard","analytics","data","report","reporting","spreadsheet"],a:()=>one(byId(4))},
{k:["software","system","app","custom","platform","build"],a:()=>one(byId(5))},
{k:["integration","integrate","connect","systems integration"],a:()=>one(byId(6))},
{k:["price","prices","pricing","cost","costs","how much","quote","fee","fees","charge","package","packages","rates"],a:()=>`Our packages start at:<ul>${PRODUCTS.map(p=>`<li>${p.n}: from ${fmt(p.p)}</li>`).join("")}</ul>${NOTE} ${a("#shop","See all packages")}`},
{k:["service","services","offer","what do you do","what can you do","help with","solutions"],a:()=>`We offer:<ul>${PRODUCTS.map(p=>`<li>${p.n}</li>`).join("")}</ul>${a("#shop","View the details")} or ask me about any of them.`},
{k:["project","projects","portfolio","work","examples","church","unipath","kavingoni","bizyangu","careers","county"],a:()=>`Some of our projects:<ul>${WORK.map(w=>`<li>${w[0]}</li>`).join("")}</ul>${a("#projects","See all projects")}`},
{k:["refund","refunds","cancel","money back","cancellation"],a:()=>`Our refund policy covers cancellations, delivered work and monthly support. ${a("#refunds","Read the Refund Policy")}`},
{k:["privacy","personal data","data protection","gdpr"],a:()=>`We only ask for what we need and never sell personal data. ${a("#privacy","Read the Privacy Policy")}`},
{k:["terms","conditions","agreement","contract"],a:()=>`You can read our ${a("#terms","Terms & Conditions")}. A binding agreement exists only once we confirm scope, price and timeline in writing.`},
{k:["pay","payment","payments","mpesa","m-pesa","invoice","deposit"],a:()=>"We don't take payments on this website. Payment terms are set out in your written quote. Please contact the team to ask how payment works for your project.<br><br>"+contact()},
{k:["how long","timeline","deadline","duration","turnaround","when will"],a:()=>`Timelines depend on the scope of the project and are confirmed in a written quote. ${a("#contact","Tell us about your project")} for an estimate.`},
{k:["where","location","address","office","based","visit"],a:()=>(BZ.address?`Our address: ${BZ.address}.<br>`:"")+"For location or visit questions, please contact us first.<br><br>"+contact()},
{k:["hours","open","available","online","24/7","time"],a:()=>`I'm available 24/7, and our team replies to emails and WhatsApp messages as soon as they can.<br>${contact()}`},
{k:["bot","robot","ai","automated"],a:()=>"Yes, I'm an automated assistant that answers common questions using information from this website. For anything else, our team will help once you contact them."}
];
const norm=s=>s.toLowerCase().replace(/[^a-z0-9\/+ -]/g," ").replace(/\s+/g," ").trim();
const answer=raw=>{const q=" "+norm(raw)+" ";let best=null,top=0;for(const it of INTENTS){let s=0;for(const k of it.k){if(q.includes(" "+k+" "))s+=k.includes(" ")?2:1}if(s>top){top=s;best=it}}return best?best.a():`I'm not sure I understood that. You can ask about our services, prices or projects, or reach our team directly.<br>${contact()}`};
const QUICK=["Services","Prices","Our projects","Talk to a person","Contact details"];
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const btn=el("button","chat-btn",'<span aria-hidden="true">💬</span><span class="chat-btn-t">Chat with us</span>');btn.type="button";btn.setAttribute("aria-label","Chat with us");btn.setAttribute("aria-expanded","false");btn.setAttribute("aria-controls","chat");
const box=el("div","chat");box.id="chat";box.setAttribute("role","dialog");box.setAttribute("aria-label","Chat with Jazque Assistant");
box.innerHTML='<div class="chat-h"><div><strong>Jazque Assistant</strong><small>Automated · available 24/7</small></div><button type="button" class="chat-x" aria-label="Close chat">✕</button></div><div class="chat-log" id="chatlog" role="log" aria-live="polite"></div><div class="chat-q" id="chatq"></div><form class="chat-f" id="chatf" autocomplete="off"><input id="chati" type="text" maxlength="300" aria-label="Type your question" placeholder="Type your question"><button type="submit" class="btn sm">Send</button></form><p class="chat-n">Automated assistant: general information only. Please don\'t share passwords or sensitive details. Messages stay in your browser.</p>';
document.body.append(btn,box);
const log=box.querySelector("#chatlog"),inp=box.querySelector("#chati"),q=box.querySelector("#chatq");
const say=(h,me)=>{const m=el("div","msg "+(me?"me":"bot"));if(me)m.textContent=h;else m.innerHTML=h;log.append(m);log.scrollTop=log.scrollHeight};
QUICK.forEach(t=>{const b=el("button","chip");b.type="button";b.textContent=t;b.onclick=()=>ask(t);q.append(b)});
const ask=t=>{t=t.trim().slice(0,300);if(!t)return;say(t,true);setTimeout(()=>say(answer(t)),350)};
box.querySelector("#chatf").onsubmit=e=>{e.preventDefault();ask(inp.value);inp.value=""};
const open=o=>{box.classList.toggle("open",o);btn.setAttribute("aria-expanded",o);btn.hidden=o&&matchMedia("(max-width:520px)").matches;if(o){if(!log.children.length)say("Hello! I'm Jazque's automated assistant, here 24/7. Choose a topic below or type your question.");inp.focus()}else btn.focus()};
log.addEventListener("click",e=>{if(e.target.closest('a[href^="#"]')){btn.hidden=false;open(false)}});
btn.onclick=()=>open(true);box.querySelector(".chat-x").onclick=()=>{btn.hidden=false;open(false)};
addEventListener("keydown",e=>{if(e.key=="Escape"&&box.classList.contains("open")){btn.hidden=false;open(false)}});
// social buttons + WhatsApp contact button
const IC={whatsapp:["WhatsApp",'<path d="M3 21l1.6-4.6A8.5 8.5 0 1 1 8 19.6z"/><path d="M9 9c0 3 3 6 6 6l1.5-1.5-2-1-1 .7c-1-.4-2-1.4-2.4-2.4l.7-1-1-2z"/>'],tiktok:["TikTok",'<path d="M14 3v11.5a3.5 3.5 0 11-3.5-3.5M14 3c.3 2.5 2 4.3 5 4.5"/>'],facebook:["Facebook",'<path d="M14 8h3V4h-3a4 4 0 00-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>'],x:["X",'<path d="M4 4h4l12 16h-4zM20 4l-6.5 7M4 20l6.5-7"/>']};
const so=document.getElementById("fsoc");
if(so)so.innerHTML=Object.entries(IC).filter(([k])=>ok(SO[k])).map(([k,[l,s]])=>`<a href="${SO[k]}" target="_blank" rel="noopener noreferrer" aria-label="Jazque Technologies on ${l} (opens in a new tab)"><svg viewBox="0 0 24 24" aria-hidden="true">${s}</svg></a>`).join("");
const wb=document.getElementById("wabox");
if(wb&&wa)wb.innerHTML=`<a class="btn" href="${wa}" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>`;
})();
