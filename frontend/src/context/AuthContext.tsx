import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { api, ApiError, tokenStore, type User } from '../lib/api';

type Status = 'loading' | 'ready' | 'offline';

interface AuthContextType {
  user: User | null;
  status: Status;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  retry: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [status, setStatus] = useState<Status>('loading');

  // After a refresh, the saved token is used to fetch the user again.
  const restore = useCallback(async () => {
    if (!tokenStore.get()) return setStatus('ready');
    setStatus('loading');
    try {
      setUser((await api.me()).user);
      setStatus('ready');
    } catch (err) {
      // Only a refused token signs the person out. A server that is down doesn't.
      if (err instanceof ApiError && err.status === 401) {
        tokenStore.clear();
        setStatus('ready');
      } else {
        setStatus('offline');
      }
    }
  }, []);

  useEffect(() => {
    restore();
  }, [restore]);

  const login = async (email: string, password: string) => {
    const session = await api.login(email, password);
    tokenStore.set(session.token);
    setUser(session.user);
  };

  const signup = async (name: string, email: string, password: string) => {
    const session = await api.signup(name, email, password);
    tokenStore.set(session.token);
    setUser(session.user);
  };

  const logout = () => {
    tokenStore.clear();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, status, login, signup, logout, retry: restore }}>
      {children}
    </AuthContext.Provider>
  );
}
