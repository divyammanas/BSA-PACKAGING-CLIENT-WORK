import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
  updatePassword,
  reauthenticateWithCredential,
  EmailAuthProvider,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  setDoc,
  deleteDoc,
  onSnapshot,
  serverTimestamp
} from 'firebase/firestore';
import { auth, db, isFirebaseConfigured, missingFirebaseVars, createTempAuthApp } from '../lib/firebase';

const AuthContext = createContext();

const OWNER_EMAIL = 'bsapackaging@gmail.com';
const BOOTSTRAP_ADMIN_EMAILS = {
  'bsapackaging@gmail.com': { name: 'BSA Packaging Owner', role: 'Owner' },
  'divyammanas7@gmail.com': { name: 'Divyam Manas', role: 'Admin' },
  'archit2424e@gmail.com': { name: 'Archit', role: 'Admin' }
};

function getBootstrapProfile(emailLower) {
  return BOOTSTRAP_ADMIN_EMAILS[emailLower] || null;
}

// Race-safe helper: ensures the bootstrap admin doc exists without duplicate creates
const pendingBootstrap = new Map();
async function ensureAdminDoc(adminRef, emailLower) {
  const existing = await getDoc(adminRef);
  if (existing.exists()) {
    return { id: existing.id, ...existing.data() };
  }
  const bootstrap = getBootstrapProfile(emailLower);
  if (!bootstrap) return null;

  if (!pendingBootstrap.has(emailLower)) {
    const profileDoc = {
      email: emailLower,
      name: bootstrap.name,
      role: bootstrap.role,
      createdAt: new Date().toISOString()
    };
    const promise = setDoc(adminRef, profileDoc)
      .then(() => ({ id: emailLower, ...profileDoc }))
      .catch(async (err) => {
        // If another concurrent call already created it, re-read safely
        const retry = await getDoc(adminRef);
        if (retry.exists()) return { id: retry.id, ...retry.data() };
        throw err;
      })
      .finally(() => pendingBootstrap.delete(emailLower));
    pendingBootstrap.set(emailLower, promise);
  }
  return pendingBootstrap.get(emailLower);
}

export function AuthProvider({ children }) {
  const [firebaseUser, setFirebaseUser] = useState(null);
  const [adminProfile, setAdminProfile] = useState(null);
  const [admins, setAdmins] = useState([]);
  const [authLoading, setAuthLoading] = useState(true);
  const [unauthorizedNotice, setUnauthorizedNotice] = useState('');

  // Verify signed-in Firebase user against Firestore `admins/{email}` allowlist
  useEffect(() => {
    if (!isFirebaseConfigured || !auth || !db) {
      setAuthLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setAuthLoading(true);
      setUnauthorizedNotice('');

      if (!user || !user.email) {
        setFirebaseUser(null);
        setAdminProfile(null);
        setAdmins([]);
        setAuthLoading(false);
        return;
      }

      const emailLower = user.email.toLowerCase();
      try {
        const adminRef = doc(db, 'admins', emailLower);
        const profile = await ensureAdminDoc(adminRef, emailLower);

        if (profile) {
          setFirebaseUser(user);
          setAdminProfile({ uid: user.uid, ...profile });
        } else {
          // User authenticated with Firebase Auth, but NOT on the authorized admin allowlist
          await signOut(auth);
          setFirebaseUser(null);
          setAdminProfile(null);
          setUnauthorizedNotice(
            `Access denied: ${emailLower} is not authorized as an admin in Firestore.`
          );
        }
      } catch (err) {
        console.error('Admin verification error:', err);
        setFirebaseUser(null);
        setAdminProfile(null);
        setUnauthorizedNotice(
          err?.code === 'permission-denied'
            ? `Access denied: ${emailLower} is not on the authorized admins list (or Firestore rules need deploying).`
            : 'Could not verify admin access. Please ensure Cloud Firestore is enabled.'
        );
      } finally {
        setAuthLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  // Subscribe to authorized admin list only when verified as admin
  useEffect(() => {
    if (!adminProfile || !db) {
      setAdmins([]);
      return;
    }

    const unsub = onSnapshot(
      collection(db, 'admins'),
      (snap) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        list.sort((a, b) => (a.role === 'Owner' ? -1 : b.role === 'Owner' ? 1 : (a.email || '').localeCompare(b.email || '')));
        setAdmins(list);
      },
      (err) => {
        console.warn('Could not listen to admins collection:', err.message);
      }
    );

    return () => unsub();
  }, [adminProfile]);

  const login = useCallback(async (emailInput, passwordInput) => {
    if (!auth) {
      const missingList = missingFirebaseVars.length > 0 ? missingFirebaseVars.join(', ') : 'VITE_FIREBASE_*';
      return {
        ok: false,
        error: `Firebase env vars missing in this deployment (${missingList}). Add them in Vercel Settings → Environment Variables and Redeploy.`
      };
    }
    setUnauthorizedNotice('');
    const email = String(emailInput || '').trim().toLowerCase();
    const password = String(passwordInput || '');
    if (!email || !password) {
      return { ok: false, error: 'Please enter both email and password.' };
    }

    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      const emailLower = (cred.user.email || email).toLowerCase();

      // Check Firestore admin allowlist immediately before returning success
      const adminRef = doc(db, 'admins', emailLower);
      const profile = await ensureAdminDoc(adminRef, emailLower);
      if (!profile) {
        await signOut(auth);
        return {
          ok: false,
          error: `Access denied: ${emailLower} is not an authorized admin account.`
        };
      }
      return { ok: true };
    } catch (err) {
      const code = err?.code || '';
      if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
        return { ok: false, error: 'Invalid admin email or password.' };
      }
      if (code === 'auth/too-many-requests') {
        return { ok: false, error: 'Too many failed attempts. Please wait a few minutes and try again.' };
      }
      if (code === 'auth/invalid-email') {
        return { ok: false, error: 'Please enter a valid email address.' };
      }
      if (code === 'permission-denied') {
        return { ok: false, error: 'Firestore permission denied. Verify this email exists in the admins collection.' };
      }
      return { ok: false, error: err?.message || 'Sign-in failed. Please try again.' };
    }
  }, []);

  const logout = useCallback(async () => {
    if (auth) {
      await signOut(auth);
    }
    setFirebaseUser(null);
    setAdminProfile(null);
    setAdmins([]);
  }, []);

  const resetPasswordByEmail = useCallback(async (emailInput) => {
    if (!auth) return { ok: false, error: 'Firebase is not configured.' };
    const email = String(emailInput || '').trim().toLowerCase();
    if (!email) return { ok: false, error: 'Enter your admin email first.' };
    try {
      await sendPasswordResetEmail(auth, email);
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err?.message || 'Could not send password reset email.' };
    }
  }, []);

  const changePassword = useCallback(async (currentPassword, newPassword) => {
    if (!auth?.currentUser || !auth.currentUser.email) {
      return { ok: false, error: 'Not authenticated.' };
    }
    if (!newPassword || newPassword.length < 6) {
      return { ok: false, error: 'New password must be at least 6 characters.' };
    }
    try {
      const credential = EmailAuthProvider.credential(auth.currentUser.email, currentPassword);
      await reauthenticateWithCredential(auth.currentUser, credential);
      await updatePassword(auth.currentUser, newPassword);
      return { ok: true };
    } catch (err) {
      if (err?.code === 'auth/invalid-credential' || err?.code === 'auth/wrong-password') {
        return { ok: false, error: 'Current password is incorrect.' };
      }
      return { ok: false, error: err?.message || 'Could not update password.' };
    }
  }, []);

  // Create a new admin in Firebase Auth (via secondary app so active admin stays logged in)
  // AND add their email to the Firestore `admins/{email}` allowlist.
  const addAdminAccount = useCallback(async ({ name, email, password, role = 'Admin' }) => {
    if (!adminProfile || !db) return { ok: false, error: 'Not authenticated as admin.' };
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanName = String(name || '').trim();
    if (!cleanName || !cleanEmail) {
      return { ok: false, error: 'Name and email are required.' };
    }
    if (!password || password.length < 6) {
      return { ok: false, error: 'Initial password must be at least 6 characters.' };
    }

    const { tempAuth, cleanup } = createTempAuthApp();
    let alreadyExisted = false;
    try {
      try {
        await createUserWithEmailAndPassword(tempAuth, cleanEmail, password);
        await signOut(tempAuth);
      } catch (authErr) {
        // Allow promoting an existing Firebase Auth account to admin,
        // but warn clearly that Firebase does NOT overwrite an existing user's password client-side.
        if (authErr?.code === 'auth/email-already-in-use') {
          alreadyExisted = true;
        } else {
          return { ok: false, error: authErr?.message || 'Could not create Auth account.' };
        }
      }

      await setDoc(doc(db, 'admins', cleanEmail), {
        email: cleanEmail,
        name: cleanName,
        role,
        createdAt: serverTimestamp()
      });

      return {
        ok: true,
        alreadyExisted,
        warning: alreadyExisted
          ? `${cleanEmail} already existed in Firebase Auth, so its existing password was NOT changed. Use "Send Reset Link" or update its password in Firebase Console.`
          : ''
      };
    } catch (err) {
      return { ok: false, error: err?.message || 'Could not authorize admin in Firestore.' };
    } finally {
      await cleanup();
    }
  }, [adminProfile]);

  const removeAdminAccount = useCallback(async (emailDocId) => {
    if (!adminProfile || !db) return { ok: false, error: 'Not authenticated.' };
    const target = String(emailDocId || '').toLowerCase();
    if (target === OWNER_EMAIL) {
      return { ok: false, error: 'The primary owner account cannot be deleted.' };
    }
    if (target === (adminProfile.email || '').toLowerCase()) {
      return { ok: false, error: 'You cannot remove your own currently signed-in account.' };
    }
    if (admins.length <= 1) {
      return { ok: false, error: 'Cannot remove the last remaining admin account.' };
    }
    try {
      await deleteDoc(doc(db, 'admins', target));
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err?.message || 'Could not remove admin.' };
    }
  }, [adminProfile, admins.length]);

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated: Boolean(firebaseUser && adminProfile),
        authLoading,
        currentAdmin: adminProfile
          ? {
              adminId: adminProfile.id,
              email: adminProfile.email,
              name: adminProfile.name || adminProfile.email,
              role: adminProfile.role || 'Admin'
            }
          : null,
        admins,
        unauthorizedNotice,
        login,
        logout,
        resetPasswordByEmail,
        changePassword,
        addAdminAccount,
        removeAdminAccount,
        getLockoutRemainingSec: () => 0 // Enforced server-side by Firebase Auth (auth/too-many-requests)
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return ctx;
}
