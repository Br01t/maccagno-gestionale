/* data/requisiti.js — Requisiti di sito delle colture (luce, drenaggio, acqua, pH, freddo) SOLO da fonti verificabili.
   lu: luce accettata (p=pieno sole ≥6 h dirette, m=mezz'ombra 2–6 h, o=ombra <2 h; definizioni NC State Extension)
   dr: d = terreno povero/molto drenante, non ama l'umido costante · u = fresco ma ben drenato · w = acqua fresca corrente
   pd: tollera anche drenaggio scarso · ac: b = resiste a poca acqua · m = acqua regolare · a = non tollera siccità
   ph: intervallo ottimo (numeri solo se una fonte li dà) · pt: intervallo tollerato · phn: nota pH · gel: freddo/gelo
   nv: ciò che NON è verificato (non viene usato per il confronto) · s: fonti (elenco completo in docs/VERIFICA-DATI.md) */
const REQ={
"Timo":{lu:"p",dr:"d",ac:"b",phn:"neutro-alcalino (RHS); ottimo circa 6,3 (PSU)",gel:"zone USDA 5–9 (MBG)",s:"RHS · MBG · PSU · Illinois Ext."},
"Origano":{lu:"p",dr:"d",ac:"b",phn:"suolo neutro o alcalino, non tollera acido, drenaggio scarso e caldo umido (NC State); ottimo circa 6,8 (PSU)",gel:"zone USDA 5–8 (PSU)",s:"PSU · NC State · Illinois Ext."},
"Salvia":{lu:"p",dr:"d",ac:"b",phn:"—",gel:"drenaggio invernale molto buono",s:"Illinois Ext. · MBG"},
"Rosmarino":{lu:"p",dr:"d",ac:"b",ph:[6.5,7],phn:"neutro-alcalino (RHS), 6,5–7,0 (UMD)",gel:"sempreverde dove l’inverno resta sopra −15 °C (UMD); riparo dal vento e in climi freddi",s:"UMD Ext. · RHS · Colorado Ext."},
"Santoreggia":{lu:"p",dr:"d",ac:"b",phn:"—",gel:"—",s:"RHS (savory)"},
"Elicriso":{lu:"p",dr:"d",ac:"b",phn:"neutro-alcalino (RHS)",gel:"RHS H4 (da −10 a −5 °C); proteggere da ristagno invernale e vento freddo secco",s:"RHS"},
"Lavanda":{lu:"p",dr:"d",ac:"b",phn:"neutro-alcalino preferito, tollera acido (RHS); niente letame/azoto alto",gel:"RHS H5 (da −15 a −10 °C); non tollera ristagno",s:"RHS"},
"Maggiorana":{lu:"p",dr:"d",ac:"b",phn:"neutro o alcalino (RHS); non tollera suoli acidi (NC State)",gel:"RHS H2: NON sverna all’aperto, coltivarla da annuale",s:"RHS · NC State"},
"Issopo":{lu:"pm",dr:"u",ac:"m",phn:"neutro-alcalino (RHS): non acido",gel:"RHS H7",s:"RHS · NC State"},
"Melissa":{lu:"pm",dr:"u",ac:"m",phn:"qualsiasi (RHS)",gel:"RHS H7; proteggere da eccesso di umido invernale; si espande e si autosemina",s:"RHS · NC State"},
"Menta":{lu:"pm",dr:"u",pd:1,ac:"m",phn:"qualsiasi (RHS)",gel:"RHS H7; rizomi invadenti: contenerla",s:"RHS"},
"Salvia sclarea":null,
"Basilico":{lu:"p",dr:"u",ac:"m",phn:"qualsiasi (RHS)",gel:"RHS H1C: teme il freddo, annuale; trapianto dopo l’ultimo gelo",s:"RHS"},
"Prezzemolo":{lu:"pm",dr:"u",ac:"m",phn:"qualsiasi (RHS)",gel:"biennale; semina diretta",s:"RHS"},
"Shiso":{lu:"pm",dr:"u",ac:"m",ph:[6,8],phn:"6,0–8,0 (OMAFRA); qualsiasi (RHS)",gel:"annuale, tollera solo gelate leggere; ottimo 18–24 °C (OMAFRA)",s:"RHS · OMAFRA"},
"Erba cipollina":{lu:"",dr:"",ac:"",phn:"—",gel:"—",nv:"Requisiti non ancora verificati con fonte: non usata nel confronto.",s:""},
"Camomilla":{lu:"pm",dr:"u",ac:"m",phn:"qualsiasi (RHS); camomilla romana",gel:"RHS H7 (romana); la tedesca è annuale",nv:"Il profilo RHS della camomilla tedesca indica ombra piena, in contrasto con le altre fonti: non usato.",s:"RHS"},
"Girasole":{lu:"p",dr:"u",ac:"m",phn:"neutro-alcalino (RHS, specie)",gel:"RHS H4; annuale, riparato",s:"RHS"},
"Echinacea":{lu:"pm",dr:"u",ac:"m",phn:"qualsiasi (RHS); terreno profondo e ricco di humus",gel:"RHS H5 (da −15 a −10 °C)",s:"RHS"},
"Borragine":{lu:"pm",dr:"d",ac:"b",phn:"qualsiasi (RHS)",gel:"annuale; semina diretta, non si trapianta; contiene alcaloidi pirrolizidinici (UC)",s:"RHS · UC Master Gardeners"},
"Calendula":{lu:"pm",dr:"d",ac:"b",phn:"qualsiasi (RHS); 6–7 (USU)",gel:"RHS H5",s:"RHS · USU Ext."},
"Fiordaliso":{lu:"p",dr:"d",ac:"b",phn:"qualsiasi (RHS)",gel:"RHS H6; non tollera ristagno",s:"RHS · NC State"},
"Malva":{lu:"p",dr:"u",ac:"m",phn:"qualsiasi (RHS)",gel:"RHS H5; riparo dai venti freddi",s:"RHS"},
"Nigella":{lu:"p",dr:"u",ac:"m",phn:"qualsiasi (RHS); 6–7 (Univ. Nitra)",gel:"RHS H4; semina in situ primavera o autunno",s:"RHS · Univ. Nitra"},
"Cumino dei prati":{lu:"pm",dr:"u",ac:"m",ph:[6,7.5],phn:"6,0–7,5 (NC State); ottimo 6,5 (Alberta)",gel:"biennale, semi al 2° anno; non si trapianta",s:"RHS · NC State · Alberta Ag."},
"Finocchietto selvatico":{lu:"p",dr:"u",ac:"m",ph:[6.5,8],pt:[6,8],phn:"6,5–8 (USU); 6–8 (OMAFRA); qualsiasi (RHS)",gel:"RHS H5; tende a infestare",s:"RHS · USU · OMAFRA"},
"Coriandolo":{lu:"p",dr:"u",ac:"m",ph:[6.3,7.5],pt:[4.5,8],phn:"ottimo 6,3 (Alberta) · 6,5–7,5 (OMAFRA)",gel:"monta con il caldo: semina primavera e fine estate; semi: almeno 100 giorni",s:"USU · PSU · OMAFRA · Alberta Ag. · Wisconsin"},
"Levistico":{lu:"pm",dr:"u",ac:"a",phn:"qualsiasi (RHS)",gel:"RHS H6",s:"RHS · NC State"},
"Aglio orsino":{lu:"mo",dr:"u",ac:"a",phn:"qualsiasi (RHS); suolo ricco di humus",gel:"RHS H7; riposo estivo; si diffonde",nv:"Il sole pieno è accettato da RHS solo se il suolo resta umido: qui non lo conto.",s:"RHS · PMC"},
"Ortica":{lu:"pmo",dr:"u",ac:"a",phn:"qualsiasi (RHS); 6–7 (Manitoba)",gel:"RHS H7; si espande per rizomi",s:"RHS · NC State · Manitoba Ag."},
"Pepe del Sichuan":{lu:"p",dr:"u",ac:"m",phn:"qualsiasi (RHS)",gel:"RHS H6 (da −20 a −15 °C); arbusto 1,5–4 m",s:"RHS"},
"Stella alpina":{lu:"p",dr:"d",ac:"b",phn:"neutro-alcalino (RHS), suolo povero e ghiaioso",gel:"RHS H6; proteggere da umido invernale",nv:"Coltivazione a 200–400 m non verificata (in natura 1.500–3.500 m, specie protetta).",s:"RHS · Plantura"},
"Zafferano":{lu:"p",dr:"d",ac:"b",ph:[7,8],phn:"alcalino/neutro (RHS); 7,0–8,0 (PSU)",gel:"zone 4–8 (UVM); cormi marciscono con ristagno; profondità 10–20 cm",s:"RHS · PSU · UNL · UVM"},
"Habanero":{lu:"p",dr:"u",ac:"m",ph:[6,6.5],phn:"6,0–6,5 (ISWS)",gel:"trapianto solo con notti ≥13 °C (NC State); minima assoluta 15 °C (ISWS)",s:"RHS · NC State · ISWS"},
"Aglio":{lu:"p",dr:"u",ac:"m",ph:[6,7],phn:"6,0–7,0 (UMN, UMass, WVU)",gel:"rustico, piantare in autunno; ristagno → fusarium",s:"UMN · UMass · PSU · Illinois Ext."},
"Sambuco":{lu:"pm",dr:"u",ac:"a",ph:[5.5,6.5],pt:[5,8],phn:"5,5–6,5 (Johnny’s/Wisconsin); tollera 5,0–8,0 (Cornell)",gel:"zone 5–9 (Wisconsin)",s:"RHS · Cornell · Wisconsin"},
"Tiglio":{lu:"pm",dr:"u",ac:"m",pt:[5,8],phn:"5,0–8,0 (Cornell)",gel:"RHS H6; albero oltre 12 m, maturo in 20–50 anni",s:"RHS · Cornell"},
"Lampone":{lu:"pm",dr:"u",ac:"m",ph:[5.6,6.5],phn:"5,6–6,5 (Oregon State); sensibile al ristagno",gel:"—",s:"Oregon State · UMass · UC IPM"},
"Mora":{lu:"pm",dr:"u",pd:1,ac:"m",ph:[5.6,6.5],phn:"5,6–6,5 (Oregon State); tollera suoli umidi pesanti",gel:"—",s:"Oregon State · UMass · UC IPM"},
"Ribes":{lu:"pm",dr:"u",ac:"m",ph:[6,6.5],phn:"6,0–6,5 (MSU)",gel:"zone 3–5 (MSU)",s:"MSU · Memorial Univ."},
"Mirtillo":{lu:"p",dr:"u",ac:"a",ph:[4.5,5.5],phn:"4,5–5,5; sopra 6,5 non correggibile con zolfo (Ontario)",gel:"evitare avvallamenti: gelate",s:"OSU · Oregon State · Ontario"},
"Aronia":{lu:"pm",dr:"u",pd:1,ac:"m",ph:[5.1,6.5],pt:[5,8],phn:"5,1–6,5 (UMN); ottimo 6–6,5 (OSU); tollera 5,0–8,0 (Cornell)",gel:"zone 3–8 (UMN)",s:"UMN · OSU · Cornell"},
"Rosa canina":{lu:"pm",dr:"u",ac:"m",phn:"qualsiasi (RHS); tollera suoli poveri ed esposizione a nord",gel:"RHS H7; arbusto 2,5–4 m",s:"RHS"},
"Castagno":{lu:"p",dr:"u",ac:"m",ph:[5,6],pt:[4,7],phn:"acido-neutro (RHS); ottimo 5–6, assoluto 4–7 (FAO EcoCrop)",gel:"RHS H6; gelate tardive danneggiano i germogli",nv:"Intolleranza al calcare e al compattamento: da Wikipedia/GBIF, non da fonte primaria.",s:"RHS · FAO EcoCrop"},
"Wasabi":{lu:"o",dr:"w",ac:"a",phn:"suolo organico, sciolto, drenante ma umido (USU, NC State)",gel:"ottimo 8–18 °C (ASHS); proteggere dal gelo; ≥75% ombra (USU)",s:"USU Ext. · ASHS · NC State"},
"Funghi su tronchi":{lu:"o",dr:"u",ac:"a",phn:"—",gel:"ombra 75–100% tutto l’anno e alta umidità; mai sole o vento; lato nord di edifici o bosco di caducifoglie; legni duri (quercia, faggio, carpino); bagnare i tronchi se secchi",s:"Cornell · UVM · UConn · MSU · ACES"},
"Api":{lu:"pm",dr:"u",ac:"a",phn:"—",gel:"entrata a sud-est/est, sole al mattino e ombra parziale al pomeriggio; riparo dai venti da nord; terreno asciutto, non in fondovalle; acqua entro circa 100 m (o vaschetta con sassi)",s:"UDel · TAMU · MSU · UC"}
};
delete REQ["Salvia sclarea"];
const REQN={"Peperoncini":"Habanero","Peperoncino":"Habanero","Funghi":"Funghi su tronchi","Api":"Api","Sambuco nero":"Sambuco"};
const reqKey=n=>REQ[n]?n:REQN[n]||(typeof spKey==="function"&&REQ[spKey(n)]?spKey(n):"");
const LUN={p:"pieno sole (≥6 h dirette)",m:"mezz’ombra (2–6 h)",o:"ombra (<2 h)"};
const DRN={d:"molto drenante, povero (asciutto)",u:"fresco ma ben drenato",r:"ristagno / argilla pesante"};
const ACN={b:"poca acqua",m:"acqua regolare",a:"non tollera siccità"};
