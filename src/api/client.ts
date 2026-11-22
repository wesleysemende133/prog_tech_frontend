import { tokenStore } from '../auth/tokenStore';

const BASE: string = import.meta.env.VITE_API_URL ?? '';

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public retryAfter?: number,
  ) {
    super(message);
  }
}

interface Options {
  method?: string;
  body?: unknown;
  headers?: Record<string, string>;
  signal?: AbortSignal;
}

export async function request<T>(path: string, opts: Options = {}): Promise<T> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json', ...opts.headers };
  const token = tokenStore.get();
  if (token) headers.Authorization = `Bearer ${token}`;

  let res: Response;
  try {
    res = await fetch(BASE + path, {
      method: opts.method ?? 'GET',
      headers,
      body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined,
      signal: opts.signal,
    });
  } catch (e) {
    if (e instanceof DOMException && e.name === 'AbortError') throw e;
    throw new ApiError(0, 'Sem ligação ao servidor. Verifique a sua internet e tente de novo.');
  }

  if (!res.ok) {
    const retryAfter = Number(res.headers.get('Retry-After')) || undefined;
    let msg = '';
    try {
      msg = ((await res.json()) as { error?: string }).error ?? '';
    } catch {
      /* resposta sem JSON */
    }
    if (res.status === 401 && token) window.dispatchEvent(new Event('loja:unauthorized'));
    if (res.status === 429) msg = `Demasiados pedidos. Tente de novo em ${retryAfter ?? 5} segundos.`;
    if (res.status === 503 && !msg) msg = 'O sistema está ocupado. Tente de novo dentro de instantes.';
    throw new ApiError(res.status, msg || `Erro ${res.status}`, retryAfter);
  }
  return (await res.json()) as T;
}
