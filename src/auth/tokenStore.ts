const KEY = 'loja.token';

// Nota de segurança: localStorage fica exposto a XSS. Em produção, prefira um cookie
// httpOnly emitido pelo backend.
export const tokenStore = {
  get: (): string | null => localStorage.getItem(KEY),
  set: (t: string) => localStorage.setItem(KEY, t),
  clear: () => localStorage.removeItem(KEY),
};
