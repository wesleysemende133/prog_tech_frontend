import { request } from './client';
import type { NewProduct, Order, Product, ProductFilter, Role, User } from './types';

export const api = {
  register: (body: { name: string; email: string; password: string; role: Role }) =>
    request<User>('/api/v1/auth/register', { method: 'POST', body }),

  login: (email: string, password: string) =>
    request<{ token: string }>('/api/v1/auth/login', { method: 'POST', body: { email, password } }),

  listProducts: (f: ProductFilter, signal?: AbortSignal) => {
    const p = new URLSearchParams();
    if (f.q) p.set('q', f.q);
    if (f.category) p.set('category', f.category);
    if (f.limit) p.set('limit', String(f.limit));
    if (f.offset) p.set('offset', String(f.offset));
    return request<Product[]>(`/api/v1/products?${p.toString()}`, { signal });
  },

  getProduct: (id: number, signal?: AbortSignal) => request<Product>(`/api/v1/products/${id}`, { signal }),

  createProduct: (body: NewProduct) => request<Product>('/api/v1/products', { method: 'POST', body }),

  // A Idempotency-Key torna seguro repetir o pedido (duplo clique, falha de rede).
  placeOrder: (items: { product_id: number; quantity: number }[], idempotencyKey: string) =>
    request<Order>('/api/v1/orders', {
      method: 'POST',
      body: { items },
      headers: { 'Idempotency-Key': idempotencyKey },
    }),

  myOrders: (signal?: AbortSignal) => request<Order[]>('/api/v1/orders', { signal }),
};
