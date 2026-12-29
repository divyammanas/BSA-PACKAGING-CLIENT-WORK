import { initializeApp, getApps, deleteApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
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
