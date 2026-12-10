/* features/quote.js — Quote, dislivello e pendenza di particelle e zone; terrazzamenti.
   Nessun valore è presunto: si calcola solo da ciò che inserisci (quota monte, quota valle, distanza orizzontale).
   qa = quota monte (m s.l.m.) · qb = quota valle · qd = distanza ORIZZONTALE tra i due punti (m) · qf = fonte della misura
   wh = altezza muro (m) · wm = materiale · ws = stato (solo terrazzamenti) */
const QFN={"":"non indicata",rtk:"GNSS RTK (rilievo)",liv:"livella o fettuccia (rilievo)",dtm:"DTM Regione Lombardia 5 m (stima)",alt:"altra fonte"};
const QSN={"":"non indicato",da:"da costruire",in:"in costruzione",fi:"finito"};
const qnum=v=>{if(v===undefined||v===null||v==="")return null;const x=parseFloat(String(v).replace(",","."));return isNaN(x)?null:x};
function quoteCalc(o){const a=qnum(o.qa),b=qnum(o.qb),d=qnum(o.qd),r={a,b,d};
if(a!=null&&b!=null){r.dh=a-b;if(r.dh<0)r.err="la quota a monte è più bassa di quella a valle: controlla i due valori"}
if(r.dh!=null&&!r.err&&d!=null){if(d<=0)r.err="la distanza orizzontale deve essere maggiore di 0";else{const t=r.dh/d;r.pct=t*100;r.deg=Math.atan(t)*180/Math.PI;r.f=Math.sqrt(1+t*t)}}
return r}
function quoteRes(o,pc){const c=quoteCalc(o),H=[],z=o.t==="zone";
if(c.err)H.push(`<p class="rqn">Attenzione: ${E(c.err)}.</p>`);
if(c.dh!=null&&!c.err)H.push(`<p>Dislivello: <b>${nf(c.dh,2)} m</b> (da ${nf(c.b,2)} a ${nf(c.a,2)} m s.l.m.)</p>`);
if(c.pct!=null)H.push(`<p>Pendenza media tra i due punti: <b>${nf(c.pct,1)}%</b> (${nf(c.deg,1)}°) su ${nf(c.d,1)} m orizzontali.</p>`);
else if(c.dh!=null&&!c.err)H.push(`<p class="mut">Inserisci la distanza orizzontale tra i due punti per ottenere la pendenza.</p>`);
let plan=null,extra="";
if(pc){const q=P[o.v];if(q){plan=q.a;const dr=ar(q.p),df=dr-q.a;extra=`<p>Controllo dimensioni: area catastale <b>${nf(q.a,1)} m²</b> · area del perimetro disegnato <b>${nf(dr,1)} m²</b> · differenza ${df>=0?"+":""}${nf(df,1)} m² (${nf(Math.abs(df)/q.a*100,2)}%).</p>`}}
else if(z&&o.p&&o.p.length>2){plan=ar(o.p);extra=`<p>Area in pianta: <b>${nf(plan,1)} m²</b> · perimetro ${nf(len(o.p.concat([o.p[0]])),1)} m.</p>`}
H.push(extra);
if(plan!=null&&c.f&&c.f>1)H.push(`<p>Superficie reale stimata sul pendio: <b>${nf(plan*c.f,1)} m²</b> (+${nf((c.f-1)*100,1)}% sulla pianta). Vale solo se il pendio è uniforme: l’area catastale è in pianta.</p>`);
if(o.qf==="dtm")H.push(`<p class="rqn">Valori da DTM a celle di 5 m: stima, non misura. Su aree piccole o con gradoni livella il rilievo.</p>`);
if(z&&o.k==="Terrazzamento"){const h=qnum(o.wh);if(h!=null)H.push(`<p>Altezza muro indicata: <b>${nf(h,2)} m</b>${c.dh!=null&&!c.err&&c.dh>0?` · dislivello totale ${nf(c.dh,2)} m`:""}.</p>`)}
return H.join("")}
function quoteBox(o,pc){const t=o.t==="zone"&&o.k==="Terrazzamento",op=(m,v)=>Object.keys(m).map(k=>`<option value="${k}"${(v||"")===k?" selected":""}>${E(m[k])}</option>`).join(""),v=f=>E(o[f]===undefined?"":String(o[f]));
return`<div class="sitebox qbox"><h4>${t?"Terrazzamento":"Quote e pendenza"}</h4><p class="mut">Inserisci solo quote rilevate o lette dal DTM. La distanza è quella <b>orizzontale</b> (in pianta), non lungo il pendio.</p><div class="g2"><label class="f">Quota a monte (m s.l.m.)<input type="text" inputmode="decimal" id="qz-a" value="${v("qa")}" placeholder="es. 312,40"></label><label class="f">Quota a valle (m s.l.m.)<input type="text" inputmode="decimal" id="qz-b" value="${v("qb")}" placeholder="es. 298,10"></label><label class="f">Distanza orizzontale (m)<input type="text" inputmode="decimal" id="qz-d" value="${v("qd")}" placeholder="es. 24"></label><label class="f">Fonte delle quote<select id="qz-f">${op(QFN,o.qf)}</select></label>${t?`<label class="f">Altezza muro (m)<input type="text" inputmode="decimal" id="qz-h" value="${v("wh")}" placeholder="es. 1,2"></label><label class="f">Materiale<input type="text" id="qz-m" value="${v("wm")}" placeholder="es. pietra a secco"></label><label class="f">Stato<select id="qz-s">${op(QSN,o.ws)}</select></label>`:""}</div><div id="qz-r">${quoteRes(o,pc)}</div></div>`}
function quoteBind(o,T,pc){const M={"qz-a":"qa","qz-b":"qb","qz-d":"qd","qz-f":"qf","qz-h":"wh","qz-m":"wm","qz-s":"ws"};
Object.keys(M).forEach(id=>{const e=$(id);if(!e)return;e.oninput=e.onchange=()=>{const f=M[id],x=String(e.value).trim();if(x==="")delete o[f];else o[f]=x;if(o._new&&Object.keys(o).some(k=>/^(qa|qb|qd|qf|wh|wm|ws)$/.test(k)))o.n=o.n||"";T();const r=$("qz-r");if(r)r.innerHTML=quoteRes(o,pc)}})}
/* riepilogo nel pannello Aree: quote per particella e terrazzamenti */
function terrBil(){const H=[],Z=it.filter(x=>x.t==="zone"&&x.k==="Terrazzamento"&&x.p&&x.p.length>2),pn=it.filter(x=>x.t==="pn"&&(x.qa!==undefined||x.qb!==undefined));
if(!Z.length&&!pn.length)return"";
if(pn.length)H.push(`<table class="trt"><tr><th>Particella</th><th>Quota monte</th><th>Quota valle</th><th>Dislivello</th><th>Pendenza</th></tr>${pn.map(x=>{const c=quoteCalc(x);return`<tr><td>${E(x.v)}</td><td>${c.a!=null?nf(c.a,2)+" m":"—"}</td><td>${c.b!=null?nf(c.b,2)+" m":"—"}</td><td>${c.dh!=null&&!c.err?nf(c.dh,2)+" m":"—"}</td><td>${c.pct!=null?nf(c.pct,1)+"% ("+nf(c.deg,1)+"°)":"—"}</td></tr>`}).join("")}</table>`);
if(Z.length){const G={};Z.forEach(z=>{const k=z.v||"all",g=G[k]||(G[k]={n:0,a:0});g.n++;g.a+=ar(z.p)});
H.push(`<table class="trt"><tr><th>Particella</th><th>Terrazzamenti</th><th>Area in pianta</th><th>% della particella</th></tr>${Object.keys(G).map(k=>{const q=P[k];return`<tr><td>${k==="all"?"Fuori particelle":E(k)}</td><td>${G[k].n}</td><td>${nf(G[k].a,1)} m²</td><td>${q?nf(G[k].a/q.a*100,1)+"%":"—"}</td></tr>`}).join("")}</table>`)}
return`<h4>Quote e terrazzamenti</h4>`+H.join("")}
