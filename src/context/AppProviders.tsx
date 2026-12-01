import React, { ReactNode } from 'react';
import { AuthProvider } from './AuthContext';
import { CartProvider } from './CartContext';
import { DeliveryProvider } from './DeliveryContext';
import { NotificationProvider } from './NotificationContext';

export const AppProviders: React.FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <NotificationProvider>
      <AuthProvider>
        <CartProvider>
          <DeliveryProvider>{children}</DeliveryProvider>
        </CartProvider>
      </AuthProvider>
    </NotificationProvider>
  );
};