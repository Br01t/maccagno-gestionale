/* data/acqua.js — Scheda acqua delle colture. SOLO ciò che è scritto in una fonte; il resto è dichiarato "non verificato".
   Il gruppo (poca acqua / regolare / non tollera siccità) viene da REQ[n].ac: qui non si duplica.
   ACQ[n] = { n: nota specifica della specie, s: fonti, z: true se la fonte dice che a pianta radicata non serve acqua aggiuntiva,
              d: true se la specie è dormiente in estate (nessuna irrigazione estiva), x: true se fuori dal calcolo dei litri }
   ACQ_REF = 25.4 L/m²/settimana = 1 pollice (25,4 mm) a settimana, riferimento NC State per ortaggi e frutti da pioggia + irrigazione.
   1 mm di acqua su 1 m² = 1 litro (fisica). Il riferimento NON è specifico per specie: è un limite prudente, non un consumo misurato. */
const ACQ_REF=25.4;
const ACQG={
b:"Una volta radicata spesso non richiede acqua aggiuntiva (NC State); il primo anno serve acqua regolare fino all’attecchimento (UC Stanislaus: tutte le erbe).",
m:"Riferimento per ortaggi e frutti: almeno 1 pollice (≈25 L/m²) a settimana da pioggia o irrigazione, fino a 2 pollici con suolo sabbioso o caldo (NC State). Le fonti sulle erbe non concordano (UC Stanislaus: acqua regolare per basilico, menta, prezzemolo; Univ. Florida: fabbisogno basso per le erbe adulte): qui si usa il valore più cautelativo.",
a:"Non tollera la siccità: non affidarla solo a pioggia e bidoni. Litri per m² non verificati per questa specie."};
const ACQ={
"Timo":{n:"A pianta radicata prospera spesso senza acqua aggiuntiva, anche in suolo sabbioso (NC State).",z:1,s:"NC State Extension (Pender Co.)"},
"Origano":{n:"Tollerante alla siccità dopo 1 anno nel terreno, soprattutto in mezz’ombra; in pieno sole beneficia di qualche irrigazione estiva (UC Master Gardeners). A pianta radicata spesso senza acqua aggiuntiva (NC State).",z:1,s:"UC Master Gardeners Sonoma · NC State Extension"},
"Maggiorana":{n:"Tollerante alla siccità dopo 1 anno (UC Master Gardeners); serve poca acqua a pianta radicata (Univ. Arizona).",z:1,s:"UC Master Gardeners Sonoma · Univ. Arizona Extension"},
"Salvia":{n:"Tollerante alla siccità a pianta radicata (UC Master Gardeners).",z:1,s:"UC Master Gardeners Sonoma"},
"Rosmarino":{n:"A pianta radicata spesso senza acqua aggiuntiva (NC State); articolo di stampa: mai più di una volta al mese anche col caldo estremo, ma è un dato non da fonte accademica.",z:1,s:"NC State Extension · Inland Valley Daily Bulletin (stampa)"},
"Lavanda":{n:"Appena trapiantata: 1–2 volte a settimana nella prima estate (Homes & Gardens). Radicata: al massimo 1–2 volte al mese anche col caldo, a goccia e non a pioggia dall’alto (Inland Valley Daily Bulletin, stampa).",z:1,s:"Homes & Gardens · Inland Valley Daily Bulletin (stampa)"},
"Borragine":{n:"In estate poca acqua o nessuna, soprattutto in zone parzialmente ombreggiate; beneficia di una bagnatura occasionale (UC Master Gardeners).",z:1,s:"UC Master Gardeners Sonoma"},
"Zafferano":{n:"Dormienza dei bulbi di circa 5 mesi senza irrigazione, da inizio maggio; si irriga dall’autunno (Iran: metà ottobre–inizio novembre; UVM: fine settembre–ottobre). Per campi di 3–5 anni l’acqua d’irrigazione ottimale è zero con circa 300 mm di pioggia (studio iraniano). Dati non di Maccagno. Il rischio qui è il ristagno.",d:1,s:"Alizadeh (Taylor & Francis) · UVM · sid.ir"},
"Funghi su tronchi":{n:"Fuori dal calcolo dei litri (scelta dell’utente). I tronchi vanno bagnati se secchi (Cornell, UVM).",x:1,s:"Cornell · UVM"},
"Api":{n:"Fuori dal calcolo dei litri (scelta dell’utente). Acqua entro circa 100 m o vaschetta con sassi (UDel, TAMU).",x:1,s:"UDel · TAMU"},
"Erba cipollina":{n:"Nessun dato nell’app: requisiti non verificati.",s:""}};
/* Calcolo per un’area: keys = nomi REQ delle piante; m2 = superficie. Restituisce righe di testo e litri.
   reg: litri/settimana senza pioggia a regime (piante radicate), y1: primo anno (tutto come acqua regolare, tranne dormienti e fuori calcolo). */
function acqCalc(keys,m2){const K=keys.filter(Boolean).filter((x,i,a)=>a.indexOf(x)===i),use=K.filter(n=>!(ACQ[n]&&ACQ[n].x)),miss=use.filter(n=>!REQ[n]||!REQ[n].ac);
const demanding=use.filter(n=>REQ[n]&&(REQ[n].ac==="m"||REQ[n].ac==="a")),dorm=use.length&&use.every(n=>ACQ[n]&&ACQ[n].d);
const u=m2*ACQ_REF;
if(!K.length)return{k:"none",reg:0,y1:0,use:[],K};
if(!use.length)return{k:"out",reg:0,y1:0,use,K};
if(dorm)return{k:"dorm",reg:0,y1:0,use,K};
if(demanding.length)return{k:"reg",reg:u,y1:u,use,K,miss,demanding};
if(miss.length&&miss.length===use.length)return{k:"nd",reg:0,y1:0,use,K,miss};
return{k:"low",reg:0,y1:u,use,K,miss};}
const acqKeys=o=>{const s=new Set();(typeof cropSpecies==="function"?cropSpecies(o):[]).forEach(n=>{const k=reqKey(n);if(k)s.add(k)});const k0=reqKey(o.k);if(k0)s.add(k0);return[...s]};
