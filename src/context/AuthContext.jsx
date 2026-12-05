import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  changeMyPassword,
  clearAuthToken,
  fetchCurrentAccount,
  getAuthToken,
  loginAccount,
  setAuthToken,
  signupAccount,
  updateMyProfile,
} from '../services/authApi.js';

const AuthContext = createContext(null);

/**
 * Global Authentication Provider managing User & Admin sessions across routes.
 * Persists bearer token in localStorage and hydrates fresh profile state from `/api/auth/me`.
 */
export function AuthProvider({ children }) {
  const [account, setAccount] = useState(null);
  const [token, setToken] = useState(() => getAuthToken());
  const [isLoadingAuth, setIsLoadingAuth] = useState(() => Boolean(getAuthToken()));

  const refreshSession = useCallback(async (explicitToken = getAuthToken()) => {
    if (!explicitToken) {
      setAccount(null);
      setIsLoadingAuth(false);
      return null;
    }

    setIsLoadingAuth(true);
    try {
      const res = await fetchCurrentAccount(explicitToken);
      setAccount(res.account || null);
      setToken(explicitToken);
      return res.account || null;
    } catch {
      clearAuthToken();
      setToken(null);
      setAccount(null);
      return null;
    } finally {
      setIsLoadingAuth(false);
    }
  }, []);

  useEffect(() => {
    refreshSession();
  }, [refreshSession]);

  const signup = useCallback(async (payload) => {
    const res = await signupAccount(payload);
    setAuthToken(res.token);
    setToken(res.token);
    setAccount(res.account);
    return res;
  }, []);

  const login = useCallback(async (payload) => {
    const res = await loginAccount(payload);
    setAuthToken(res.token);
    setToken(res.token);
    setAccount(res.account);
    return res;
  }, []);

  const logout = useCallback(() => {
    clearAuthToken();
    setToken(null);
    setAccount(null);
  }, []);

  const adoptSession = useCallback((nextToken, nextAccount) => {
    setAuthToken(nextToken);
    setToken(nextToken);
    setAccount(nextAccount);
  }, []);

  const saveProfile = useCallback(
    async (profilePayload) => {
      const res = await updateMyProfile(profilePayload, token);
      setAccount(res.account);
      return res;
    },
    [token]
  );

  const changePassword = useCallback(
    async (passwordPayload) => {
      return changeMyPassword(passwordPayload, token);
    },
    [token]
  );

  const value = useMemo(
    () => ({
      account,
      token,
      isLoadingAuth,
      isAuthenticated: Boolean(account && token),
      isAdmin: account?.role === 'admin',
      isUser: account?.role === 'user',
      signup,
      login,
      logout,
      adoptSession,
      saveProfile,
      changePassword,
      refreshSession,
    }),
    [
      account,
      token,
      isLoadingAuth,
      signup,
      login,
      logout,
      adoptSession,
      saveProfile,
      changePassword,
      refreshSession,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/**
 * Convenience hook for reading authentication state and session actions.
 */
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an <AuthProvider>.');
  }
  return ctx;
}
