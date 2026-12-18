import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth } from '../firebase/config';
import { checkAdminAuthorization, fetchMemberProfile } from '../services/databaseService';
import type { MemberProfile } from '../types';

interface AuthContextValue {
  authReady: boolean;
  user: User | null;
  profile: MemberProfile | null;
  isAdmin: boolean;
  profileLoading: boolean;
  refreshAuthData: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<MemberProfile | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [profileLoading, setProfileLoading] = useState(false);

  const loadUserDetails = useCallback(async (currentUser: User | null) => {
    if (!currentUser) {
      setProfile(null);
      setIsAdmin(false);
      setProfileLoading(false);
      return;
    }

    setProfileLoading(true);
    try {
      const [memberProfile, adminFlag] = await Promise.all([
        fetchMemberProfile(currentUser.uid).catch(() => null),
        checkAdminAuthorization(
          currentUser.uid,
          currentUser.email,
          currentUser.emailVerified
        ).catch(() => false),
      ]);
      setProfile(memberProfile);
      setIsAdmin(adminFlag);
    } finally {
      setProfileLoading(false);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      await loadUserDetails(nextUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, [loadUserDetails]);

  const refreshAuthData = useCallback(async () => {
    if (auth.currentUser) {
      await auth.currentUser.reload().catch(() => {});
      setUser(auth.currentUser);
      await loadUserDetails(auth.currentUser);
    }
  }, [loadUserDetails]);

  return (
    <AuthContext.Provider
      value={{
        authReady,
        user,
        profile,
        isAdmin,
        profileLoading,
        refreshAuthData,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
