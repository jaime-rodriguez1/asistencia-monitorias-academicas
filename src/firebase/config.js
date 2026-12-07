import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey:
    import.meta.env.VITE_FIREBASE_API_KEY ||
    "AIzaSyDghyaPynBD0P3IgmlzYOOtQewa3YpzMzg",
  authDomain:
    import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ||
    "asistencias-a-monitorias.firebaseapp.com",
  projectId:
    import.meta.env.VITE_FIREBASE_PROJECT_ID || "asistencias-a-monitorias",
  storageBucket:
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ||
    "asistencias-a-monitorias.firebasestorage.app",
  messagingSenderId:
    import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "835669751690",
  appId:
    import.meta.env.VITE_FIREBASE_APP_ID ||
    "1:835669751690:web:3e497366882f54e546fa73",
  measurementId:
    import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-KY4XDF95BM",
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId
);

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
