const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(require('./openall.js'));const R=[];const chk=(n,c,i)=>R.push((c?'PASS ':'FAIL ')+n+(c?'':'  -> '+JSON.stringify(i)));const ev=(f,a)=>p.evaluate(f,a);
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(600);
const mk=(id,sp,side,k)=>ev(([id,sp,side,k])=>{const c=cen(P["1241"].p);it.push({t:"crop",id,k:k||"Fiori",l:id,p:[[c[0],c[1]],[c[0]+side,c[1]],[c[0]+side,c[1]+side],[c[0],c[1]+side]],v:"1241",y:String(YEAR()),pl:sp.map((n,i)=>({id:"p"+i,k:k||"Fiori",n,q:5,r:[]})),tr:[],ck:[]});save();return ar(it[it.length-1].p)},[id,sp,side,k]);
await ev(()=>{it=it.filter(x=>x.t!=="crop");save()});
const aZ=await mk('cZ',['Zafferano'],4),aB=await mk('cB',['Basilico'],3),aL=await mk('cL',['Lavanda'],3),aF=await mk('cF',['Funghi su tronchi'],2),aN=await mk('cN',[],2);
const box=async id=>{await ev(id=>{sel=it.findIndex(x=>x.id===id);full=true;ptab="tech";panel()},id);await p.waitForTimeout(200);return await ev(()=>{const e=document.querySelector('.wbox');return e?e.textContent:''})};
const tZ=await box('cZ');chk('zafferano: nessuna irrigazione estiva',/Nessuna irrigazione estiva/.test(tZ)&&/dormiente da inizio maggio/.test(tZ),tZ.slice(0,300));
const tB=await box('cB');const lb=Math.round(aB*25.4);chk('basilico: litri = m² × 25,4',new RegExp('fino a\\s*'+lb+'\\s*L/settimana').test(tB.replace(/\./g,'')),[aB,lb,tB.slice(0,300)]);
const tL=await box('cL');chk('lavanda: 0 L a regime e primo anno',/A regime[^.]*0 L/.test(tL)&&/Primo anno/.test(tL),tL.slice(0,400));
const tF=await box('cF');chk('funghi: fuori dal calcolo',/Fuori dal calcolo/.test(tF),tF.slice(0,200));
const tN=await box('cN');chk('area senza piante: invito ad aggiungerle',/Aggiungi le piante/.test(tN),tN.slice(0,200));
chk('fonti presenti (zafferano)',/Fonti:/.test(tZ),0);
// elenco di tutte le colture
await ev(()=>{sel=it.findIndex(x=>x.id==="cB");full=true;ptab="tech";panel()});await p.waitForTimeout(150);
const all=await ev(()=>{const e=document.querySelector('.rqa');return e?e.textContent:''});chk('scheda acqua nell’elenco di tutte le colture',(all.match(/Scheda acqua/g)||[]).length>=30,(all.match(/Scheda acqua/g)||[]).length);
// bilancio
const bil=await ev(()=>{const pn=$("p-aree");if(pn)pn.hidden=false;mapList();return!!$("wa-b")});chk('bilancio presente',bil,0);
await p.fill('#wa-b','1300');await p.fill('#wa-t','10');await p.waitForTimeout(200);
const r=await ev(()=>({txt:$("wa-r").textContent,wa:cfg.x.wa,reg:acqTot().reg,y1:acqTot().y1}));
chk('valori salvati',r.wa&&r.wa.b==='1300'&&r.wa.t==='10',r);
const expReg=aB*25.4;chk('totale a regime = solo basilico',Math.abs(r.reg-expReg)<0.01,[r.reg,expReg]);
chk('primo anno = basilico + lavanda (zafferano e funghi esclusi)',Math.abs(r.y1-(aB+aL)*25.4)<0.01,[r.y1,(aB+aL)*25.4]);
const wk=(1300/r.reg).toLocaleString('it-IT',{minimumFractionDigits:1,maximumFractionDigits:1});chk('settimane coperte dai bidoni',r.txt.includes(wk+' settimane'),[wk,r.txt]);
chk('tetto: litri per mm',/rimette fino a\s*10[^.]*per ogni mm/.test(r.txt.replace(/\s+/g,' ')),r.txt);
await p.fill('#wa-b','');await p.waitForTimeout(150);chk('svuotando i litri la riga scompare',!(await ev(()=>$("wa-r").textContent)).includes('coprono'),0);
console.log(R.join('\n'));console.log('errs',JSON.stringify(errs));await b.close()})();
