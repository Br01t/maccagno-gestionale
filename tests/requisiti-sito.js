const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(require('./openall.js'));const R=[];const chk=(n,c,i)=>R.push((c?'PASS ':'FAIL ')+n+(c?'':'  -> '+JSON.stringify(i)));const ev=(f,a)=>p.evaluate(f,a);
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(600);
const r=await ev(()=>{const m=n=>{const q=REQ[n];return !!q};return{n:Object.keys(REQ).length,
nvOk:reqCheck("Erba cipollina",{sun:"p"}).r==="?",
ombra:["Timo","Lavanda","Wasabi","Funghi su tronchi"].map(n=>reqCheck(n,{sun:"o"}).r),
ristagno:reqCheck("Timo",{sdr:"r"}).r+reqCheck("Menta",{sdr:"r"}).r,
ph:[reqCheck("Mirtillo",{ph:5}).r,reqCheck("Mirtillo",{ph:7}).r,reqCheck("Lavanda",{ph:7}).r,reqCheck("Sambuco",{ph:7}).r,reqCheck("Sambuco",{ph:9}).r],
acq:reqCheck("Levistico",{sac:"n"}).r+reqCheck("Lavanda",{sac:"n"}).r+reqCheck("Basilico",{sac:"n"}).r,
key:[reqKey("Peperoncini"),reqKey("Funghi"),reqKey("Stella alpina"),reqKey("Zzz")]}});
chk('catalogo requisiti',r.n>=45&&r.nvOk,r);
chk('ombra: solo wasabi e funghi',r.ombra.join()==="no,no,ok,ok",r);
chk('ristagno: timo no, menta ok',r.ristagno==="nook",r);
chk('pH: mirtillo 5 ok/7 no; lavanda senza numeri; sambuco 7 tollerato, 9 no',r.ph.join()==="ok,no,?,warn,no",r);
chk('acqua assente: levistico no, lavanda ok, basilico attenzione',r.acq==="nookwarn",r);
chk('alias nomi',r.key.join()==="Habanero,Funghi su tronchi,Stella alpina,",r);
await ev(()=>{const c=cen(P["1241"].p);it=it.filter(x=>x.t!=="crop");it.push({t:"crop",id:"cF",k:"Fiori",l:"Fiori",p:[[c[0],c[1]],[c[0]+5,c[1]],[c[0]+5,c[1]+5],[c[0],c[1]+5]],v:"1241",y:String(YEAR()),pl:[{id:"p1",k:"Fiori",n:"Stella alpina",q:10,r:[]}],tr:[],ck:[]});save();sel=it.findIndex(x=>x.id==="cF");full=true;ptab="tech";panel()});await p.waitForTimeout(250);
chk('riquadro Sito presente',await p.locator('#sb-sun').count()===1,0);
await p.selectOption('#sb-sun','m');await p.selectOption('#sb-dr','u');await p.waitForTimeout(200);
const s=await ev(()=>({sun:it.find(x=>x.id==="cF").sun,sdr:it.find(x=>x.id==="cF").sdr,txt:document.getElementById('sb-l').innerText}));
chk('valori salvati sull’area',s.sun==="m"&&s.sdr==="u",s);
chk('stella alpina non adatta a mezz’ombra',/Stella alpina[\s\S]{0,40}non adatta/.test(s.txt),s.txt.slice(0,300));
chk('prezzemolo adatto a mezz’ombra',/Prezzemolo\s*adatta/.test(s.txt),0);
await p.fill('#sb-ph','5,0');await p.waitForTimeout(200);
const q=await ev(()=>({sph:it.find(x=>x.id==="cF").sph,mi:(document.getElementById('sb-l').textContent.match(/Mirtillo[^\n]*\n?[^\n]*/)||[''])[0]}));chk('pH con virgola letto',q.sph==='5,0'&&/Mirtillo/.test(q.mi),q);
await ev(()=>{save()});
console.log(R.join('\n'));console.log('errs',JSON.stringify(errs));await b.close()})();
