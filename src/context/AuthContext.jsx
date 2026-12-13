import { createContext, useCallback, useMemo, useState } from 'react';
import { SESSION_STORAGE_KEY } from '../utils/constants';
export const AuthContext = createContext(null);
function readSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_STORAGE_KEY));
  } catch (_) {
    return null;
  }
}
export function AuthProvider({
  children
}) {
  const [session, setSession] = useState(readSession);
  const signIn = useCallback(value => {
    setSession(value);
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(value));
  }, []);
  const signOut = useCallback(() => {
    setSession(null);
    localStorage.removeItem(SESSION_STORAGE_KEY);
  }, []);
  const value = useMemo(() => ({
    session,
    user: session?.user || null,
    token: session?.accessToken || null,
    signIn,
    signOut
  }), [session, signIn, signOut]);
  return <AuthContext.Provider value={value}>
    {children}
  </AuthContext.Provider>;
}

