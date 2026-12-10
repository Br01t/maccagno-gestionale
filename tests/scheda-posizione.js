const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(require('./openall.js'));const R=[];const chk=(n,c,i)=>R.push((c?'PASS ':'FAIL ')+n+(c?'':'  -> '+JSON.stringify(i)));const ev=(f,a)=>p.evaluate(f,a);
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(600);
const t=await ev(()=>({lav:posCard("Lavanda").replace(/<[^>]+>/g,' '),men:posCard("Menta").replace(/<[^>]+>/g,' '),ign:posCard("Pianta inventata"),
 chk:reqCheck("Lavanda",{sun:"",sdr:"",sac:"",ph:null,sl:"f",as:""}),chk2:reqCheck("Lavanda",{sun:"",sdr:"",sac:"",ph:null,sl:"p",as:""})}));
chk('lavanda: luce, terreno, pendenza e fonti',/pieno sole/.test(t.lav)&&/molto drenante/.test(t.lav)&&/Pendenza/.test(t.lav)&&/Versante sud/.test(t.lav)&&/Fonti/.test(t.lav),t.lav.slice(0,500));
chk('lavanda: distanze dalla scheda specie',/Impianto|Trapianto|Distanze/.test(t.lav),t.lav);
chk('menta: avviso vicini',/Vicini da evitare/.test(t.men),t.men.slice(0,300));
chk('pianta sconosciuta: nessuna scheda inventata',t.ign==="",t.ign);
chk('lavanda in fondo valle: con attenzione',t.chk.r==="warn"&&t.chk.w.some(x=>/fondo/.test(x)),t.chk);
chk('lavanda su terreno piano: nessun avviso di pendenza',t.chk2.w.length===0,t.chk2);
// area con sito e picker
await ev(()=>{it=it.filter(x=>x.t!=="crop");const c=cen(P["1241"].p);it.push({t:"crop",id:"cP",k:"Fiori",l:"cP",p:[[c[0],c[1]],[c[0]+3,c[1]],[c[0]+3,c[1]+3],[c[0],c[1]+3]],v:"1241",y:String(YEAR()),pl:[],sun:"o",ssl:"f"});save();sel=it.findIndex(x=>x.id==="cP");full=true;ptab="pl";panel()});
await p.waitForTimeout(200);
await p.fill('#pl-n','Lavanda');await p.waitForTimeout(200);
const sp=await ev(()=>$("pl-sp").textContent);
chk('picker: scheda posizionamento al volo',/Dove metterla/.test(sp)&&/In quest’area/.test(sp),sp.slice(0,300));
chk('picker: confronto con ombra e fondo',/non adatta/.test(sp)||/luce/.test(sp),sp.slice(0,400));
await ev(()=>{ptab="tech";panel()});await p.waitForTimeout(150);
const sb=await ev(()=>!!$("sb-sl")&&!!$("sb-as"));chk('Sito: campi pendenza e versante',sb,0);
await p.selectOption('#sb-sl','r');await p.selectOption('#sb-as','n');await p.waitForTimeout(150);
const sv=await ev(()=>{const o=it.find(x=>x.id==="cP");return[o.ssl,o.sas]});chk('pendenza e versante salvati',sv[0]==='r'&&sv[1]==='n',sv);
chk('nessun errore di pagina',errs.length===0,errs);
console.log(R.join('\n'));await b.close();process.exit(R.some(x=>x.startsWith('FAIL'))?1:0)})();
