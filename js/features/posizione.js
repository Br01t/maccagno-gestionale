/* features/posizione.js — "Dove metterla": scheda unica di posizionamento per ogni pianta.
   Riunisce solo dati già verificati (REQ, ACQ, SP, CONS) e poche regole di sito con fonte (RHS, UC ANR, Dalhousie).
   Ciò che non ha fonte non viene mostrato come dato: compare come "non verificato". */
const SLN={p:"pianeggiante",d:"pendio dolce",r:"pendio ripido",f:"fondo / avvallamento"};
const ASN={n:"nord",e:"est",s:"sud",o:"ovest"};
const POSF="RHS (Microclimates) · UC ANR (Garden microclimate) · Dalhousie (Choosing a site)";
/* regole di sito con fonte, usate dal confronto con l’area (sempre "con attenzione", mai "non adatta") */
function posCheck(q,s){const w=[];if(!q)return w;
if(s.sl==="f"){if(q.dr==="d")w.push("fondo/avvallamento: l’umidità si raccoglie in basso e la pianta vuole terreno asciutto (UC ANR)");if(q.gel&&q.gel!=="—")w.push("fondo/avvallamento: l’aria fredda ristagna e il gelo è più forte (RHS, Dalhousie)")}
if(s.sl==="r"&&(q.dr==="w"||q.ac==="a"))w.push("pendio ripido: più il pendio è ripido, più il suolo è asciutto (UC ANR); la pianta vuole acqua");
if(s.as==="n"&&q.lu&&q.lu.includes("p")&&!q.lu.includes("m"))w.push("versante nord: meno luce e calore (RHS, UC ANR)");
if(s.as==="s"&&q.ac==="a")w.push("versante sud: più caldo e asciutto (UC ANR); la pianta non tollera siccità");
return w}
/* regole di posizione dedotte dai requisiti verificati (ogni riga cita la fonte della regola) */
function posGuide(q){const L=[];if(!q)return L;
if(q.lu){if(q.lu.includes("p")&&!q.lu.includes("m")&&!q.lu.includes("o"))L.push(["Esposizione","Versante sud o ovest: più luce e calore, suolo più asciutto (RHS, UC ANR). Il nord è il meno soleggiato."]);
else if(!q.lu.includes("p"))L.push(["Esposizione","Versante nord o est: più fresco e umido (UC ANR); vicino a piante alte o in bosco per l’ombra."]);
else L.push(["Esposizione","Sopporta luce diversa: vale la scheda luce sopra. Sud/ovest più caldo e asciutto, nord/est più fresco e umido (UC ANR)."])}
if(q.dr==="d")L.push(["Pendenza","Meglio pendio o parte alta: la pendenza favorisce il drenaggio (RHS, UGA) e la parte alta è più asciutta (UC ANR). Evita avvallamenti dove l’acqua si raccoglie."]);
else if(q.dr==="w")L.push(["Pendenza","Meglio un punto basso o fresco, con acqua che arriva: in basso si raccoglie l’umidità (UC ANR). Il pendio ripido è più asciutto, quindi poco adatto."]);
else if(q.dr==="u")L.push(["Pendenza","Pianeggiante o pendio dolce: terreno fresco ma che non ristagna (Almanac, RHS). Sul ripido il suolo è più asciutto e va irrigato."]);
if(q.gel&&q.gel!=="—")L.push(["Conche e gelo","Evita il fondo del pendio e le conche: l’aria fredda scende e vi ristagna (RHS, Dalhousie). Preferisci un punto da cui l’aria possa defluire."]);
return L}
function posSteps(k){const s=SP[k];if(!s)return[];return s[2].filter(r=>/^(Trapianto|Impianto|Piantagione|Distanze?|Messa a dimora|Posizione)/i.test(r[0]))}
function posCons(k){if(typeof CONS==="undefined")return[];return CONS.filter(r=>r.a.includes(k)&&(r.b==="*"||r.b.some(x=>x!==k))||(Array.isArray(r.b)&&r.b.includes(k)&&r.a.some(x=>x!==k)))}
function posCard(n,o){const sk=spKey(n),rk=reqKey(n),name=sk||n;if(!n||(!sk&&!rk))return"";
const q=rk?REQ[rk]:null,R=[],row=(a,b)=>R.push(`<tr><th>${E(a)}</th><td>${b}</td></tr>`);
if(q){if(q.lu)row("Sole / ombra",E(q.lu.split("").map(x=>LUN[x]).join(" oppure ")));
if(q.ac){const a=typeof ACQ!=="undefined"&&ACQ[rk];row("Acqua",E(ACN[q.ac])+(a&&a.n?" — "+E(a.n):""))}
if(q.dr)row("Terreno",E(q.dr==="w"?"umido, acqua fresca corrente":DRN[q.dr])+(q.pd?" (tollera anche drenaggio scarso)":""));
if(q.phn&&q.phn!=="—"||q.ph)row("pH",E(q.ph?q.ph[0]+"–"+q.ph[1]+(q.phn&&q.phn!=="—"?" · "+q.phn:""):q.phn));
if(q.gel&&q.gel!=="—")row("Freddo e vento",E(q.gel));
posGuide(q).forEach(g=>row(g[0],E(g[1])))}
const st=sk?posSteps(sk):[];st.forEach(r=>row(r[0],E(r[1])));
if(!st.length)row("Distanze","<span class=\"mut\">non indicate nella scheda: non verificato</span>");
const cs=sk?posCons(sk):[];if(cs.length)row("Vicini da evitare",cs.map(r=>E(r.s)+(r.r?` (distanza indicata: ${r.r} m)`:"")).join("<br>"));
let cmp="";if(o&&q){const s=typeof siteOf==="function"?siteOf(o):{};if(typeof siteSet==="function"&&siteSet(s)){const c=reqCheck(rk,s);cmp=`<ul class="rql2">${rqRow("In quest’area",c)}</ul>`}}
if(!q)return`<div class="poscard"><h4>Dove metterla · ${E(name)}</h4><table>${R.join("")}</table><p class="rqn">Requisiti di sito non verificati per questa pianta: nessun dato inventato.</p></div>`;
return`<div class="poscard"><h4>Dove metterla · ${E(name)}</h4>${cmp}<table>${R.join("")}</table>${q.nv?`<p class="rqn">Non verificato: ${E(q.nv)}</p>`:""}<p class="rqs">Fonti: ${E(q.s||"—")} · regole di sito: ${E(POSF)}. Le righe Esposizione, Pendenza e Conche e gelo sono deduzioni da queste regole, non misure sul tuo terreno.</p></div>`}
/* Scheda al momento di scegliere il tipo di coltura (prima di disegnarla sulla mappa) */
function posShort(q){if(!q||!q.dr)return"non verificato";return q.dr==="d"?"pendio o parte alta":q.dr==="w"?"punto basso e fresco":"piano o pendio dolce"}
function kindSpecies(k){let sp=Object.keys(SP).filter(n=>SP[n][0]===k);if(SP[k]&&!sp.includes(k))sp.unshift(k);if(!sp.length){const r=reqKey(k);if(r)sp=[r]}return sp}
function kindInfo(){const el=$("kinfo");if(!el)return;const t=$("tool").value,k=$("kind").value;if(t!=="crop"||!k||k==="__new"){el.innerHTML="";return}
const sp=kindSpecies(k);if(!sp.length){el.innerHTML=`<div class="poscard"><h4>Cosa serve · ${E(k)}</h4><p class="rqn">Nessun requisito verificato per questo tipo: nessun dato inventato. Aggiungi le piante dopo aver disegnato l’area.</p></div>`;return}
if(sp.length===1){el.innerHTML=posCard(sp[0]);return}
const rq=sp.map(n=>[n,REQ[reqKey(n)]]),ok=rq.filter(x=>x[1]),no=rq.filter(x=>!x[1]).map(x=>x[0]);
const by=(f,lab)=>{const m={};ok.forEach(([n,q])=>{const v=q[f];if(!v)return;const l=lab(v);(m[l]=m[l]||[]).push(n)});return Object.keys(m).map(l=>`<tr><th>${E(l)}</th><td>${E(m[l].join(", "))}</td></tr>`).join("")};
const set=new Set(sp),sep=[];CONS.forEach(r=>{const A=r.a.filter(x=>set.has(x));if(!A.length)return;const hit=r.b==="*"||A.some(x=>r.b.some(y=>set.has(y)&&y!==x));if(hit&&!sep.includes(r.s))sep.push(r.s)});
const tab=`<div class="pst"><table><tr><th>Specie</th><th>Sole</th><th>Acqua</th><th>Terreno</th><th>Dove</th><th>Freddo</th></tr>${ok.map(([n,q])=>`<tr><td><b>${E(n)}</b></td><td>${E((q.lu||"").split("").map(x=>LUN[x].split(" (")[0]).join(" / ")||"—")}</td><td>${E(q.ac?ACN[q.ac]:"—")}</td><td>${E(q.dr?(q.dr==="w"?"umido":DRN[q.dr].split(" (")[0]):"—")}</td><td>${E(posShort(q))}</td><td>${E(q.gel&&q.gel!=="—"?q.gel:"—")}</td></tr>`).join("")}</table></div>`;
el.innerHTML=`<details class="poscard" open><summary><b>Cosa serve · ${E(k)}</b> (${sp.length} specie)</summary><p class="mut" style="margin:6px 0">Per decidere come distribuire: le specie raggruppate per esigenza.</p><table><tr><th colspan="2">Sole</th></tr>${by("lu",v=>v.split("").map(x=>LUN[x]).join(" oppure "))}<tr><th colspan="2">Acqua</th></tr>${by("ac",v=>ACN[v])}<tr><th colspan="2">Terreno</th></tr>${by("dr",v=>v==="w"?"umido, acqua fresca corrente":DRN[v])}</table>${sep.length?`<p class="rqn"><b>Da tenere separate:</b> ${sep.map(E).join(" ")}</p>`:""}${no.length?`<p class="rqn">Requisiti non verificati (nessun dato inventato): ${E(no.join(", "))}.</p>`:""}<details><summary>Tabella per specie</summary>${tab}</details><p class="rqs">Fonti: schede di ogni specie (docs/VERIFICA-DATI.md) · regole di sito: ${E(POSF)}. La colonna Dove è dedotta da queste regole.</p></details>`}
