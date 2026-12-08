/* features/promemoria.js — Promemoria stagionali nella scheda Oggi: finestre di semina, trapianto e raccolta
   delle specie che coltivi (stesso calendario della scheda Stagione) e date di semina/raccolto delle colture.
   Avviso quando la finestra sta per aprirsi o chiudersi. Impostazioni in cfg.x: rmd (giorni di anticipo), rm (promemoria chiusi). */
const RMD=()=>Math.max(1,Math.min(120,+((cfg.x&&cfg.x.rmd)||30)));
const dDiff=(a,b)=>Math.round((new Date(a+"T00:00:00Z")-new Date(b+"T00:00:00Z"))/864e5);
const lastDay=(y,m)=>y+"-"+String(m).padStart(2,"0")+"-"+String(new Date(Date.UTC(y,m,0)).getUTCDate()).padStart(2,"0");
function seasonRem(){const td=today(),Y=+td.slice(0,4),adv=RMD(),mine=myNames(),done=(cfg.x&&cfg.x.rm)||{},out=[];
const names=[...new Set([...Object.keys(SP),"Peperoncini"])].filter(n=>mine.has(n));
names.forEach(n=>{const s=schedOf(n);["sv","tr","sd","ra"].forEach(f=>{const r=s[f];if(!r)return;
for(let yy=Y-1;yy<=Y+1;yy++){const a=r[0],b=r[1],st=yy+"-"+String(a).padStart(2,"0")+"-01",en=lastDay(b>=a?yy:yy+1,b);if(en<td)continue;
const key=n+"|"+f+"|"+yy;if(done[key])break;const open=st<=td,dS=dDiff(st,td),dE=dDiff(en,td);
if(open)out.push({n,f,st,en,open:1,left:dE,key,u:dE<=14});else if(dS<=adv)out.push({n,f,st,en,open:0,inD:dS,key,u:dS<=7});break}})});
const V=(typeof evts==="function"?evts():[]).filter(x=>(x.t==="Semina"||x.t==="Raccolto")&&x.d>=td&&x.d<=addD(td,adv)).map(x=>({n:x.s,f:x.t==="Semina"?"csd":"cra",st:x.d,en:x.e||x.d,open:0,inD:dDiff(x.d,td),key:"",u:dDiff(x.d,td)<=7,o:x.o}));
return out.concat(V).sort((a,b)=>(b.u-a.u)||((a.open?0:a.inD)-(b.open?0:b.inD)))}
const RMT={sv:"Semina in vivaio",tr:"Trapianto",sd:"Semina diretta",ra:"Raccolta",csd:"Semina programmata",cra:"Raccolto programmato"};
function promBlk(){const L=seasonRem(),adv=RMD(),u=L.filter(x=>x.u).length;
const row=x=>{const when=x.open?`in corso fino al ${fd(x.en)} (ancora ${x.left} g)`:x.inD===0?"inizia oggi":`inizia tra ${x.inD} g (${fd(x.st)})`;
return`<div class="ev2 rmr${x.u?" late":""}"><span ${x.o?`data-c="${it.indexOf(x.o)}" style="cursor:pointer"`:""}><b>${RMT[x.f]}</b> · ${E(x.n)}<br><small>${when}</small></span>${x.key?`<button class="lnk" data-rmdone="${E(x.key)}" title="Non mostrare più per quest’anno">Fatto</button>`:""}</div>`};
return`<h4>Promemoria stagionali${u?` <span class="rmb">${u} urgent${u>1?"i":"e"}</span>`:""}</h4>`+(L.length?L.map(row).join(""):`<p class="mut">Nessuna finestra di semina, trapianto o raccolto si apre nei prossimi ${adv} giorni per le specie che coltivi.</p>`)+`<label class="rmd">Avvisami con <input type="number" min="1" max="120" data-rmd value="${adv}" inputmode="numeric"> giorni di anticipo</label>`}
document.addEventListener("click",e=>{const b=e.target.closest("[data-rmdone]");if(!b)return;cfg.x=cfg.x||{};cfg.x.rm=cfg.x.rm||{};cfg.x.rm[b.dataset.rmdone]=1;cfgSave();oggi()});
document.addEventListener("change",e=>{const i=e.target.closest("[data-rmd]");if(!i)return;cfg.x=cfg.x||{};cfg.x.rmd=Math.max(1,Math.min(120,+i.value||30));cfgSave();oggi()});
