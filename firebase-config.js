// Incolla qui la configurazione del TUO progetto Firebase (vedi README, sezione "Database Firebase").
// Finché resta null, l'app funziona solo in locale e il pulsante Firebase resta nascosto.
// Questi valori NON sono segreti: la sicurezza è data dalle regole in firestore.rules + login Google.
window.FIREBASE_CONFIG = null;
/* Esempio:
window.FIREBASE_CONFIG = {
  apiKey: "AIza...",
  authDomain: "il-tuo-progetto.firebaseapp.com",
  projectId: "il-tuo-progetto",
  appId: "1:123:web:abc"
};
*/

// Unico account autorizzato: lo imposta ./set-owner.sh tua@gmail.com (aggiunge ownerEmail qui sotto).
// window.FIREBASE_CONFIG.ownerEmail = "tua@gmail.com";
