/* features/acqua.js — Scheda "Acqua" per ogni coltura e bilancio dell'acqua (aree, bidoni, tetto).
   Solo dati con fonte (js/data/acqua.js); litri/m² solo come riferimento prudente dichiarato, mai come consumo misurato. */
const acqGrp=n=>{const q=REQ[n];return q&&q.ac?ACN[q.ac]:"non verificato"};
const acqLine=n=>{const q=REQ[n],a=ACQ[n];if(!q||(!q.ac&&!a))return"";const g=q.ac?ACQG[q.ac]:"";return`<p class="rql"><b>Scheda acqua</b> · ${E(acqGrp(n))}${a&&a.n?" — "+E(a.n):""}</p>${a&&a.s?`<p class="rqs">Fonti acqua: ${E(a.s)}</p>`:""}`};
const acqCrops=()=>it.filter(o=>o.t==="crop"&&(typeof season==="undefined"||season==="all"||seasonOf(o)===season));
const acqRain=m2=>`Ogni mm di pioggia che cade sull’area porta ${nf(m2,1)} L (1 mm su 1 m² = 1 L): in settimane piovose il bisogno scende di conseguenza.`;
function acquaBox(o){const m2=ar(o.p),keys=acqKeys(o),c=acqCalc(keys,m2),gs=[...new Set(c.use.map(n=>REQ[n]&&REQ[n].ac).filter(Boolean))];
const per=keys.map(n=>{const a=ACQ[n];return`<li><b>${E(n)}</b> · ${E(acqGrp(n))}${a&&a.n?` — ${E(a.n)}`:REQ[n]&&REQ[n].ac&&!a?" — nessun dato specifico di specie: vale il gruppo.":""}${a&&a.s?`<em> Fonti: ${E(a.s)}</em>`:""}</li>`}).join("");
let res="";
if(c.k==="none")res=`<p class="mut">Aggiungi le piante dell’area (scheda Piante) per vedere il fabbisogno d’acqua.</p>`;
else if(c.k==="out")res=`<p class="mut">Fuori dal calcolo dei litri.</p>`;
else if(c.k==="dorm")res=`<p><b>Nessuna irrigazione estiva</b> (dormiente da inizio maggio). Da autunno si irriga solo se la pioggia manca.</p><p class="mut">${acqRain(m2)}</p>`;
else if(c.k==="reg")res=`<p>Area <b>${nf(m2,1)} m²</b> · senza pioggia fino a <b>${nf(c.reg,0)} L/settimana</b> (riferimento prudente ${nf(ACQ_REF,1)} L/m² a settimana: non è un consumo misurato).</p><p class="mut">${acqRain(m2)}${keys.length>1?" Con più specie nell’area il calcolo usa la più esigente.":""}</p>`;
else if(c.k==="low")res=`<p>A regime (piante radicate): <b>0 L</b> aggiuntivi secondo le fonti${c.miss.length?`, ma per ${E(c.miss.join(", "))} manca una fonte specifica`:""}. Primo anno, fino all’attecchimento: fino a <b>${nf(c.y1,0)} L/settimana</b> senza pioggia (area ${nf(m2,1)} m² × ${nf(ACQ_REF,1)} L/m²: limite prudente, non misurato).</p><p class="mut">${acqRain(m2)}</p>`;
else res=`<p class="mut">Requisiti d’acqua non verificati per queste piante: nessun calcolo.</p>`;
return`<div class="sitebox wbox"><h4>Acqua</h4>${keys.length?`<ul class="wl">${per}</ul>`:""}${res}${gs.length?`<details><summary>Note sul gruppo</summary>${gs.map(g=>`<p class="rqs">${E(ACN[g])}: ${E(ACQG[g])}</p>`).join("")}</details>`:""}</div>`}
function acqTot(){const L=acqCrops();let reg=0,y1=0,m2=0,none=0,dorm=0,out=0,nd=0;L.forEach(o=>{const a=ar(o.p),c=acqCalc(acqKeys(o),a);m2+=a;reg+=c.reg;y1+=c.y1;if(c.k==="none")none+=a;else if(c.k==="dorm")dorm+=a;else if(c.k==="out")out+=a;else if(c.k==="nd")nd+=a});return{n:L.length,m2,reg,y1,none,dorm,out,nd}}
function acqRes(){const t=acqTot(),w=(cfg.x&&cfg.x.wa)||{},b=parseFloat(w.b),r=parseFloat(w.t),P=[];
if(!t.n)return`<p class="mut">Nessuna area con colture da calcolare.</p>`;
P.push(`<p>Aree considerate: <b>${t.n}</b> · ${nf(t.m2,1)} m²${t.none?` · senza piante indicate ${nf(t.none,1)} m²`:""}${t.dorm?` · zafferano (dormiente in estate) ${nf(t.dorm,1)} m²`:""}${t.out?` · fuori calcolo ${nf(t.out,1)} m²`:""}${t.nd?` · requisiti non verificati ${nf(t.nd,1)} m²`:""}.</p>`);
P.push(`<p>Senza pioggia: <b>${nf(t.reg,0)} L/settimana</b> a regime (piante radicate) · <b>${nf(t.y1,0)} L/settimana</b> il primo anno, con tutto trattato come acqua regolare. Sono limiti prudenti basati su ${nf(ACQ_REF,1)} L/m² a settimana, non consumi misurati.</p>`);
if(b>0){const f=(x)=>x>0?nf(b/x,1)+" settimane":"nessun consumo";P.push(`<p>I tuoi <b>${nf(b,0)} L</b> di bidoni coprono: a regime ${f(t.reg)} · primo anno ${f(t.y1)} (solo settimane senza pioggia, senza ricarica).</p>`)}
if(r>0)P.push(`<p>Il tetto da <b>${nf(r,1)} m²</b> rimette fino a <b>${nf(r,1)} L</b> per ogni mm di pioggia (massimo teorico: le perdite di tetto, filtro e troppo pieno non sono contate).</p>`);
return P.join("")}
function acqBil(){const w=(cfg.x&&cfg.x.wa)||{};return`<h4>Bilancio acqua</h4><p class="mut">Calcolato dalle aree disegnate e dalla scheda acqua di ogni coltura. Inserisci i tuoi dati: niente è presunto.</p><div class="g2"><label class="f">Litri nei bidoni / cisterne<input type="text" inputmode="decimal" id="wa-b" value="${E(w.b||"")}" placeholder="es. 1300"></label><label class="f">Tetto di raccolta (m²)<input type="text" inputmode="decimal" id="wa-t" value="${E(w.t||"")}" placeholder="es. 10"></label></div><div id="wa-r">${acqRes()}</div>`}
document.addEventListener("input",e=>{const i=e.target;if(!i||(i.id!=="wa-b"&&i.id!=="wa-t"))return;cfg.x=cfg.x||{};cfg.x.wa=cfg.x.wa||{};const v=String(i.value).replace(",",".").trim();if(v===""||isNaN(parseFloat(v)))delete cfg.x.wa[i.id==="wa-b"?"b":"t"];else cfg.x.wa[i.id==="wa-b"?"b":"t"]=v;cfgSave();const r=$("wa-r");if(r)r.innerHTML=acqRes()});
