import { initializeApp, getApps, deleteApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Note: Firebase Web SDK config values are public client identifiers by design
// (security is enforced server-side by Firebase Authentication & firestore.rules).
// Environment variables override these defaults when set in Vercel/Netlify/local .env.
export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyAdfC3jvj_gh9C4D1pKvGAayMof_9LMBEE',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'bsa-packaging-web.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'bsa-packaging-web',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'bsa-packaging-web.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '318144615055',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:318144615055:web:74790cd4c33fe1c55916fa'
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId
);

// Primary Firebase App instance
export const app = isFirebaseConfigured
  ? getApps().find((a) => a.name === '[DEFAULT]') || initializeApp(firebaseConfig)
  : null;

export const auth = app ? getAuth(app) : null;
export const db = app ? getFirestore(app) : null;

// Helper to create a secondary Auth instance without logging out the active admin
export function createTempAuthApp() {
  const name = `temp-admin-${Date.now()}`;
  const tempApp = initializeApp(firebaseConfig, name);
  return {
    tempAuth: getAuth(tempApp),
    cleanup: () => deleteApp(tempApp).catch(() => {})
  };
}
