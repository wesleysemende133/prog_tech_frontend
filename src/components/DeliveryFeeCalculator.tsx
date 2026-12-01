import React, { useState } from 'react';
import { useDelivery } from '../context/DeliveryContext';
import { useNotification } from '../context/NotificationContext';
import { getCurrentPosition } from '../utils/geo';
import { formatMoney } from '../utils/money';

export const DeliveryFeeCalculator: React.FC = () => {
  const { location, estimate, estimating, updateLocation, calculateDeliveryFee } = useDelivery();
  const { notify } = useNotification();
  const [addressInput, setAddressInput] = useState(location.deliveryAddress);

  const handleEstimateWithAddress = async () => {
    if (!addressInput.trim()) {
      notify('Por favor, introduza a morada de entrega.', 'error');
      return;
    }
    await calculateDeliveryFee({ deliveryAddress: addressInput });
    notify('Taxa de entrega calculada com sucesso!', 'success');
  };

  const handleUseGps = async () => {
    try {
      notify('A obter a sua localização GPS...', 'info');
      const pos = await getCurrentPosition();
      await calculateDeliveryFee({
        deliveryLatitude: pos.latitude,
        deliveryLongitude: pos.longitude,
        deliveryAddress: 'Localização GPS Atual',
      });
      setAddressInput('Localização GPS Atual');
      notify('Localização GPS aplicada com sucesso!', 'success');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Erro ao obter GPS';
      notify(message, 'error');
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
      <h3 className="font-bold text-slate-800 text-base mb-4">Morada e Taxa de Entrega</h3>

      <div className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Morada de Destino</label>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Ex: Av. Julius Nyerere, Maputo"
              value={addressInput}
              onChange={(e) => setAddressInput(e.target.value)}
              className="flex-1 p-2 border border-slate-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <button
              onClick={handleEstimateWithAddress}
              disabled={estimating}
              className="bg-slate-900 text-white px-4 py-2 rounded text-xs font-semibold hover:bg-slate-800 transition"
            >
              {estimating ? 'A calcular...' : 'Calcular'}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <span className="text-xs text-slate-500">Ou use a geolocalização do dispositivo:</span>
          <button
            onClick={handleUseGps}
            type="button"
            className="text-xs font-semibold text-emerald-600 hover:underline"
          >
            Usar GPS Atual
          </button>
        </div>

        {estimate && (
          <div className="mt-4 p-4 bg-emerald-50 border border-emerald-200 rounded-md text-sm space-y-1">
            <div className="flex justify-between text-slate-700">
              <span>Distância estimada:</span>
              <strong className="text-slate-900">{estimate.distanceKm.toFixed(2)} km</strong>
            </div>
            <div className="flex justify-between text-slate-700">
              <span>Taxa de Entrega:</span>
              <strong className="text-emerald-700">{formatMoney(estimate.feeCents)}</strong>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};