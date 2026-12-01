export interface User {
  id: number;
  name: string;
  email: string;
  role: 'CUSTOMER' | 'SELLER' | 'DELIVERY' | 'ADMIN';
}

export interface AuthResponse {
  token: string;
  type: string;
  username: string;
  roles: string[];
}

export interface Product {
  id: number;
  name: string;
  description: string;
  priceCents: number;
  stock: number;
  category?: string;
  imageUrl?: string;
}

export interface FeeEstimateCommand {
  pickupLatitude?: number;
  pickupLongitude?: number;
  deliveryLatitude?: number;
  deliveryLongitude?: number;
  deliveryAddress?: string;
}

export interface FeeEstimateResult {
  feeCents: number;
  currency: string;
  distanceKm: number;
}

export interface DeliveryView {
  id: number;
  orderId: number;
  deliveryAddress: string;
  pickupLatitude?: number;
  pickupLongitude?: number;
  deliveryLatitude?: number;
  deliveryLongitude?: number;
  shippingFeeCents: number;
  status: string;
  createdAt: string;
}