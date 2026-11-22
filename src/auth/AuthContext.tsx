import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { api } from '../api/endpoints';
import type { Role } from '../api/types';
import { tokenStore } from './tokenStore';

interface Session {
  userId: number;
  role: Role;
}

interface AuthState {
  session: Session | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, role: Role) => Promise<void>;
  logout: () => void;
}

const Ctx = createContext<AuthState | null>(null);

// Só para mostrar/esconder opções na interface. A segurança real é feita pelo backend.
function decode(token: string): Session | null {
  try {
    const payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const json = JSON.parse(atob(payload)) as { uid: number; role: Role; exp: number };
    if (json.exp * 1000 < Date.now()) return null;
    return { userId: json.uid, role: json.role };
  } catch {
    return null;
  }
}

function initial(): Session | null {
  const t = tokenStore.get();
  const s = t ? decode(t) : null;
  if (t && !s) tokenStore.clear();
  return s;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(initial);

  const logout = useCallback(() => {
    tokenStore.clear();
    setSession(null);
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const { token } = await api.login(email, password);
    const s = decode(token);
    if (!s) throw new Error('Token inválido recebido do servidor.');
    tokenStore.set(token);
    setSession(s);
  }, []);

  const register = useCallback(
    async (name: string, email: string, password: string, role: Role) => {
      await api.register({ name, email, password, role });
      await login(email, password);
    },
    [login],
  );

  // O cliente HTTP emite este evento quando o servidor responde 401 (token expirado).
  useEffect(() => {
    window.addEventListener('loja:unauthorized', logout);
    return () => window.removeEventListener('loja:unauthorized', logout);
  }, [logout]);

  const value = useMemo(() => ({ session, login, register, logout }), [session, login, register, logout]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth(): AuthState {
  const v = useContext(Ctx);
  if (!v) throw new Error('useAuth fora de AuthProvider');
  return v;
}
