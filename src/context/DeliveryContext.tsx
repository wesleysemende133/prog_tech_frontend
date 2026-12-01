import React, { createContext, useContext, useState, ReactNode } from 'react';
import { api } from '../api/client';
import { FeeEstimateCommand, FeeEstimateResult } from '../api/types';

interface DeliveryLocation {
  deliveryAddress: string;
  pickupLatitude?: number;
  pickupLongitude?: number;
  deliveryLatitude?: number;
  deliveryLongitude?: number;
}

interface DeliveryContextType {
  location: DeliveryLocation;
  estimate: FeeEstimateResult | null;
  estimating: boolean;
  error: string | null;
  updateLocation: (newLocation: Partial<DeliveryLocation>) => void;
  calculateDeliveryFee: (overrideLocation?: Partial<DeliveryLocation>) => Promise<FeeEstimateResult | null>;
  resetDelivery: () => void;
}

// Coordenadas padrão da loja (ex: Centro de Maputo)
const DEFAULT_PICKUP = {
  pickupLatitude: -25.9692,
  pickupLongitude: 32.5732,
};

const INITIAL_LOCATION: DeliveryLocation = {
  deliveryAddress: '',
  ...DEFAULT_PICKUP,
};

const DeliveryContext = createContext<DeliveryContextType | undefined>(undefined);

export const DeliveryProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [location, setLocation] = useState<DeliveryLocation>(INITIAL_LOCATION);
  const [estimate, setEstimate] = useState<FeeEstimateResult | null>(null);
  const [estimating, setEstimating] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const updateLocation = (newLocation: Partial<DeliveryLocation>) => {
    setLocation((prev) => ({ ...prev, ...newLocation }));
  };

  const calculateDeliveryFee = async (
    overrideLocation?: Partial<DeliveryLocation>
  ): Promise<FeeEstimateResult | null> => {
    const target = { ...location, ...overrideLocation };
    setEstimating(true);
    setError(null);

    try {
      const payload: FeeEstimateCommand = {
        pickupLatitude: target.pickupLatitude,
        pickupLongitude: target.pickupLongitude,
        deliveryLatitude: target.deliveryLatitude,
        deliveryLongitude: target.deliveryLongitude,
        deliveryAddress: target.deliveryAddress || undefined,
      };

      const response = await api.post<FeeEstimateResult>('/api/delivery/fee-estimate', payload);
      setEstimate(response.data);
      if (overrideLocation) {
        setLocation(target);
      }
      return response.data;
    } catch (err) {
      setError('Não foi possível calcular a taxa de entrega.');
      return null;
    } finally {
      setEstimating(false);
    }
  };

  const resetDelivery = () => {
    setLocation(INITIAL_LOCATION);
    setEstimate(null);
    setError(null);
  };

  return (
    <DeliveryContext.Provider
      value={{
        location,
        estimate,
        estimating,
        error,
        updateLocation,
        calculateDeliveryFee,
        resetDelivery,
      }}
    >
      {children}
    </DeliveryContext.Provider>
  );
};

export const useDelivery = (): DeliveryContextType => {
  const context = useContext(DeliveryContext);
  if (!context) {
    throw new Error('useDelivery deve ser usado dentro de um DeliveryProvider');
  }
  return context;
};