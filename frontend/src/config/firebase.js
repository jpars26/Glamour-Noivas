// Diferente da Iara (chaves fixas no código e Firebase carregado em todas as
// páginas), aqui:
//  - as credenciais vêm de variáveis de ambiente (ver frontend/.env.example);
//  - o SDK só é baixado quando alguém envia o formulário (import dinâmico),
//    o que deixa o site bem mais leve.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export const isFirebaseConfigured = Boolean(firebaseConfig.projectId);

// App Check (proteção contra robôs que chamam o banco sem passar pelo site).
// Liga quando existir a chave do reCAPTCHA v3 em VITE_RECAPTCHA_SITE_KEY
// (frontend/.env.production). Depois, ative a "aplicação obrigatória" do
// Firestore em Console do Firebase > App Check.
const recaptchaSiteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY;

let dbPromise = null;
const getDb = () => {
  if (!dbPromise) {
    dbPromise = Promise.all([
      import("firebase/app"),
      import("firebase/firestore"),
      recaptchaSiteKey ? import("firebase/app-check") : null,
    ]).then(([{ initializeApp }, { getFirestore }, appCheck]) => {
      const app = initializeApp(firebaseConfig);
      if (appCheck) {
        appCheck.initializeAppCheck(app, {
          provider: new appCheck.ReCaptchaV3Provider(recaptchaSiteKey),
          isTokenAutoRefreshEnabled: true,
        });
      }
      return getFirestore(app);
    });
  }
  return dbPromise;
};

// Salva um documento na coleção indicada, com data de criação do servidor.
export const saveDocument = async (collectionName, data) => {
  const db = await getDb();
  const { collection, addDoc, serverTimestamp } = await import("firebase/firestore");
  return addDoc(collection(db, collectionName), { ...data, createdAt: serverTimestamp() });
};
