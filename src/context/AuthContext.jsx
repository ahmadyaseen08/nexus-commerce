import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { ADMIN_CREDENTIALS, STORAGE_KEYS } from '../constants';
import * as storage from '../services/storage';

const AuthContext = createContext(null);
const readAuth = () => storage.get(STORAGE_KEYS.auth, false) === true;

// Demo-only auth: a flag in localStorage. Not real security.
export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(readAuth);

  useEffect(
    () =>
      storage.subscribe((key) => {
        if (key === null || key === STORAGE_KEYS.auth) setIsAuthenticated(readAuth());
      }),
    []
  );

  const login = useCallback((username, password) => {
    const ok = username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password;
    if (ok) {
      storage.set(STORAGE_KEYS.auth, true);
      setIsAuthenticated(true);
    }
    return ok;
  }, []);

  const logout = useCallback(() => {
    storage.remove(STORAGE_KEYS.auth);
    setIsAuthenticated(false);
  }, []);

  const value = useMemo(() => ({ isAuthenticated, login, logout }), [isAuthenticated, login, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
