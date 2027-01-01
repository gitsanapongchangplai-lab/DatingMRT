import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import {
  ADMIN_EMAIL,
  auth,
  BLUEPRINT_LIMITS,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType
} from '../lib/firebase';

interface FirebaseContextValue {
  user: User | null;
  authReady: boolean;
  profileReady: boolean;
  authBusy: boolean;
  isAdmin: boolean;
  signInWithGoogle: () => Promise<User | null>;
  signOutUser: () => Promise<void>;
}

const FirebaseContext = createContext<FirebaseContextValue | null>(null);

function sanitizeDisplayName(user: User): string {
  const raw = (user.displayName || user.email?.split('@')[0] || 'Rail Date Member').trim();
  return raw.slice(0, BLUEPRINT_LIMITS.displayNameMaxLength) || 'Rail Date Member';
}

export function FirebaseProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [profileReady, setProfileReady] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);

  useEffect(() => {
    let active = true;

    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      if (!active) return;
      setUser(nextUser);
      setAuthReady(true);

      if (!nextUser || !nextUser.emailVerified) {
        setProfileReady(false);
        return;
      }

      // Ensure parent /users/{uid} root profile exists for Master Gate on datePlanItems
      const profilePath = `users/${nextUser.uid}`;
      const profileRef = doc(db, 'users', nextUser.uid);
      try {
        const snap = await getDoc(profileRef);
        if (!active) return;

        if (!snap.exists()) {
          await setDoc(profileRef, {
            uid: nextUser.uid,
            displayName: sanitizeDisplayName(nextUser),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
          });
        }
        if (active) setProfileReady(true);
      } catch (error) {
        if (active) setProfileReady(false);
        try {
          handleFirestoreError(error, OperationType.WRITE, profilePath);
        } catch {
          // Logged via handleFirestoreError; keep UI usable
        }
      }
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const signInWithGoogle = useCallback(async (): Promise<User | null> => {
    setAuthBusy(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      return result.user;
    } catch (error) {
      console.error('Google sign-in failed:', error);
      return null;
    } finally {
      setAuthBusy(false);
    }
  }, []);

  const signOutUser = useCallback(async () => {
    setAuthBusy(true);
    try {
      await signOut(auth);
      setProfileReady(false);
    } finally {
      setAuthBusy(false);
    }
  }, []);

  const isAdmin = Boolean(
    user && user.emailVerified && user.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase()
  );

  const value = useMemo<FirebaseContextValue>(
    () => ({
      user,
      authReady,
      profileReady,
      authBusy,
      isAdmin,
      signInWithGoogle,
      signOutUser
    }),
    [user, authReady, profileReady, authBusy, isAdmin, signInWithGoogle, signOutUser]
  );

  return <FirebaseContext.Provider value={value}>{children}</FirebaseContext.Provider>;
}

export function useFirebase(): FirebaseContextValue {
  const ctx = useContext(FirebaseContext);
  if (!ctx) {
    throw new Error('useFirebase must be used inside FirebaseProvider');
  }
  return ctx;
}
