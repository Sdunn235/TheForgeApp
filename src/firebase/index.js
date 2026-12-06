import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

/**
 * The one connection to Firebase. Every other file imports db or auth from
 * here, so the app connects once.
 *
 * The settings come from .env.local (see .env.example). Vite reads that file
 * when `npm run dev` starts, so restart it after changing one. These values
 * are not passwords: the Firestore rules decide who can read and write.
 */
const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);

/**
 * The Firestore database, for the *Collection.js classes.
 */
export const db = getFirestore(app);

/**
 * Firebase Authentication, for login, sign up and log out.
 */
export const auth = getAuth(app);

/**
 * Google, for "Log in with Google" (the same name as the teacher's demo).
 * select_account makes Google ask which account every time, so on a shared
 * computer you don't land in someone else's.
 */
export const authProvider = new GoogleAuthProvider();
authProvider.setCustomParameters({ prompt: 'select_account' });