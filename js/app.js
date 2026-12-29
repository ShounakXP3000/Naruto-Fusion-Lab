"use strict";
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
/* ---------- eyes ---------- */
function tomoe(c,r,s){c.save();c.beginPath();c.arc(0,-r,s,0,7);c.fill();c.beginPath();c.moveTo(s*.95,-r);c.quadraticCurveTo(s*1.1,-r-s*1.7,-s*1.3,-r-s*1.75);c.quadraticCurveTo(s*.1,-r-s*1.2,-s*.6,-r-s*.6);c.fill();c.restore()}
function spin(c,n,f){for(let i=0;i<n;i++){c.save();c.rotate(i*2*Math.PI/n);f();c.restore()}}
function eye(c,id,x,y,r,rot=0){
 c.save();c.translate(x,y);c.beginPath();c.arc(0,0,r,0,7);c.clip();
 const G=(a,b,d)=>{const g=c.createRadialGradient(0,0,r*.1,0,0,r);g.addColorStop(0,a);g.addColorStop(.65,b);g.addColorStop(1,d);c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r)},dot=(q,f)=>{c.fillStyle=f;c.beginPath();c.arc(0,0,r*q,0,7);c.fill()},ring=(q,w,s)=>{c.strokeStyle=s;c.lineWidth=r*w;c.beginPath();c.arc(0,0,r*q,0,7);c.stroke()};
 const K="#170609",ms=()=>G("#F0323C","#D3202A","#8C0F1B");
 c.rotate(rot);
 switch(id){
 case"sharingan":ms();ring(.56,.025,"rgba(23,6,9,.6)");dot(.17,K);c.fillStyle=K;spin(c,3,()=>tomoe(c,r*.56,r*.125));break;
 case"tsukuyomi":ms();c.fillStyle=K;spin(c,3,()=>{c.beginPath();c.moveTo(-r*.2,-r*.12);c.quadraticCurveTo(-r*.3,-r*.62,r*.34,-r*.86);c.quadraticCurveTo(r*.12,-r*.5,r*.26,-r*.05);c.fill()});dot(.27,K);dot(.13,"#D3202A");break;
 case"kamui":ms();c.fillStyle=K;spin(c,3,()=>{c.beginPath();c.moveTo(-r*.12,-r*.2);c.bezierCurveTo(-r*.5,-r*.5,-r*.35,-r*.92,r*.12,-r*.92);c.bezierCurveTo(r*.62,-r*.86,r*.72,-r*.5,r*.8,-r*.28);c.bezierCurveTo(r*.5,-r*.62,r*.16,-r*.62,r*.2,-r*.1);c.fill()});dot(.3,K);dot(.16,"#D3202A");break;
 case"koto":ms();c.fillStyle=K;spin(c,4,()=>{c.beginPath();c.moveTo(-r*.24,-r*.1);c.quadraticCurveTo(-r*.12,-r*.5,r*.16,-r*.88);c.quadraticCurveTo(r*.14,-r*.45,r*.24,-r*.1);c.fill()});dot(.26,K);dot(.11,"#D3202A");break;
 case"eternal":dot(1,K);c.fillStyle="#D3202A";spin(c,3,()=>{c.beginPath();c.ellipse(0,0,r*.3,r*.9,0,0,7);c.fill()});c.strokeStyle=K;c.lineWidth=r*.045;spin(c,3,()=>{c.beginPath();c.ellipse(0,0,r*.3,r*.9,0,0,7);c.stroke()});dot(.25,K);c.fillStyle="#D3202A";spin(c,3,()=>{c.beginPath();c.arc(0,-r*.13,r*.055,0,7);c.fill()});break;
 case"rinnegan":G("#CFC4EC","#A797D3","#6F5FA3");[.3,.5,.7,.88].forEach(q=>ring(q,.035,"#33285A"));dot(.12,"#1D1638");break;
 case"rinnesharingan":G("#FF4A3F","#E0292F","#8E0F1C");[.32,.56,.8].forEach(q=>ring(q,.03,K));dot(.14,K);c.fillStyle=K;[.32,.56,.8].forEach((q,i)=>{c.save();c.rotate(i*.7);spin(c,3,()=>tomoe(c,r*q,r*.075));c.restore()});break;
 case"byakugan":G("#F6F4FF","#E0DCF4","#AAA4CF");ring(.36,.03,"#C2BCE0");dot(.3,"#EDEAFB");for(let i=0;i<40;i++){c.rotate(Math.PI/20);c.strokeStyle="rgba(140,132,185,.35)";c.lineWidth=r*.012;c.beginPath();c.moveTo(0,-r*.45);c.lineTo(0,-r*.92);c.stroke()}break;
 case"tenseigan":G("#9BE8FF","#2FA9E0","#0F5C9C");c.fillStyle="rgba(235,252,255,.92)";spin(c,8,()=>{c.beginPath();c.moveTo(0,-r*.22);c.quadraticCurveTo(r*.2,-r*.52,0,-r*.88);c.quadraticCurveTo(-r*.2,-r*.52,0,-r*.22);c.fill()});dot(.24,"#0A2C50");dot(.1,"#9BE8FF");break;
 case"jougan":G("#D8F3FF","#5FB4E2","#1C5E92");ring(.42,.03,"#D8F3FF");dot(.3,"#BFE9FF");dot(.12,"#F4FCFF");break;
 case"ketsuryugan":G("#D22A3E","#8F1024","#3E0610");ring(.5,.02,"rgba(255,140,140,.5)");dot(.2,"#2A0308");break;
 default:G("#8A6242","#5C3D28","#2E1D13");dot(.4,"#160D08");}
 c.rotate(-rot);ring(.98,.06,"rgba(10,6,20,.8)");
 c.fillStyle="rgba(255,255,255,.75)";c.beginPath();c.ellipse(-r*.38,-r*.42,r*.15,r*.09,-.7,0,7);c.fill();c.restore()}

/* hero */
{const cv=$("#heroEye canvas"),c=cv.getContext("2d"),ids=["sharingan","tsukuyomi","kamui","koto","eternal","rinnegan","rinnesharingan","byakugan","tenseigan","jougan","ketsuryugan"];let i=0,mx=0,my=0,t0=0;
const draw=rot=>{c.clearRect(0,0,1000,1000);c.fillStyle="#16204A";c.beginPath();c.arc(500,500,498,0,7);c.fill();eye(c,ids[i],500+mx,500+my,445,rot)};
const name=()=>$("#eyeName").textContent=EYE[ids[i]][0];
draw(0);name();
addEventListener("pointermove",e=>{if(calm||scrollY>innerHeight)return;const b=cv.getBoundingClientRect();const dx=e.clientX-b.x-b.width/2,dy=e.clientY-b.y-b.height/2,d=Math.hypot(dx,dy)||1,m=Math.min(38,d/12);mx=dx/d*m;my=dy/d*m;if(!t0)draw(0)});
$("#heroEye").onclick=()=>{i=(i+1)%ids.length;name();if(calm)return draw(0);const s=t0=performance.now();(function f(n){if(t0!==s)return;const p=Math.min(1,Math.max(0,(n-s)/700));draw((1-p)**3*-4);if(p<1)requestAnimationFrame(f);else t0=0})(s)}}

/* ---------- state ---------- */
let S={name:"",q:[0,0,0],eyes:["none","none"],kg:[],clan:[],shin:[],beast:[]},side=2,photo=null,pos=[[245,270],[475,270]],esize=34;
const MSF=["tsukuyomi","kamui","koto","eternal"],SH=["sharingan",...MSF];
function items(s){const o=[],[l,r]=s.eyes;if(l===r){if(l!=="none")o.push(["eye",l,1])}else{if(l!=="none")o.push(["eye",l,.75]);if(r!=="none")o.push(["eye",r,.75])}
 for(const k of["kg","clan","shin","beast"])s[k].forEach(i=>o.push([k,i,1]));return o}
function judge(s){const it=items(s),ids=it.map(i=>i[1]),h=i=>ids.includes(i);h.any=a=>a.some(h);
 const why=[],st=[0,1,2,3,4].map(k=>{let v=1;it.map(([t,i,m])=>ALL[t][i][3][k]*m).sort((a,b)=>b-a).forEach((x,n)=>v+=x*[.9,.35,.2,.12][Math.min(n,3)]);return v});
 s.q.forEach((a,i)=>QS[i][2][a].forEach((x,k)=>st[k]+=x*.5));
 const raw=st.reduce((a,b)=>a+b)/5;let sc=100*(1-Math.exp(-((raw/9.8)**2)));why.push(["Your powers and temperament",Math.round(sc)]);
 let cost=0,cap=8;it.forEach(([t,i,m])=>{cost+=ALL[t][i][4]*(m<1?.6:1)});cost=Math.round(cost);
 if(h("uzumaki"))cap+=3;if(h("senju"))cap+=2;const b=BE.findIndex(b=>b[0]===s.beast[0])+1;if(b)cap+=Math.round(2+b*.5)+(b>9?1:0);
 sc=Math.round(sc);SYN.forEach(([f,v,t])=>{if(f(h)){sc+=v;why.push([t,v])}});
 if(cost>cap){const p=-2*(cost-cap);sc+=p;why.push(["Chakra overload",p])}
 if(sc>99){why.push(["Nobody reaches 100",99-sc]);sc=99}sc=Math.max(5,sc);
 return{it,st:st.map(v=>Math.min(1,v/14)),sc,why,cost,cap}}
const TIER=[[97,"神","Ōtsutsuki class"],[92,"SS","Six Paths class"],[84,"S","Living legend"],[74,"A","Kage level"],[62,"B","Jōnin"],[48,"C","Chūnin"],[30,"D","Genin"],[0,"E","Academy student"]],tier=s=>TIER.find(t=>s>=t[0]);
function jutsu(it){if(!it.length)return"No jutsu yet";const o=it.map(([t,i])=>ALL[t][i]);if(o.length===1)return o[0][5]+" "+o[0][6];const a=o[o.length-1],b=o[0];return a[5]+" "+b[6]}
function twin(s){const ids=items(s).map(i=>i[1]);if(!ids.length)return null;const sc=judge(s).sc;let best=null,bv=0;[...LEG,...OT].forEach(p=>{const q=[...new Set([...(p.eyes||[]).filter(e=>e!=="none"),...p.p])];const n=q.filter(x=>ids.includes(x)).length;if(!n)return;const v=n/new Set([...q,...ids]).size-Math.abs(p.s-sc)/400;if(v>bv||!best){bv=v;best=p}});return best}

/* ---------- card ---------- */
const cv=$("#card"),X=cv.getContext("2d");
function fit(c,t,x,y,w,size,face){do{c.font=size+"px "+face;size-=2}while(c.measureText(t).width>w&&size>14);c.fillText(t,x,y)}
function drawCard(){const j=judge(S),c=X,W=720,o=j.it.map(([t,i])=>ALL[t][i]),col=o.length?o[0][2]:"#5C6EA8",col2=o.length>1?o[o.length-1][2]:col,D='"Dela Gothic One","Arial Black",sans-serif',B='"Zen Kaku Gothic New","Trebuchet MS",sans-serif';
 c.fillStyle="#0F1738";c.fillRect(0,0,W,1000);
 c.save();c.beginPath();c.rect(0,0,W,560);c.clip();
 if(photo){const k=Math.max(W/photo.width,560/photo.height),w=photo.width*k,h=photo.height*k;c.drawImage(photo,(W-w)/2,(560-h)/2,w,h);
  c.globalCompositeOperation="soft-light";const g=c.createLinearGradient(0,0,W,560);g.addColorStop(0,col);g.addColorStop(1,col2);c.fillStyle=g;c.fillRect(0,0,W,560);c.globalCompositeOperation="source-over";
  S.eyes.forEach((e,i)=>{if(e==="none")return;const[x,y]=pos[i];c.save();c.globalCompositeOperation="screen";const q=c.createRadialGradient(x,y,esize*.6,x,y,esize*2.6);q.addColorStop(0,EYE[e][2]);q.addColorStop(1,"rgba(0,0,0,0)");c.fillStyle=q;c.fillRect(x-esize*3,y-esize*3,esize*6,esize*6);c.restore();eye(c,e,x,y,esize)})
 }else{const g=c.createLinearGradient(0,0,W,560);g.addColorStop(0,col);g.addColorStop(1,col2);c.fillStyle=g;c.fillRect(0,0,W,560);c.fillStyle="rgba(15,23,56,.72)";c.fillRect(0,0,W,560);
  S.eyes.forEach((e,i)=>{const x=i?530:190,m=i?1:-1,y=290;c.save();c.translate(x,y);c.scale(m,1);
   const lid=()=>{c.beginPath();c.moveTo(-150,38);c.quadraticCurveTo(-60,-92,150,-52);c.quadraticCurveTo(90,72,-150,38)};
   lid();c.fillStyle="#F3F1F6";c.fill();c.save();lid();c.clip();c.scale(m,1);eye(c,e,0,-8,72);c.restore();
   lid();c.strokeStyle="#080C20";c.lineWidth=9;c.lineJoin="round";c.stroke();
   c.fillStyle="#080C20";c.beginPath();c.moveTo(-150,-62);c.quadraticCurveTo(-20,-150,165,-138);c.quadraticCurveTo(0,-118,-140,-32);c.fill();c.restore()})}
 const f=c.createLinearGradient(0,400,0,560);f.addColorStop(0,"rgba(15,23,56,0)");f.addColorStop(1,"#0F1738");c.fillStyle=f;c.fillRect(0,400,W,160);c.restore();
 c.textAlign="center";c.fillStyle="#fff";c.font="44px "+D;let ky=70;const ks=o.map(q=>q[1]).join("");for(const ch of [...ks].slice(0,8)){c.lineWidth=8;c.strokeStyle="rgba(15,23,56,.75)";c.strokeText(ch,662,ky);c.fillText(ch,662,ky);ky+=54}
 c.textAlign="left";c.fillStyle="#fff";fit(c,S.name||"Unnamed ninja",40,618,455,58,D);
 c.font="700 26px "+B;c.fillStyle="#B7C3DD";c.fillText(EPI[S.q[0]][S.q[1]],40,662);
 const t=tier(j.sc);c.textAlign="right";c.fillStyle="#F7941D";c.font="112px "+D;c.fillText(t[1],684,650);
 c.fillStyle="#fff";c.font="700 26px "+B;c.fillText(j.sc+" / 100",684,696);
 c.textAlign="left";c.fillStyle="#fff";fit(c,jutsu(j.it),40,738,640,36,D);
 j.st.forEach((v,i)=>{const y=784+i*32;c.fillStyle="#B7C3DD";c.font="700 22px "+B;c.fillText(STAT[i],40,y);c.fillStyle="#29356A";c.fillRect(180,y-15,500,14);c.fillStyle="#fff";c.fillRect(180,y-15,500*v,14)});
 const tw=twin(S);c.fillStyle="#fff";c.font="700 24px "+B;c.fillText(t[2]+(tw?". Closest legend: "+tw.n:""),40,962);
 cv.setAttribute("aria-label",`Ninja card for ${S.name||"unnamed ninja"}: ${j.sc} out of 100, ${t[2]}, ${jutsu(j.it)}${tw?", closest legend "+tw.n:""}`);
 $("#peekt").textContent=`${t[1]} rank, ${j.sc} / 100`;
 $("#loadt").textContent=`Chakra load ${j.cost} of ${j.cap}`;$("#meter").classList.toggle("over",j.cost>j.cap);$("#meter i").style.width=Math.min(100,j.cost/j.cap*100)+"%";
 $("#why").innerHTML=j.why.map(([a,b],i)=>`<li><span>${a}</span><b>${i&&b>0?"+":""}${b}</b></li>`).join("");
 [0,1].forEach(i=>{const h=$("#h"+i);h.hidden=!photo;h.style.left=pos[i][0]/7.2+"%";h.style.top=pos[i][1]/10+"%"});
 $("#photoTools").hidden=!photo;$("#nophoto").hidden=!photo;$("#phl").textContent=photo?"Change photo":"Add my photo";return j}

/* ---------- controls ---------- */
const say=t=>$("#msg").textContent=t;
$("#qs").innerHTML=QS.map((q,i)=>`<div class="q" role="group" aria-label="${q[0]}"><span>${q[0]}</span><div class="chips">${q[1].map((a,k)=>`<button type="button" class="chip" data-q="${i}" data-a="${k}">${a}</button>`).join("")}</div></div>`).join("");
$("#side").innerHTML=["Left eye","Right eye","Both eyes"].map((t,i)=>`<button type="button" data-side="${i}">${t}</button>`).join("");
for(const t in ALL)$("#c-"+t).innerHTML=Object.entries(ALL[t]).map(([i,v])=>`<button type="button" class="chip" data-t="${t}" data-i="${i}">${t==="eye"?'<canvas width="60" height="60"></canvas>':`<b lang="ja" aria-hidden="true">${v[1]}</b>`}${v[0]}</button>`).join("");
document.querySelectorAll("#c-eye .chip").forEach(b=>eye(b.firstChild.getContext("2d"),b.dataset.i,30,30,29));
function sync(){document.querySelectorAll("[data-q]").forEach(b=>b.setAttribute("aria-pressed",S.q[b.dataset.q]==b.dataset.a));
 document.querySelectorAll("[data-side]").forEach(b=>b.setAttribute("aria-pressed",side==b.dataset.side));
 document.querySelectorAll(".chip[data-t]").forEach(b=>{const{t,i}=b.dataset;b.setAttribute("aria-pressed",t==="eye"?(side==2?S.eyes.includes(i):S.eyes[side]===i):S[t].includes(i))});return drawCard()}
$("#lab").addEventListener("click",e=>{const b=e.target.closest("button");if(!b||spinning)return;const d=b.dataset;
 if(d.q){S.q[d.q]=+d.a;sync()}else if(d.side){side=+d.side;sync()}
 else if(d.t){const{t,i}=d;if(t==="eye"){const w=side==2?[0,1]:[side],on=w.every(k=>S.eyes[k]===i);w.forEach(k=>S.eyes[k]=on?"none":i)}
  else{const a=S[t],k=a.indexOf(i);if(k>=0)a.splice(k,1);else{if(a.length>=LIM[t])a.shift();a.push(i)}}
  $("#a-"+t).textContent=ALL[t][i][7];sync()}});
$("#nm").oninput=e=>{S.name=e.target.value.trim();drawCard()};
$("#clear").onclick=()=>{S.eyes=["none","none"];for(const k in LIM)S[k]=[];document.querySelectorAll("[id^=a-]").forEach(p=>p.textContent="");sync();say("Powers cleared.")};
let spinning=false;const pick=o=>{const k=Object.keys(o);return k[Math.random()*k.length|0]};
function roll(){const e=pick(EYE);S.eyes=Math.random()<.3?[e,pick(EYE)]:[e,e];S.kg=[pick(KG)];S.clan=[pick(CLAN)];S.shin=Math.random()<.35?[pick(SHIN)]:[];S.beast=Math.random()<.35?[pick(BEAST)]:[]}
$("#fate").onclick=()=>{if(spinning)return;document.querySelectorAll("[id^=a-]").forEach(p=>p.textContent="");const end=()=>{spinning=false;roll();const j=sync();say(`Fate chose ${jutsu(j.it)}: ${j.sc} out of 100.`)};if(calm)return end();spinning=true;say("Fate is choosing…");let n=0;(function f(){if(++n>16)return end();roll();drawCard();setTimeout(f,40+n*n*.9)})()};
function borrow(p){if(spinning)return;S.eyes=p.eyes?(p.eyes.length>1?[...p.eyes]:[p.eyes[0],p.eyes[0]]):["none","none"];for(const k in LIM)S[k]=p.p.filter(i=>ALL[k][i]).slice(0,LIM[k]);sync();say(`Loaded ${p.n}'s powers. Now make them yours.`);$("#lab").scrollIntoView()}
/* photo */
$("#photo").onchange=e=>{const f=e.target.files[0];if(!f)return;const u=URL.createObjectURL(f),im=new Image;im.onload=()=>{const k=Math.min(1,1200/Math.max(im.width,im.height)),q=document.createElement("canvas");q.width=im.width*k;q.height=im.height*k;q.getContext("2d").drawImage(im,0,0,q.width,q.height);photo=q;pos=[[270,240],[450,240]];URL.revokeObjectURL(u);drawCard();say(S.eyes.every(x=>x==="none")?"Photo added. Pick a dōjutsu to see it on your eyes.":"Photo added. Drag the circles onto your eyes.")};im.onerror=()=>{URL.revokeObjectURL(u);say("That photo couldn't be opened. Try a JPG or PNG.")};im.src=u;e.target.value=""};
$("#nophoto").onclick=()=>{photo=null;drawCard();say("Photo removed.")};
$("#esize").oninput=e=>{esize=+e.target.value;drawCard()};
[0,1].forEach(i=>{const h=$("#h"+i),mv=(x,y)=>{pos[i]=[Math.max(20,Math.min(700,x)),Math.max(20,Math.min(540,y))];drawCard()};
 h.onpointerdown=e=>{e.preventDefault();h.focus();h.setPointerCapture(e.pointerId)};
 h.onpointermove=e=>{if(!h.hasPointerCapture(e.pointerId))return;const b=cv.getBoundingClientRect();mv((e.clientX-b.x)/b.width*720,(e.clientY-b.y)/b.height*1000)};
 h.onkeydown=e=>{const d={ArrowLeft:[-6,0],ArrowRight:[6,0],ArrowUp:[0,-6],ArrowDown:[0,6]}[e.key];if(d){e.preventDefault();mv(pos[i][0]+d[0],pos[i][1]+d[1])}}});
$("#dl").onclick=()=>cv.toBlob(b=>{const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=(S.name||"My ninja")+" ninja card.png";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);say("Card downloaded.")});

/* ---------- ranking ---------- */
let mine=[],view="near",last=null;try{mine=JSON.parse(localStorage.getItem("fusionlab")||"[]");if(!Array.isArray(mine))mine=[];last=mine.length?mine[mine.length-1].id:null}catch(e){mine=[]}
const store=()=>{try{localStorage.setItem("fusionlab",JSON.stringify(mine));return true}catch(e){return false}};
$("#save").onclick=()=>{if(spinning)return;if(!S.name){say("Give your ninja a name first.");$("#nm").focus();return}const j=judge(S);if(!j.it.length){say("Choose at least one power first.");return}
 const q=document.createElement("canvas");q.width=q.height=112;const c=q.getContext("2d");if(photo)c.drawImage(cv,80,0,560,560,0,0,112,112);else eye(c,S.eyes.find(e=>e!=="none")||"none",56,56,56);
 last=Date.now();mine.push({id:last,n:S.name,s:j.sc,e:jutsu(j.it),w:j.it.map(([t,i])=>ALL[t][i][0]).join(", "),pic:q.toDataURL("image/jpeg",.8)});const ok=store();view="near";board();
 say(ok?"Entered in the ranking.":"Entered, but this browser won't keep it after you close the page.");$("#ranking").scrollIntoView()};
function board(){const all=[...LEG,...OT.map(o=>({...o,n:o.n+" Ōtsutsuki"})),...mine].sort((a,b)=>b.s-a.s||(b.id?1:0)-(a.id?1:0));all.forEach((r,i)=>r.r=i+1);
 let list=all;const at=all.findIndex(r=>r.id&&r.id===last);if(view==="mine")list=all.filter(r=>r.id);else if(view==="near")list=at<0?all.slice(0,10):all.slice(Math.max(0,at-4),at+5);
 $("#btabs").innerHTML=[["near",at<0?"Top ten":"Around my ninja"],["all","Everyone"],["mine","Only mine"]].map(([k,t])=>`<button class="tab" data-v="${k}" aria-pressed="${view===k}">${t}</button>`).join("");
 $("#board").innerHTML=list.map(r=>`<li class="${r.id?"mine":""}"><span class="n">${r.r}</span>${r.id?`<img class="pic" alt="" src="${esc(r.pic)}">`:`<span class="pic" lang="ja" aria-hidden="true">${r.k}</span>`}<div class="who"><b>${esc(r.n)}</b><span>${r.id?esc(r.e)+": "+esc(r.w):r.e}</span></div><span class="sc">${+r.s}</span>${r.id?`<button class="del" data-del="${+r.id}" aria-label="Remove ${esc(r.n)}">Remove</button>`:""}</li>`).join("")||'<li class="none" style="display:block">No ninjas of yours yet. Build one in the fusion lab and enter it here.</li>'}
$("#ranking").addEventListener("click",e=>{const d=e.target.dataset;if(d.v){view=d.v;board()}if(d.del){mine=mine.filter(m=>m.id!=d.del);if(last==d.del)last=mine.length?mine[mine.length-1].id:null;store();board()}});

/* ---------- beasts ---------- */
let bi=8,bt=0;const fc=$("#fan"),F=fc.getContext("2d");
$("#dial").innerHTML=BE.map((b,i)=>`<button data-b="${i}"><b>${i+1}</b>${b[1]}</button>`).join("");
function fan(p){const n=bi+1,col=BE[bi][3];F.clearRect(0,0,1000,800);for(let i=0;i<n;i++){const u=n===1?.25:(i/(n-1)-.5)*2,a=u*1.25,g=Math.max(0,Math.min(1,p*1.7-Math.abs(u)*.7));if(g<=0)continue;const len=(500-Math.abs(u)*40)*g,s=u<0?-1:1,L=[],R=[];
 for(let k=0;k<=40;k++){const t=k/40,b=a+s*Math.sin(t*3.6)*.32*t,x=500+Math.sin(b)*len*t,y=740-Math.cos(b)*len*t*(1-.1*Math.abs(u)),w=(n>6?30:44)*Math.pow(Math.sin(Math.PI*Math.min(1,.12+t*.88)),.8)*(.55+t*.75);const nx=Math.cos(b+s*Math.cos(t*3.6)*.5*t),ny=Math.sin(b+s*Math.cos(t*3.6)*.5*t);L.push([x-nx*w,y-ny*w]);R.unshift([x+nx*w,y+ny*w])}
 F.beginPath();[...L,...R].forEach((q,k)=>k?F.lineTo(...q):F.moveTo(...q));F.closePath();F.fillStyle=col;F.fill();F.lineWidth=7;F.lineJoin="round";F.strokeStyle="#16204A";F.stroke()}
 F.fillStyle="#16204A";F.beginPath();F.arc(500,742,86,Math.PI,0);F.fill();F.fillStyle="#fff";F.font='54px "Dela Gothic One",sans-serif';F.textAlign="center";F.fillText(BE[bi][7],500,728)}
function beast(){const b=BE[bi];document.querySelectorAll("[data-b]").forEach(x=>x.setAttribute("aria-pressed",x.dataset.b==bi));fc.setAttribute("aria-label",`${bi+1} ${bi?"tails":"tail"} fanned out for ${b[1]}`);
 $("#binfo").innerHTML=`<h3>${b[1]}</h3><p class="intro" style="margin:.4rem 0 0;font-weight:700">${b[2]}</p><p style="margin-top:1rem">${b[6]}</p><dl><dt>Hosts</dt><dd>${b[4]}</dd><dt>Power</dt><dd>${b[5]}</dd></dl><button class="btn" id="bond">Bond with ${b[1]==="Ten-Tails"?"the Ten-Tails":b[1]}</button>`;
 $("#bond").onclick=()=>{if(spinning)return;S.beast=[b[0]];$("#a-beast").textContent=b[6];sync();say(`${b[1]} is now your partner.`);$("#lab").scrollIntoView()};
 if(calm)return fan(1);const s=bt=performance.now();(function f(n){if(bt!==s)return;const p=Math.min(1,Math.max(0,(n-s)/650));fan(1-(1-p)**3);if(p<1)requestAnimationFrame(f)})(s)}
$("#dial").onclick=e=>{const b=e.target.closest("button");if(b){bi=+b.dataset.b;beast()}};

/* ---------- people ---------- */
const P=(p,i,k,c="")=>`<article class="p ${c}"><span class="k" lang="ja" aria-hidden="true">${p.k}</span><div><h3>${p.n}</h3><div class="e">${p.e}</div><p>${p.a}</p>${p.eyes||p.p.length?`<button class="use" data-${k}="${i}" aria-label="Use ${p.n}'s powers">Use these powers</button>`:""}</div></article>`;
let grp="All";const names=p=>[...(p.eyes||[]).filter(e=>e!=="none").map(e=>EYE[e][0]),...p.p.map(i=>(KG[i]||CLAN[i]||SHIN[i]||BEAST[i])[0])].join(" "),flat=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
function roster(){const q=flat($("#find").value.trim());$("#ltabs").innerHTML=["All",...new Set(LEG.map(l=>l.g))].map(g=>`<button class="tab" data-g="${g}" aria-pressed="${g===grp}">${g}</button>`).join("");
 $("#roster").innerHTML=LEG.map((p,i)=>(grp==="All"||p.g===grp)&&flat(p.n+p.e+p.a+names(p)).includes(q)?P(p,i,"leg"):"").join("")||'<p class="none">No shinobi match. Try a shorter name or choose All.</p>'}
$("#find").oninput=roster;$("#ltabs").onclick=e=>{if(e.target.dataset.g){grp=e.target.dataset.g;roster()}};
$("#ot1").innerHTML=OT.map((p,i)=>p.g.startsWith("fam")?P(p,i,"ot",p.g==="fam1"?"d1":p.g==="fam2"?"d2":""):"").join("");$("#ot2").innerHTML=OT.map((p,i)=>p.g==="clan"?P(p,i,"ot"):"").join("");
document.addEventListener("click",e=>{const d=e.target.dataset||{};if(d.leg)borrow(LEG[d.leg]);if(d.ot)borrow(OT[d.ot])});
S.eyes=["sharingan","rinnegan"];S.clan=["nara"];
sync();board();beast();roster();
/* phone: keep the score in view while picking powers */
if("IntersectionObserver"in window){const seen={};const io=new IntersectionObserver(es=>{es.forEach(e=>seen[e.target.id]=e.isIntersecting);$("#peek").classList.toggle("on",!!seen.lab&&!seen.mycard)});io.observe($("#lab"));io.observe($("#mycard"))}
if(document.fonts)Promise.all([document.fonts.load('40px "Dela Gothic One"',"影A"),document.fonts.load('700 20px "Zen Kaku Gothic New"')]).then(()=>{drawCard();fan(1)}).catch(()=>{});
