const UNS=id=>`https://images.unsplash.com/${id}?auto=format&amp;fit=crop&amp;w=1200&amp;q=85`;
const image=(id,alt)=>/^assets\//.test(id)?`<img loading="lazy" decoding="async" alt="${alt||""}" src="${id}">`:`<img loading="lazy" decoding="async" alt="${alt||""}" src="assets/images/${id}.jpg" data-fb="${UNS(id)}">`;
const $=s=>document.querySelector(s),fmt=n=>"KES "+n.toLocaleString("en-KE");
const chainImg=(name,stock,alt)=>`<img loading="lazy" decoding="async" alt="${alt}" src="assets/images/${name}.webp" data-fb="assets/images/${name}.jpg${stock?` assets/images/${stock}.jpg ${UNS(stock)}`:""}">`;
const prodImg=p=>chainImg("service-"+p.id,IMAGES.service[p.id-1],p.n);
const shopCard=p=>`<div class="card" id="pkg-${p.id}"><div class="ph">aconst UNS=id=>`https://images.unsplash.com/${id}?auto=format&amp;fit=crop&amp;w=1200&amp;q=85`;
const image=(id,alt)=>/^assets\//.test(id)?`<img loading="lazy" decoding="async" alt="${alt||""}" src="${id}">`:`<img loading="lazy" decoding="async" alt="${alt||""}" src="assets/images/${id}.jpg" data-fb="${UNS(id)}">`;
const $=s=>document.querySelector(s),fmt=n=>"KES "+n.toLocaleString("en-KE");
const chainImg=(name,stock,alt)=>`<img loading="lazy" decoding="async" alt="${alt}" src="assets/images/${name}.webp" data-fb="assets/images/${name}.jpg${stock?` assets/images/${stock}.jpg ${UNS(stock)}`:""}">`;
const prodImg=p=>chainImg("service-"+p.id,IMAGES.service[p.id-1],p.n);
const shopCard=p=>`<div class="card" id="pkg-${p.id}"><div class="ph">${prodImg(p)}</div><h2>${p.n}</h2><p>${p.d}</p><div class="row"><span class="price">From ${fmt(p.p)}</span><button class="btn sm" data-a="${p.id}" aria-label="Request package: ${p.n}">Request package</button></div></div>`;
const homeSlide=(p,i)=>`<div class="slide" role="group" aria-roledescription="slide" aria-label="${i+1} of ${PRODUCTS.length}"><div class="ph">${prodImg(p)}</div><div class="cap"><span class="num">0${i+1}</span><h3>${p.n}</h3><p>${p.d}</p><a class="btn" href="#shop" data-go="${p.id}" aria-label="Request package: ${p.n}">Request package</a></div></div>`;
$("#hp").innerHTML=PRODUCTS.map(homeSlide).join("");
$("#pr").innerHTML=PRODUCTS.map(shopCard).join("");
const ky=KEY.map((k,i)=>`<div class="keyitem"><div class="bignum" aria-hidden="true">0${i+1}</div><img class="ill" src="assets/illustrations/${["discovery","secure","cloud","scale"][i]}.svg" alt="" width="200" height="200" loading="lazy"><h3>${k}</h3><p class="sub">${["We begin with the problem, the people using the solution and the outcome that matters.","Thoughtful access, reliable tooling and responsible data practices guide our delivery.","Solutions can be deployed to fit modern, connected ways of working.","Clear foundations make it easier to add features and serve more users over time."][i]}</p></div>`).join("");const kh=ky+ky;$("#ky").innerHTML=kh+kh.replace(/<div class="keyitem">/g,'<div class="keyitem" inert aria-hidden="true">');$("#ky").style.setProperty("--dur",KEY.length*14+"s");
{const ok=u=>/^https:\/\/[^\s"'<>]+$/.test(u||"");
const im=i=>chainImg("work-"+(i+1),null,WORK[i][0]);
$("#wk").innerHTML=WORK.map((w,i)=>`<div class="slide link" role="group" aria-roledescription="slide" aria-label="${i+1} of ${WORK.length}"><div class="ph"><a class="cover" href="#projects" data-gop="${i+1}" tabindex="-1" aria-hidden="true">${im(i)}</a></div><div class="cap"><span class="num">0${i+1}</span><h3>${w[0]}</h3><p>${w[1]}</p><a class="btn" href="#projects" data-gop="${i+1}" aria-label="View project: ${w[0]}">View project</a></div></div>`).join("");
$("#pj").innerHTML=WORK.map((w,i)=>{const L=ok(w[2]),img=im(i);return `<div class="card" id="proj-${i+1}"><div class="ph">${L?`<a class="cover" href="${w[2]}" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true">${img}</a>`:img}</div><h2>${w[0]}</h2><p>${w[1]}</p><div class="row">${L?`<a class="btn sm" href="${w[2]}" target="_blank" rel="noopener noreferrer" aria-label="View ${w[0]} live site (opens in a new tab)">View live site ↗</a>`:""}<a class="btn o sm" href="#contact">Start a similar project</a></div></div>`}).join("")}
const ICONS={website:['Website','<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'],linkedin:['LinkedIn','<path class="f" d="M4 9h4v11H4zM6 4a2 2 0 110 4 2 2 0 010-4zM10 9h4v1.5c.7-1 2-1.8 3.5-1.8 3 0 3.5 2 3.5 4.5V20h-4v-6c0-1.3-.3-2.2-1.6-2.2S14 12.7 14 14v6h-4z"/>'],x:['X','<path d="M4 4h4l12 16h-4zM20 4l-6.5 7M4 20l6.5-7"/>']};
const DEF={website:"#home",linkedin:"https://www.linkedin.com/",x:"https://x.com/"};
const okUrl=u=>/^https:\/\/[^\s"'<>]+$/.test(u);
$("#tm").innerHTML=TEAM.map(m=>`<div class="card"><div class="ph">${image(m.photo,m.name+", "+m.role.replace(/&amp;/g,"&"))}</div><h3>${m.name}</h3><div class="role">${m.role}</div><p>${m.bio}</p><div class="soc">${Object.entries(ICONS).map(([k,[l,s]])=>{const u=m.links[k],svg=`<svg viewBox="0 0 24 24" aria-hidden="true">${s.replace('class="f" ','')}</svg>`.replace('<svg viewBox','<svg'+(s.includes('class="f"')?' class="f"':'')+' viewBox');const w=okUrl(u)?u:DEF[k];return w[0]=="#"?`<a href="${w}" aria-label="${l}">${svg}</a>`:`<a href="${w}" target="_blank" rel="noopener noreferrer" aria-label="${m.name} on ${l}">${svg}</a>`}).join("")}</div></div>`).join("");
{const tile=x=>`<div class="partner${x.logo?"":" dummy"}">${x.logo?`<img loading="lazy" src="${x.logo}" alt="${x.name} logo">`:"<span>Your logo here</span>"}</div>`;
let half=[];while(half.length<8)half=half.concat(PARTNERS);const t=$("#pt");
t.innerHTML=half.map(tile).join("")+half.map(tile).join("").replace(/<img /g,'<img aria-hidden="true" ').replace(/alt="[^"]*"/g,'alt=""');
t.style.setProperty("--dur",half.length*4+"s")}
$("#cs").innerHTML=["General enquiry",...PRODUCTS.map(p=>p.n)].map(o=>`<option>${o}</option>`).join("");
$("#yr").textContent=new Date().getFullYear();
let cart={};try{const r=JSON.parse(localStorage.getItem("jq-cart")||"{}");for(const p of PRODUCTS){const q=r[p.id];if(Number.isInteger(q)&&q>0&&q<=99)cart[p.id]=q}}catch(e){}
const save=()=>{try{localStorage.setItem("jq-cart",JSON.stringify(cart))}catch(e){}};
function render(){let t=0,n=0;$("#ci").innerHTML=Object.entries(cart).map(([id,q])=>{const p=PRODUCTS.find(x=>x.id==id);if(!p)return"";t+=p.p*q;n+=q;return `<div class="item"><span>${p.n}<br><small>${fmt(p.p)} × ${q}</small></span><span><button class="btn o sm" data-m="${id}" aria-label="Remove one">−</button> <button class="btn o sm" data-a="${id}" aria-label="Add one">+</button></span></div>`}).join("")||"<p class='sub'>Your cart is empty.</p>";$("#cc").textContent=n;$("#ct").textContent=fmt(t)}
let goPkg=null,goProj=null;
document.addEventListener("click",e=>{const g=e.target.closest("[data-go]");if(g)goPkg=g.dataset.go;const gp=e.target.closest("[data-gop]");if(gp)goProj=gp.dataset.gop;const a=e.target.closest("[data-a]"),m=e.target.closest("[data-m]");
if(a){cart[a.dataset.a]=Math.min(99,(cart[a.dataset.a]||0)+1);save();render();openCart()}
if(m){const k=m.dataset.m;if(--cart[k]<=0)delete cart[k];save();render()}});
$("#cb").onclick=openCart;$("#cx").onclick=closeCart;addEventListener("keydown",e=>{if(e.key=="Escape")closeCart()});
$("#co").onclick=()=>{const l=Object.entries(cart).map(([id,q])=>{const p=PRODUCTS.find(x=>x.id==id);return `${q} x ${p.n} (${fmt(p.p*q)})`}).join("\n");if(l)location.href=`mailto:${EMAIL}?subject=${encodeURIComponent("Order request")}&body=${encodeURIComponent(l+"\n\nName:\nPhone:")}`};
$("#cf").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);for(const k of["n","e","m"])f.set(k,String(f.get(k)).trim().slice(0,2000));location.href=`mailto:${EMAIL}?subject=${encodeURIComponent(f.get("s")+" - "+f.get("n"))}&body=${encodeURIComponent(f.get("m")+"\n\nFrom: "+f.get("e")+"\n[Agreed to the Privacy Policy on the website]")}`};
function route(){const h=(location.hash||"#home").slice(1),id=document.getElementById(h)?.classList.contains("v")?h:"home";document.querySelectorAll("section.v").forEach(s=>s.classList.toggle("on",s.id==id));document.querySelectorAll("nav a.l").forEach(a=>a.classList.toggle("on",a.getAttribute("href")=="#"+id));document.title=TITLES[id];closeCart();const t=(goPkg&&id=="shop"&&document.getElementById("pkg-"+goPkg))||(goProj&&id=="projects"&&document.getElementById("proj-"+goProj));goPkg=goProj=null;if(t){t.scrollIntoView({block:"center"});t.classList.add("flash");setTimeout(()=>t.classList.remove("flash"),2200)}else scrollTo(0,0)}

const TITLES={home:"Home | Jazque Technologies",projects:"Projects | Jazque Technologies",privacy:"Privacy Policy | Jazque Technologies",terms:"Terms & Conditions | Jazque Technologies",cookies:"Cookie Policy | Jazque Technologies",refunds:"Refund Policy | Jazque Technologies",shop:"Services & Packages | Jazque Technologies",contact:"Contact Us | Jazque Technologies"};
function openCart(){$("#drawer").classList.add("open");$("#cb").setAttribute("aria-expanded","true");$("#cx").focus()}
function closeCart(){const d=$("#drawer");if(!d.classList.contains("open"))return;d.classList.remove("open");$("#cb").setAttribute("aria-expanded","false")}
document.addEventListener("error",e=>{if(e.target.tagName=="IMG"&&e.target.closest(".ph")){const f=e.target.dataset.fb;const l=(e.target.dataset.fb||"").split(" ").filter(Boolean);if(l.length){e.target.dataset.fb=l.slice(1).join(" ");e.target.src=l[0]}else e.target.remove()}},true);
function carousel(box,tr,dots,n,paged){const rm=matchMedia("(prefers-reduced-motion:reduce)").matches;let idx=0,paused=false,per=1;
const gap=()=>parseFloat(getComputedStyle(tr).columnGap)||0,sw=()=>tr.children[0].offsetWidth+gap();
const layout=()=>{if(!tr.clientWidth)return;per=Math.max(1,Math.round((tr.clientWidth+gap())/sw()));const c=paged?Math.ceil(n/per):Math.max(1,n-per+1);if(dots.children.length!=c)dots.innerHTML=Array.from({length:c},(_,i)=>`<button aria-label="Go to ${paged?"page":"item"} ${i+1}" data-i="${i}"></button>`).join("")};
const mark=()=>{if(!tr.clientWidth)return;idx=Math.min(Math.round(tr.scrollLeft/sw()),Math.max(0,n-per));const d=paged?Math.round(idx/per):idx;[...dots.children].forEach((x,i)=>x.classList.toggle("on",i==d))};
const go=i=>{if(!tr.clientWidth)return;layout();const m=Math.max(0,n-per),cur=idx;idx=i>m?(cur>=m?0:m):i<0?(cur<=0?m:0):i;tr.scrollTo({left:idx*sw(),behavior:rm?"auto":"smooth"})};
const step=()=>paged?per:1;
tr.addEventListener("scroll",mark,{passive:true});new ResizeObserver(()=>{layout();mark()}).observe(tr);
box.querySelector(".prev").onclick=()=>go(idx-step());box.querySelector(".next").onclick=()=>go(idx+step());
dots.onclick=e=>{const b=e.target.closest("[data-i]");if(b)go(paged?+b.dataset.i*per:+b.dataset.i)};
["mouseenter","focusin"].forEach(t=>box.addEventListener(t,()=>paused=true));["mouseleave","focusout"].forEach(t=>box.addEventListener(t,()=>paused=false));
if(!rm)setInterval(()=>{if(!paused&&!document.hidden&&!document.body.classList.contains("paused")&&$("#home").classList.contains("on"))go(idx+step())},4000)}
carousel($("#hpc"),$("#hp"),$("#hpd"),PRODUCTS.length,true);
carousel($("#wkc"),$("#wk"),$("#wkd"),WORK.length);
addEventListener("hashchange",route);route();render();
document.querySelectorAll(".ph img").forEach(i=>{if(i.complete&&i.naturalWidth===0)i.dispatchEvent(new Event("error"))});
const B=typeof BUSINESS!=="undefined"?BUSINESS:{tradingName:"Jazque Technologies",email:"jazquetechnologies@gmail.com",phone:"+254 741 209 140"};
document.querySelectorAll(".biz").forEach(b=>{const r=[["Trading name",B.tradingName],["Registered business name",B.legalName],["Registration number",B.regNo],["Address",B.address],["ODPC registration number",B.odpcNo],["Email",B.email],["Phone",B.phone]].filter(x=>x[1]);b.innerHTML="<dl>"+r.map(x=>`<dt>${x[0]}</dt><dd>${x[1]}</dd>`).join("")+"</dl>"});
$("#pm").onclick=e=>{const on=document.body.classList.toggle("paused");e.currentTarget.setAttribute("aria-pressed",on);e.currentTarget.textContent=on?"Resume animations":"Pause animations"};${prodImg(p)}</div><h2>${p.n}</h2><p>${p.d}</p><div class="row"><span class="price">From ${fmt(p.p)}</span><button class="btn sm" data-a="${p.id}" aria-label="Request package: ${p.n}">Request package</button></div></div>`;
const homeSlide=(p,i)=>`<div class="slide" role="group" aria-roledescription="slide" aria-label="${i+1} of ${PRODUCTS.length}"><div class="ph">${prodImg(p)}</div><div class="cap"><span class="num">0${i+1}</span><h3>${p.n}</h3><p>${p.d}</p><a class="btn" href="#shop" data-go="${p.id}" aria-label="Request package: ${p.n}">Request package</a></div></div>`;
$("#hp").innerHTML=PRODUCTS.map(homeSlide).join("");
$("#pr").innerHTML=PRODUCTS.map(shopCard).join("");
const ky=KEY.map((k,i)=>`<div class="keyitem"><div class="bignum" aria-hidden="true">0${i+1}</div><img class="ill" src="assets/illustrations/${["discovery","secure","cloud","scale"][i]}.svg" alt="" width="200" height="200" loading="lazy"><h3>${k}</h3><p class="sub">${["We begin with the problem, the people using the solution and the outcome that matters.","Thoughtful access, reliable tooling and responsible data practices guide our delivery.","Solutions can be deployed to fit modern, connected ways of working.","Clear foundations make it easier to add features and serve more users over time."][i]}</p></div>`).join("");const kh=ky+ky;$("#ky").innerHTML=kh+kh.replace(/<div class="keyitem">/g,'<div class="keyitem" inert aria-hidden="true">');$("#ky").style.setProperty("--dur",KEY.length*14+"s");
{const ok=u=>/^https:\/\/[^\s"'<>]+$/.test(u||"");
const im=i=>chainImg("work-"+(i+1),null,WORK[i][0]);
$("#wk").innerHTML=WORK.map((w,i)=>`<div class="slide link" role="group" aria-roledescription="slide" aria-label="${i+1} of ${WORK.length}"><div class="ph"><a class="cover" href="#projects" data-gop="${i+1}" tabindex="-1" aria-hidden="true">${im(i)}</a></div><div class="cap"><span class="num">0${i+1}</span><h3>${w[0]}</h3><p>${w[1]}</p><a class="btn" href="#projects" data-gop="${i+1}" aria-label="View project: ${w[0]}">View project</a></div></div>`).join("");
$("#pj").innerHTML=WORK.map((w,i)=>{const L=ok(w[2]),img=im(i);return `<div class="card" id="proj-${i+1}"><div class="ph">${L?`<a class="cover" href="${w[2]}" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true">${img}</a>`:img}</div><h2>${w[0]}</h2><p>${w[1]}</p><div class="row">${L?`<a class="btn sm" href="${w[2]}" target="_blank" rel="noopener noreferrer" aria-label="View ${w[0]} live site (opens in a new tab)">View live site ↗</a>`:""}<a class="btn o sm" href="#contact">Start a similar project</a></div></div>`}).join("")}
const ICONS={website:['Website','<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'],linkedin:['LinkedIn','<path class="f" d="M4 9h4v11H4zM6 4a2 2 0 110 4 2 2 0 010-4zM10 9h4v1.5c.7-1 2-1.8 3.5-1.8 3 0 3.5 2 3.5 4.5V20h-4v-6c0-1.3-.3-2.2-1.6-2.2S14 12.7 14 14v6h-4z"/>'],x:['X','<path d="M4 4h4l12 16h-4zM20 4l-6.5 7M4 20l6.5-7"/>']};
const DEF={website:"#home",linkedin:"https://www.linkedin.com/",x:"https://x.com/"};
const okUrl=u=>/^https:\/\/[^\s"'<>]+$/.test(u);
$("#tm").innerHTML=TEAM.map(m=>`<div class="card"><div class="ph">${image(m.photo,m.name+", "+m.role.replace(/&amp;/g,"&"))}</div><h3>${m.name}</h3><div class="role">${m.role}</div><p>${m.bio}</p><div class="soc">${Object.entries(ICONS).map(([k,[l,s]])=>{const u=m.links[k],svg=`<svg viewBox="0 0 24 24" aria-hidden="true">${s.replace('class="f" ','')}</svg>`.replace('<svg viewBox','<svg'+(s.includes('class="f"')?' class="f"':'')+' viewBox');const w=okUrl(u)?u:DEF[k];return w[0]=="#"?`<a href="${w}" aria-label="${l}">${svg}</a>`:`<a href="${w}" target="_blank" rel="noopener noreferrer" aria-label="${m.name} on ${l}">${svg}</a>`}).join("")}</div></div>`).join("");
{const tile=x=>`<div class="partner${x.logo?"":" dummy"}">${x.logo?`<img loading="lazy" src="${x.logo}" alt="${x.name} logo">`:"<span>Your logo here</span>"}</div>`;
let half=[];while(half.length<8)half=half.concat(PARTNERS);const t=$("#pt");
t.innerHTML=half.map(tile).join("")+half.map(tile).join("").replace(/<img /g,'<img aria-hidden="true" ').replace(/alt="[^"]*"/g,'alt=""');
t.style.setProperty("--dur",half.length*4+"s")}
$("#cs").innerHTML=["General enquiry",...PRODUCTS.map(p=>p.n)].map(o=>`<option>${o}</option>`).join("");
$("#yr").textContent=new Date().getFullYear();
let cart={};try{const r=JSON.parse(localStorage.getItem("jq-cart")||"{}");for(const p of PRODUCTS){const q=r[p.id];if(Number.isInteger(q)&&q>0&&q<=99)cart[p.id]=q}}catch(e){}
const save=()=>{try{localStorage.setItem("jq-cart",JSON.stringify(cart))}catch(e){}};
function render(){let t=0,n=0;$("#ci").innerHTML=Object.entries(cart).map(([id,q])=>{const p=PRODUCTS.find(x=>x.id==id);if(!p)return"";t+=p.p*q;n+=q;return `<div class="item"><span>${p.n}<br><small>${fmt(p.p)} × ${q}</small></span><span><button class="btn o sm" data-m="${id}" aria-label="Remove one">−</button> <button class="btn o sm" data-a="${id}" aria-label="Add one">+</button></span></div>`}).join("")||"<p class='sub'>Your cart is empty.</p>";$("#cc").textContent=n;$("#ct").textContent=fmt(t)}
let goPkg=null,goProj=null;
document.addEventListener("click",e=>{const g=e.target.closest("[data-go]");if(g)goPkg=g.dataset.go;const gp=e.target.closest("[data-gop]");if(gp)goProj=gp.dataset.gop;const a=e.target.closest("[data-a]"),m=e.target.closest("[data-m]");
if(a){cart[a.dataset.a]=Math.min(99,(cart[a.dataset.a]||0)+1);save();render();openCart()}
if(m){const k=m.dataset.m;if(--cart[k]<=0)delete cart[k];save();render()}});
$("#cb").onclick=openCart;$("#cx").onclick=closeCart;addEventListener("keydown",e=>{if(e.key=="Escape")closeCart()});
$("#co").onclick=()=>{const l=Object.entries(cart).map(([id,q])=>{const p=PRODUCTS.find(x=>x.id==id);return `${q} x ${p.n} (${fmt(p.p*q)})`}).join("\n");if(l)location.href=`mailto:${EMAIL}?subject=${encodeURIComponent("Order request")}&body=${encodeURIComponent(l+"\n\nName:\nPhone:")}`};
$("#cf").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);for(const k of["n","e","m"])f.set(k,String(f.get(k)).trim().slice(0,2000));location.href=`mailto:${EMAIL}?subject=${encodeURIComponent(f.get("s")+" - "+f.get("n"))}&body=${encodeURIComponent(f.get("m")+"\n\nFrom: "+f.get("e")+"\n[Agreed to the Privacy Policy on the website]")}`};
function route(){const h=(location.hash||"#home").slice(1),id=document.getElementById(h)?.classList.contains("v")?h:"home";document.querySelectorAll("section.v").forEach(s=>s.classList.toggle("on",s.id==id));document.querySelectorAll("nav a.l").forEach(a=>a.classList.toggle("on",a.getAttribute("href")=="#"+id));document.title=TITLES[id];closeCart();const t=(goPkg&&id=="shop"&&document.getElementById("pkg-"+goPkg))||(goProj&&id=="projects"&&document.getElementById("proj-"+goProj));goPkg=goProj=null;if(t){t.scrollIntoView({block:"center"});t.classList.add("flash");setTimeout(()=>t.classList.remove("flash"),2200)}else scrollTo(0,0)}

const TITLES={home:"Home | Jazque Technologies",projects:"Projects | Jazque Technologies",privacy:"Privacy Policy | Jazque Technologies",terms:"Terms & Conditions | Jazque Technologies",cookies:"Cookie Policy | Jazque Technologies",refunds:"Refund Policy | Jazque Technologies",shop:"Services & Packages | Jazque Technologies",contact:"Contact Us | Jazque Technologies"};
function openCart(){$("#drawer").classList.add("open");$("#cb").setAttribute("aria-expanded","true");$("#cx").focus()}
function closeCart(){const d=$("#drawer");if(!d.classList.contains("open"))return;d.classList.remove("open");$("#cb").setAttribute("aria-expanded","false")}
document.addEventListener("error",e=>{if(e.target.tagName=="IMG"&&e.target.closest(".ph")){const f=e.target.dataset.fb;const l=(e.target.dataset.fb||"").split(" ").filter(Boolean);if(l.length){e.target.dataset.fb=l.slice(1).join(" ");e.target.src=l[0]}else e.target.remove()}},true);
function carousel(box,tr,dots,n,paged){const rm=matchMedia("(prefers-reduced-motion:reduce)").matches;let idx=0,paused=false,per=1;
const gap=()=>parseFloat(getComputedStyle(tr).columnGap)||0,sw=()=>tr.children[0].offsetWidth+gap();
const layout=()=>{if(!tr.clientWidth)return;per=Math.max(1,Math.round((tr.clientWidth+gap())/sw()));const c=paged?Math.ceil(n/per):Math.max(1,n-per+1);if(dots.children.length!=c)dots.innerHTML=Array.from({length:c},(_,i)=>`<button aria-label="Go to ${paged?"page":"item"} ${i+1}" data-i="${i}"></button>`).join("")};
const mark=()=>{if(!tr.clientWidth)return;idx=Math.min(Math.round(tr.scrollLeft/sw()),Math.max(0,n-per));const d=paged?Math.round(idx/per):idx;[...dots.children].forEach((x,i)=>x.classList.toggle("on",i==d))};
const go=i=>{if(!tr.clientWidth)return;layout();const m=Math.max(0,n-per),cur=idx;idx=i>m?(cur>=m?0:m):i<0?(cur<=0?m:0):i;tr.scrollTo({left:idx*sw(),behavior:rm?"auto":"smooth"})};
const step=()=>paged?per:1;
tr.addEventListener("scroll",mark,{passive:true});new ResizeObserver(()=>{layout();mark()}).observe(tr);
box.querySelector(".prev").onclick=()=>go(idx-step());box.querySelector(".next").onclick=()=>go(idx+step());
dots.onclick=e=>{const b=e.target.closest("[data-i]");if(b)go(paged?+b.dataset.i*per:+b.dataset.i)};
["mouseenter","focusin"].forEach(t=>box.addEventListener(t,()=>paused=true));["mouseleave","focusout"].forEach(t=>box.addEventListener(t,()=>paused=false));
if(!rm)setInterval(()=>{if(!paused&&!document.hidden&&!document.body.classList.contains("paused")&&$("#home").classList.contains("on"))go(idx+step())},4000)}
carousel($("#hpc"),$("#hp"),$("#hpd"),PRODUCTS.length,true);
carousel($("#wkc"),$("#wk"),$("#wkd"),WORK.length);
addEventListener("hashchange",route);route();render();
document.querySelectorAll(".ph img").forEach(i=>{if(i.complete&&i.naturalWidth===0)i.dispatchEvent(new Event("error"))});
const B=typeof BUSINESS!=="undefined"?BUSINESS:{tradingName:"Jazque Technologies",email:"jazquetechnologies@gmail.com",phone:"+254 741 209 140"};
document.querySelectorAll(".biz").forEach(b=>{const r=[["Trading name",B.tradingName],["Registered business name",B.legalName],["Registration number",B.regNo],["Address",B.address],["ODPC registration number",B.odpcNo],["Email",B.email],["Phone",B.phone]].filter(x=>x[1]);b.innerHTML="<dl>"+r.map(x=>`<dt>${x[0]}</dt><dd>${x[1]}</dd>`).join("")+"</dl>"});
$("#pm").onclick=e=>{const on=document.body.classList.toggle("paused");e.currentTarget.setAttribute("aria-pressed",on);e.currentTarget.textContent=on?"Resume animations":"Pause animations"};
