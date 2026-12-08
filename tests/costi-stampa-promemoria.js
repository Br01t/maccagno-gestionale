const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(require('./openall.js'));const R=[];const chk=(n,c,i)=>R.push((c?'PASS ':'FAIL ')+n+(c?'':'  -> '+JSON.stringify(i)));const ev=(f,a)=>p.evaluate(f,a);
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(600);
// 1) costo globale
const c=await ev(()=>{const c0=cen(P["1241"].p);it=it.filter(x=>x.t!=="line");it.push({t:"line",id:"l1",k:"Tubo acqua",l:"",p:[[c0[0],c0[1]],[c0[0]+20,c0[1]]],v:"1241"});save();
setMode("gest","sp");spesa();const t=it.find(x=>x.id==="s27-si-tubi");const a=[t.q,slEst(t)];t.up=2;const b1=slEst(t);t.tot=85;const c1=slEst(t);t.tot="";t.up="";return{a,b1,c1,q:t.q,cat:slCost(Object.assign({},t,{tot:85,ck:true,ac:""}))}});
chk('tubi: metri dalla mappa (20), prezzo al metro 2 € = 40 €',c.q===20&&c.b1===40,c);
chk('tubi: costo totale 85 € vale al posto di quantità × prezzo',c.c1===85&&c.cat===85,c);
await ev(()=>{const t=it.find(x=>x.id==="s27-si-tubi");spEd=t.id;spForce=true;spesa()});await p.waitForTimeout(150);
await p.fill('[data-form="s27-si-tubi"] [data-f="tot"]','120');await p.click('[data-svi="s27-si-tubi"]');await p.waitForTimeout(200);
chk('costo totale inserito dal modulo e salvato',await ev(()=>{const t=it.find(x=>x.id==="s27-si-tubi");return +t.tot===120&&slEst(t)===120}),0);
// 2) stampa con legenda
const pr=await ev(()=>{let n=0,txt="",pg=0;window.print=()=>{n++;txt+=document.getElementById("pl").innerHTML+"|";pg+=document.querySelectorAll("#pa .pg").length;if(document.querySelectorAll("#pa .plg").length)txt+=[...document.querySelectorAll("#pa .plg")].map(e=>e.innerHTML).join("|")};setMode("map","draw");draw();document.getElementById("pr").click();return new Promise(r=>setTimeout(()=>{const a=n,t=txt;document.getElementById("pa2").click();setTimeout(()=>r({a,vista:t.includes("Legenda")&&t.includes("Tubo acqua"),all:n,pg,tutte:txt.includes("Legenda")}),300)},200))});
chk('stampa vista include la legenda con i tubi',pr.vista&&pr.a===1,pr);
chk('stampa di tutte le mappe: 4 pagine con legenda',pr.pg===4&&pr.tutte,pr);
// 3) promemoria
const rm=await ev(()=>{const c0=cen(P["1241"].p),Y=today().slice(0,4),m=+today().slice(5,7);it=it.filter(x=>x.t!=="crop");
it.push({t:"crop",id:"cE",k:"Erbe aromatiche",l:"Erbe",p:[[c0[0],c0[1]],[c0[0]+5,c0[1]],[c0[0]+5,c0[1]+5],[c0[0],c0[1]+5]],v:"1241",y:Y,pl:[{id:"p1",k:"Erbe aromatiche",n:"Timo",q:5,r:[]}],tr:[],ck:[]});
cfg.x.rm={};cfg.x.sp=cfg.x.sp||{};cfg.x.sp["Timo"]={ws:"",wt:""};
const L=seasonRem();
// finestra in corso: forzo l'orario di semina in vivaio al mese corrente
cfg.x.sp["Timo"]={ws:MN[m-1],wt:""};const L2=seasonRem();
return{n:L.length,cur:L2.filter(x=>x.n==="Timo"&&x.f==="sv").map(x=>[x.open,x.left,x.u])}});
chk('promemoria: finestra di semina in corso per Timo con giorni residui',rm.cur.length===1&&rm.cur[0][0]===1&&rm.cur[0][1]>=0,rm);
await ev(()=>{setMode("gest","oggi");oggi()});await p.waitForTimeout(200);
chk('scheda Oggi mostra Promemoria stagionali',await ev(()=>document.getElementById("og").textContent.includes("Promemoria stagionali")),0);
const done=await ev(()=>{const m=+today().slice(5,7);cfg.x.sp["Timo"]={ws:MN[m-1],wt:""};const L=seasonRem(),f=L.find(x=>x.key);if(!f)return{err:1,names:[...myNames()],L:L.length,crops:crops().length,sch:schedOf("Timo")};const k=f.key;cfg.x.rm[k]=1;return seasonRem().every(x=>x.key!==k)});
chk('«Fatto» nasconde il promemoria',done===true,done);
console.log(R.join('\n'));console.log('errs',JSON.stringify(errs));await b.close()})();
