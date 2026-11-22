export type Role = 'customer' | 'seller' | 'admin';

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
  created_at: string;
}

export interface Product {
  id: number;
  seller_id: number;
  name: string;
  description: string;
  category: string;
  image_url: string;
  price_cents: number;
  currency: string;
  stock: number;
  created_at: string;
}

export interface NewProduct {
  name: string;
  description: string;
  category: string;
  image_url: string;
  price_cents: number;
  stock: number;
}

export interface OrderItem {
  product_id: number;
  quantity: number;
  unit_price_cents: number;
}

export interface Order {
  id: number;
  status: string;
  total_cents: number;
  currency: string;
  items: OrderItem[];
  created_at: string;
}

export interface ProductFilter {
  q?: string;
  category?: string;
  limit?: number;
  offset?: number;
}
