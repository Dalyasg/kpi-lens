/* KPI Lens · Dalia Alotibi */
const $=id=>document.getElementById(id);let DATA=[];
function sample(){const courses=["Networking","Cybersecurity","Python","Power BI","AI Skills"],months=["2026-09","2026-10","2026-11","2026-12"];let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;const rows=[];
 for(let i=1;i<=60;i++){const c=courses[i%5],m=months[Math.floor(rnd()*4)],s=12,base=c==="Python"?.62:c==="AI Skills"?.93:.8;const a=Math.min(s,Math.round(s*(base+(rnd()-.5)*.35+months.indexOf(m)*.025)));
  rows.push({trainee:"T"+i,course:c,month:m,attended:a,sessions:s,completed:a/s>.7&&rnd()>.15?1:0,satisfaction:Math.min(5,Math.max(1,Math.round((2.2+a/s*2.6+(rnd()-.5))*10)/10))})}return rows;}
function parseCSV(txt){const L=txt.replace(/^﻿/,"").trim().split(/\r?\n/);const h=L[0].split(",").map(s=>s.trim().toLowerCase());
 return L.slice(1).map(l=>{const v=l.split(",");const o={};h.forEach((k,i)=>o[k]=isNaN(v[i])||v[i]===""?(v[i]||"").trim():+v[i]);return o});}
const pct=x=>Math.round(x*100);
function analyze(){const D=DATA;if(!D.length)return;const sum=(a,f)=>a.reduce((s,r)=>s+f(r),0);
 const att=sum(D,r=>r.attended)/sum(D,r=>r.sessions),comp=sum(D,r=>+r.completed)/D.length,sat=sum(D,r=>r.satisfaction)/D.length;
 $("k1").textContent=new Set(D.map(r=>r.trainee)).size;$("k2").textContent=pct(att)+"%";$("k3").textContent=pct(comp)+"%";$("k4").textContent=sat.toFixed(1);
 const by=(k)=>{const m={};D.forEach(r=>{(m[r[k]]=m[r[k]]||{a:0,s:0}).a+=r.attended;m[r[k]].s+=r.sessions});return Object.entries(m).map(([n,v])=>[n,v.a/v.s])};
 const C=by("course").sort((a,b)=>b[1]-a[1]),M=by("month").sort((a,b)=>a[0]<b[0]?-1:1);
 bars(C);donut(comp);line(M);
 const ins=[t("i1").replace("{c}",C[0][0]).replace("{v}",pct(C[0][1])),t("i2").replace("{c}",C.at(-1)[0]).replace("{v}",pct(C.at(-1)[1]))];
 if(M.length>1){const d=pct(M.at(-1)[1])-pct(M[0][1]);ins.push(t("i3").replace("{d}",t(d>=0?"up":"down")).replace("{v}",Math.abs(d)))}
 ins.push(t("i4").replace("{n}",D.filter(r=>r.attended/r.sessions<.6).length));
 const xs=D.map(r=>r.attended/r.sessions),ys=D.map(r=>r.satisfaction),mx=xs.reduce((a,b)=>a+b)/xs.length,my=ys.reduce((a,b)=>a+b)/ys.length;
 const r=xs.reduce((s,x,i)=>s+(x-mx)*(ys[i]-my),0)/Math.sqrt(xs.reduce((s,x)=>s+(x-mx)**2,0)*ys.reduce((s,y)=>s+(y-my)**2,0));
 ins.push(t("i5").replace("{s}",t(r>=0?"pos":"neg")).replace("{r}",r.toFixed(2)));
 $("ins").innerHTML=ins.map(s=>`<li>${s}</li>`).join("");}
function ctx(id){const c=$(id),dpr=devicePixelRatio||1,w=c.clientWidth,h=+c.getAttribute("height");c.width=w*dpr;c.height=h*dpr;c.style.height=h+"px";const x=c.getContext("2d");x.scale(dpr,dpr);x.font="12px 'IBM Plex Sans Arabic',sans-serif";return[x,w,h]}
function grad(x,h){const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,"#f3d0c1");g.addColorStop(1,"#c98a74");return g}
function bars(C){const[x,w,h]=ctx("bars");const pad=34,bw=(w-pad*2)/C.length;x.strokeStyle="rgba(243,208,193,.15)";
 [0,.25,.5,.75,1].forEach(v=>{const y=h-pad-(h-pad*2)*v;x.beginPath();x.moveTo(pad,y);x.lineTo(w-10,y);x.stroke();x.fillStyle="#c9b5d3";x.fillText(v*100+"%",2,y+4)});
 C.forEach(([n,v],i)=>{const bh=(h-pad*2)*v,X=pad+i*bw+bw*.18,W=bw*.64;x.fillStyle=grad(x,h);x.beginPath();x.roundRect(X,h-pad-bh,W,bh,6);x.fill();
  x.fillStyle="#f7ecf9";x.textAlign="center";x.fillText(pct(v)+"%",X+W/2,h-pad-bh-6);x.fillStyle="#c9b5d3";x.fillText(n,X+W/2,h-pad+16);x.textAlign="start"});}
function donut(p){const[x,w,h]=ctx("donut");const cx=w/2,cy=h/2,R=Math.min(w,h)/2-16;x.lineWidth=22;x.lineCap="round";
 x.strokeStyle="rgba(255,255,255,.08)";x.beginPath();x.arc(cx,cy,R,0,7);x.stroke();
 x.strokeStyle=grad(x,h);x.beginPath();x.arc(cx,cy,R,-Math.PI/2,-Math.PI/2+p*2*Math.PI);x.stroke();
 x.fillStyle="#f7ecf9";x.textAlign="center";x.font="700 30px 'IBM Plex Sans Arabic'";x.fillText(pct(p)+"%",cx,cy+6);x.font="12px 'IBM Plex Sans Arabic'";x.fillStyle="#c9b5d3";x.fillText(t("done"),cx,cy+26);}
function line(M){const[x,w,h]=ctx("line");const pad=30,lo=Math.min(...M.map(m=>m[1]))-.05,hi=Math.max(...M.map(m=>m[1]))+.05;
 const P=M.map(([n,v],i)=>[pad+i*(w-pad*2)/Math.max(1,M.length-1),h-pad-(v-lo)/(hi-lo)*(h-pad*2)]);
 const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,"rgba(243,208,193,.35)");g.addColorStop(1,"rgba(243,208,193,0)");
 x.fillStyle=g;x.beginPath();x.moveTo(P[0][0],h-pad);P.forEach(p=>x.lineTo(...p));x.lineTo(P.at(-1)[0],h-pad);x.fill();
 x.strokeStyle="#f3d0c1";x.lineWidth=2.5;x.beginPath();P.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.stroke();
 P.forEach((p,i)=>{x.fillStyle="#f3d0c1";x.beginPath();x.arc(...p,4,0,7);x.fill();x.fillStyle="#c9b5d3";x.textAlign="center";x.fillText(M[i][0],p[0],h-8);x.fillStyle="#f7ecf9";x.fillText(pct(M[i][1])+"%",p[0],p[1]-10)});}
const drop=$("drop");drop.onclick=()=>$("file").click();
drop.ondragover=e=>{e.preventDefault();drop.classList.add("hov")};drop.ondragleave=()=>drop.classList.remove("hov");
const load=f=>f&&f.text().then(s=>{DATA=parseCSV(s);analyze()});
drop.ondrop=e=>{e.preventDefault();drop.classList.remove("hov");load(e.dataTransfer.files[0])};$("file").onchange=e=>load(e.target.files[0]);
addEventListener("resize",()=>analyze());function onLang(){analyze()}
DATA=sample();document.fonts?document.fonts.ready.then(analyze):analyze();

applyLang();
