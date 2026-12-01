import React, { useEffect, useState } from 'react';
import { api } from '../api/client';
import { DeliveryView } from '../api/types';
import { useNotification } from '../context/NotificationContext';
import { formatMoney } from '../utils/money';
import { formatDate, getApiErrorMessage, getDeliveryStatusLabel } from '../utils/formatters';

export const DeliveryPanel: React.FC = () => {
  const [deliveries, setDeliveries] = useState<DeliveryView[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const { notify } = useNotification();

  const loadDeliveries = async () => {
    try {
      const response = await api.get<DeliveryView[]>('/api/delivery');
      setDeliveries(response.data);
    } catch (err) {
      notify(getApiErrorMessage(err, 'Erro ao carregar a lista de entregas.'), 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDeliveries();
  }, []);

  const handleStatusChange = async (deliveryId: number, newStatus: string) => {
    try {
      await api.patch(`/api/delivery/${deliveryId}/status`, { newStatus });
      notify(`Estado da entrega #${deliveryId} atualizado!`, 'success');
      loadDeliveries();
    } catch (err) {
      notify(getApiErrorMessage(err, 'Não foi possível atualizar o estado.'), 'error');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64 text-slate-500 text-sm">
        A carregar entregas...
      </div>
    );
  }

  return (
    <div>
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Painel de Entregas Geolocalizadas</h1>
          <p className="text-sm text-slate-600">Gerir rotas, coordenadas e estados de despacho.</p>
        </div>
        <button
          onClick={loadDeliveries}
          className="bg-slate-900 text-white px-4 py-2 rounded text-xs font-semibold hover:bg-slate-800 transition"
        >
          Atualizar Lista
        </button>
      </header>

      {deliveries.length === 0 ? (
        <div className="bg-white p-8 rounded-lg border border-slate-200 text-center text-slate-500 text-sm">
          Nenhuma entrega registada no momento.
        </div>
      ) : (
        <div className="grid gap-4">
          {deliveries.map((delivery) => {
            const statusInfo = getDeliveryStatusLabel(delivery.status);
            const hasCoords = delivery.deliveryLatitude != null && delivery.deliveryLongitude != null;

            return (
              <div
                key={delivery.id}
                className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-slate-900">
                      Entrega #{delivery.id} (Pedido #{delivery.orderId})
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${statusInfo.badgeClass}`}>
                      {statusInfo.label}
                    </span>
                  </div>

                  <p className="text-sm text-slate-700">
                    <strong>Destino:</strong> {delivery.deliveryAddress}
                  </p>

                  {hasCoords && (
                    <p className="text-xs text-slate-500">
                      Coordenadas: {delivery.deliveryLatitude?.toFixed(5)}, {delivery.deliveryLongitude?.toFixed(5)}{' '}
                      <a
                        href={`https://www.google.com/maps?q=${delivery.deliveryLatitude},${delivery.deliveryLongitude}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-emerald-600 hover:underline font-medium ml-1"
                      >
                        Abrir no Mapa ↗
                      </a>
                    </p>
                  )}

                  <p className="text-xs text-slate-400">
                    Criada em: {formatDate(delivery.createdAt)} • Taxa:{' '}
                    <strong className="text-slate-700">{formatMoney(delivery.shippingFeeCents)}</strong>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {delivery.status === 'PREPARING' && (
                    <button
                      onClick={() => handleStatusChange(delivery.id, 'IN_TRANSIT')}
                      className="bg-blue-600 hover:bg-blue-500 text-white px-3 py-2 rounded text-xs font-semibold transition"
                    >
                      Iniciar Rota
                    </button>
                  )}

                  {delivery.status === 'IN_TRANSIT' && (
                    <button
                      onClick={() => handleStatusChange(delivery.id, 'DELIVERED')}
                      className="bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-2 rounded text-xs font-semibold transition"
                    >
                      Marcar como Entregue
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};