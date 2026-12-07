import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Configuración de Firebase:
// Puedes definir estas variables en un archivo .env (ver .env.example)
// o reemplazar directamente los valores de respaldo con los de tu proyecto en Firebase Console.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "REEMPLAZAR_API_KEY",
  authDomain:
    import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "REEMPLAZAR_AUTH_DOMAIN",
  projectId:
    import.meta.env.VITE_FIREBASE_PROJECT_ID || "REEMPLAZAR_PROJECT_ID",
  storageBucket:
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "REEMPLAZAR_STORAGE_BUCKET",
  messagingSenderId:
    import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID ||
    "REEMPLAZAR_MESSAGING_SENDER_ID",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "REEMPLAZAR_APP_ID",
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
    !firebaseConfig.apiKey.startsWith("REEMPLAZAR_") &&
    firebaseConfig.projectId &&
    !firebaseConfig.projectId.startsWith("REEMPLAZAR_")
);

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
