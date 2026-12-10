/* features/pioggia.js — Punti di raccolta dell'acqua piovana (bidoni, cisterne, tetti, teli, pluviometro).
   Capacità (L) e superficie di raccolta (m²) sono quelle che inserisci tu; il bilancio acqua le somma.
   Il pluviometro registra i millimetri realmente caduti a Maccagno: sono i soli dati di pioggia "tuoi". */
const RPK={Bidone:"cap","Cisterna pioggia":"cap","Tetto di raccolta":"sup","Telo di raccolta":"sup",Pluviometro:"pm"};
const isRain=o=>o&&o.t==="pt"&&Object.prototype.hasOwnProperty.call(RPK,o.k);
const rnum=v=>{const x=parseFloat(String(v==null?"":v).replace(",","."));return isNaN(x)?null:x};
function rainPts(){const P2=it.filter(isRain);let l=0,m=0,nc=0,ns=0,miss=0;P2.forEach(o=>{if(RPK[o.k]==="cap"){const c=rnum(o.cap);if(c>0){l+=c;nc++}else miss++}else if(RPK[o.k]==="sup"){const s=rnum(o.sup);if(s>0){m+=s;ns++}else miss++}});return{l,m,nc,ns,miss,n:P2.length}}
function pmTot(o){const R=(o.pm||[]).filter(x=>x&&rnum(x.mm)>=0);return{n:R.length,mm:R.reduce((s,x)=>s+rnum(x.mm),0)}}
function rainBox(o){const k=RPK[o.k],t=pmTot(o);
let h=`<div class="sitebox qbox"><h4>${E(o.k)}</h4>`;
if(k==="cap")h+=`<label class="f">Capacità (litri)<input type="text" inputmode="decimal" id="rn-c" value="${E(o.cap||"")}" placeholder="es. 200"></label><p class="mut">Se non la inserisci, questo punto non entra nel bilancio.</p>`;
else if(k==="sup")h+=`<label class="f">Superficie di raccolta (m² in pianta)<input type="text" inputmode="decimal" id="rn-s" value="${E(o.sup||"")}" placeholder="es. 10"></label><p class="mut">Misura l’area vista dall’alto, non lungo la falda. 1 mm di pioggia su 1 m² dà al massimo 1 L (le perdite non sono contate).</p>`;
else h+=`<p class="mut">Registra i millimetri letti: sono i dati di pioggia reali del tuo terreno.</p><div class="row"><input type="date" id="rn-d" value="${today()}" style="width:128px"><input type="text" inputmode="decimal" id="rn-m" placeholder="mm" style="width:70px"><button id="rn-a">Registra</button></div><div id="rn-l">${rnList(o)}</div><p id="rn-t" class="mut">${t.n?`${t.n} letture · ${nf(t.mm,1)} mm in totale`:"Nessuna lettura."}</p>`;
return h+`</div>`}
const rnList=o=>(o.pm||[]).map((x,i)=>[x,i]).sort((a,b)=>a[0].d<b[0].d?1:-1).map(([x,i])=>`<div class="ev2"><span>${fd(x.d)} · ${E(String(x.mm))} mm</span><button data-rx="${i}" title="Elimina lettura" aria-label="Elimina lettura">×</button></div>`).join("");
function rainBind(o,T){const c=$("rn-c"),s=$("rn-s");const f=(e,key)=>{if(!e)return;e.oninput=()=>{const v=e.value.trim();if(v==="")delete o[key];else o[key]=v;T();sf(()=>{const b=$("wa-r");if(b)b.innerHTML=acqRes()})}};f(c,"cap");f(s,"sup");
const a=$("rn-a");if(a){const upd=()=>{$("rn-l").innerHTML=rnList(o);const t=pmTot(o);$("rn-t").textContent=t.n?`${t.n} letture · ${nf(t.mm,1)} mm in totale`:"Nessuna lettura."};a.onclick=()=>{const mm=rnum($("rn-m").value);if(mm==null||mm<0){$("rn-m").focus();return}(o.pm=o.pm||[]).push({d:$("rn-d").value||today(),mm:String($("rn-m").value).trim()});$("rn-m").value="";T();upd()};
$("rn-l").onclick=e=>{const b=e.target.closest("[data-rx]");if(!b)return;o.pm.splice(+b.dataset.rx,1);T();upd()}}}
