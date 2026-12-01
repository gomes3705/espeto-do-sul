/* tela de boas-vindas: carrega, mostra o botão "Clique para entrar"; uma vez por sessão */
(()=>{const el=document.getElementById("intro");if(!el)return;
 let visto=false;try{visto=sessionStorage.getItem("intro")==="1"}catch(e){}
 if(visto||matchMedia("(prefers-reduced-motion: reduce)").matches){el.remove();return}
 document.body.classList.add("intro-on");
 const br=el.querySelector(".intro-brasas");
 for(let i=0;i<22;i++){const s=document.createElement("i");s.style.cssText=`--x:${Math.random()*100}%;--s:${2+Math.random()*4}px;--d:${4+Math.random()*5}s;--a:${-Math.random()*8}s;--dx:${(Math.random()-.5)*120}px`;br.appendChild(s)}
 const barra=document.getElementById("barra-i"),txt=document.getElementById("carrega-t"),car=document.getElementById("carrega"),btn=document.getElementById("entrar"),v=document.getElementById("hv");
 let p=0,pronto=!v||v.readyState>=3;const t0=Date.now();
 if(v)v.addEventListener("canplay",()=>{pronto=true},{once:true});
 const msgs=["Acendendo a brasa…","Temperando a carne…","Quase pronto…"];
 const tick=setInterval(()=>{
  const dec=Date.now()-t0,alvo=(pronto||dec>5000)?100:Math.min(90,dec/40);
  p+=(alvo-p)*.08+(alvo>=100?.9:.05);if(p>=99.5)p=100;
  barra.style.width=p+"%";txt.textContent=msgs[p<35?0:p<75?1:2]+" "+Math.round(p)+"%";
  if(p>=100&&dec>2300){clearInterval(tick);car.hidden=true;btn.hidden=false;btn.focus({preventScroll:true})}
 },60);
 let feito=false;
 const entrar=()=>{if(feito)return;feito=true;clearInterval(tick);try{sessionStorage.setItem("intro","1")}catch(e){}
  el.classList.add("sai");document.body.classList.remove("intro-on");setTimeout(()=>el.remove(),900);
  if(v&&v.play)v.play().catch(()=>{})};
 btn.addEventListener("click",entrar);
 addEventListener("keydown",e=>{if(e.key==="Escape")entrar()})})();
/* ===== helpers ===== */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const telHref=t=>"tel:+55"+t.replace(/\D/g,"");
const mapa=u=>"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(u.endereco);

document.getElementById("cards").innerHTML=UNIDADES.map(u=>{
 const wa=u.whatsapp.confirmado
  ?`<a class="btn wa sm" href="https://wa.me/${u.whatsapp.numero}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>WhatsApp</a>`:"";
 const sec=u.telSecundario?`<br>Fixo: <a href="${telHref(u.telSecundario)}">${esc(u.telSecundario)}</a>`:"";
 return `<article class="card" id="un-${u.id}">
  ${u.foto?`<div class="img tem"><img src="${esc(u.foto)}" alt="Unidade ${esc(u.nome)}" width="800" height="400" loading="lazy"></div>`:`<div class="img">Foto da unidade (a enviar)</div>`}
  <div class="corpo">
   <h3>${esc(u.nome)}</h3>
   <address>${esc(u.endereco)}<br><a href="${telHref(u.tel)}">${esc(u.tel)}</a>${sec}</address>
   <ul class="tags">${u.servicos.map(s=>`<li>${esc(s)}</li>`).join("")}${(u.rodizio||[]).map(r=>`<li class="rod">Rodízio · ${esc(r)}</li>`).join("")}</ul>
   <ul class="hor">${u.horarios.map(h=>`<li><strong>${esc(h.rotulo)}:</strong> ${esc(h.valor)}</li>`).join("")}
   ${u.horariosConfirmados?"":'<li class="prov">Horário provisório, em confirmação.</li>'}</ul>
   <div class="cta"><a class="btn sm" href="${telHref(u.tel)}">Ligar</a>${wa}<a class="btn ghost sm" href="${mapa(u)}" target="_blank" rel="noopener">Como chegar</a></div>
  </div></article>`}).join("");

document.getElementById("lista-mapa").innerHTML=UNIDADES.map(u=>
 `<li><span><strong>${esc(u.nome)}</strong><br><span class="lead">${esc(u.endereco)}</span></span><a class="btn ghost sm" href="${mapa(u)}" target="_blank" rel="noopener">Abrir no Google Maps</a></li>`).join("");

const abas=document.getElementById("abas");
abas.innerHTML=CARDAPIO.map((a,i)=>`<button role="tab" data-i="${i}">${esc(a.aba)}</button>`).join("");
function pintaMenu(i,k=0,rolar=false){
 abas.querySelectorAll("button").forEach((b,j)=>b.setAttribute("aria-selected",j===i));
 const a=CARDAPIO[i],c=document.getElementById("menu-corpo");
 if(!a.grupos.length){c.innerHTML=`<p class="lead" style="margin-top:2rem">${esc(a.aviso)}</p>`;return}
 const g=a.grupos[k];
 c.innerHTML=`<div class="chips sub" role="tablist" aria-label="Categorias do cardápio">${a.grupos.map((x,n)=>`<button class="cat" role="tab" aria-selected="${n===k}" data-i="${i}" data-k="${n}">${esc(x[0])}</button>`).join("")}</div>
 <section class="mgrp unico" role="tabpanel"><h3>${esc(g[0])}</h3>${g[1]?`<p class="nota">${esc(g[1])}</p>`:""}<ul>${g[2].map(r=>{const[n,d,pr]=r.split("|");return `<li><div><strong>${esc(n)}</strong>${d?`<span>${esc(d)}</span>`:""}</div>${pr?`<b>R$ ${esc(pr)}</b>`:""}</li>`}).join("")}</ul></section>`;
 if(rolar){const t=c.querySelector('.cat[aria-selected="true"]');t.focus({preventScroll:true});t.scrollIntoView({inline:"center",block:"nearest"})}
}
abas.addEventListener("click",e=>{const b=e.target.closest("button");if(b)pintaMenu(+b.dataset.i)});
document.getElementById("menu-corpo").addEventListener("click",e=>{const b=e.target.closest(".cat");if(b)pintaMenu(+b.dataset.i,+b.dataset.k,true)});
pintaMenu(0);

document.getElementById("rodape-un").innerHTML=UNIDADES.map(u=>
 `<li>${esc(u.nome)}: ${esc(u.endereco)} · <a href="${telHref(u.tel)}">${esc(u.tel)}</a></li>`).join("");

document.getElementById("galeria").innerHTML=GALERIA.length?GALERIA.slice(0,8).map(g=>`<div><img src="${esc(g.src)}" alt="${esc(g.alt||"Publicação da Espeto do Sul")}" loading="lazy"></div>`).join(""):Array.from({length:8},()=>"<div>Foto em breve</div>").join("");
if(GALERIA.length)document.getElementById("galeria").classList.add("real");
if(SITE.fotoSobre){const f=document.getElementById("foto-sobre");f.className="foto tem";f.removeAttribute("role");f.innerHTML=`<img src="${esc(SITE.fotoSobre)}" alt="Espeto do Sul" loading="lazy">`}
/* dados estruturados (SEO) gerados a partir de UNIDADES */
(()=>{const t=document.createElement("script");t.type="application/ld+json";t.textContent=JSON.stringify({"@context":"https://schema.org","@graph":UNIDADES.map(u=>({"@type":"Restaurant",name:"Espeto do Sul – "+u.nome,servesCuisine:"Churrasco brasileiro",telephone:"+55"+u.tel.replace(/\D/g,""),address:{"@type":"PostalAddress",streetAddress:u.endereco.split(", Aracaju")[0],addressLocality:"Aracaju",addressRegion:"SE",addressCountry:"BR"}}))});document.head.appendChild(t)})();
document.getElementById("ano").textContent=new Date().getFullYear();


document.getElementById("trilho").innerHTML=Array(8).fill("").map(()=>["Quentinha","Marmita","Comida por quilo","Buffet","Rodízio"].map(t=>`<span>${t}</span>`).join("")).join("");
(()=>{const c=document.getElementById("brasas"),x=c.getContext("2d");if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;let w,h,p=[],vis=true;const z=()=>{w=c.width=c.offsetWidth;h=c.height=c.offsetHeight};z();addEventListener("resize",z);new IntersectionObserver(a=>vis=a[0].isIntersecting).observe(c);const N=innerWidth<700?30:70;
const n=()=>({x:Math.random()*w,y:h+10,r:Math.random()*2.2+.6,vy:Math.random()*1.2+.4,dx:Math.random()*.6-.3,a:Math.random()*.7+.3,t:Math.random()*6});
for(let i=0;i<N;i++){const e=n();e.y=Math.random()*h;p.push(e)}
(function f(){if(!vis)return void setTimeout(f,300);x.clearRect(0,0,w,h);for(const e of p){e.y-=e.vy;e.t+=.03;e.x+=e.dx+Math.sin(e.t)*.4;if(e.y<-10)Object.assign(e,n());x.beginPath();x.fillStyle=`rgba(255,${120+e.r*30|0},30,${e.a*Math.max(0,e.y/h)})`;x.shadowColor="#ff7a1a";x.shadowBlur=8;x.arc(e.x,e.y,e.r,0,7);x.fill()}requestAnimationFrame(f)})()})();
document.getElementById("chips").innerHTML=UNIDADES.map(u=>`<a href="#un-${u.id}">${esc(u.nome)}</a>`).join("");
const dock=document.getElementById("dock");
addEventListener("scroll",()=>dock.classList.toggle("on",scrollY>innerHeight*.7),{passive:true});
/* header */
const h=document.getElementById("topo"),nav=document.getElementById("menu"),b=document.querySelector(".burger");
const onScroll=()=>h.classList.toggle("solid",scrollY>40||nav.classList.contains("open"));
addEventListener("scroll",onScroll,{passive:true});onScroll();
const fecha=()=>{nav.classList.remove("open");b.setAttribute("aria-expanded","false");document.body.style.overflow="";onScroll()};
b.addEventListener("click",()=>{const o=nav.classList.toggle("open");b.setAttribute("aria-expanded",o);document.body.style.overflow=o?"hidden":"";onScroll()});
addEventListener("keydown",e=>{if(e.key==="Escape")fecha()});
nav.addEventListener("click",e=>{if(e.target.closest("a"))fecha()});

/* vídeo: movimento reduzido e falha de carregamento caem no fundo estático */
const v=document.getElementById("hv");
if(matchMedia("(prefers-reduced-motion: reduce)").matches){v.removeAttribute("autoplay");v.pause()}
v.addEventListener("error",()=>v.remove(),true);
v.querySelectorAll("source").forEach(s=>s.addEventListener("error",()=>{if(!v.querySelector("source:not([data-erro])"))v.remove();s.dataset.erro=1}));

/* navegação: logo volta ao início; menu lateral/rodapé marcam a seção atual */
document.querySelector("header .logo").addEventListener("click",e=>{e.preventDefault();scrollTo({top:0,behavior:"smooth"});history.replaceState(null,"",location.pathname+location.search)});
(()=>{const mapa={inicio:"inicio",sobre:"inicio",gastronomia:"inicio",rodizio:"rodizio",unidades:"unidades",mapa:"unidades",cardapio:"cardapio",instagram:"cardapio",contato:"contato"};
 const rail=[...document.querySelectorAll("#rail a")],dock=[...document.querySelectorAll("#dock a")];
 const marca=id=>{rail.forEach(a=>a.setAttribute("aria-current",a.dataset.sec===id));dock.forEach(a=>a.setAttribute("aria-current",a.dataset.sec===mapa[id]))};
 if(!("IntersectionObserver" in window))return;
 const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)marca(e.target.id)}),{rootMargin:"-45% 0px -50% 0px"});
 Object.keys(mapa).map(id=>document.getElementById(id)).filter(Boolean).forEach(s=>obs.observe(s));marca("inicio")})();
