import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useDelivery } from '../context/DeliveryContext';
import { useNotification } from '../context/NotificationContext';
import { DeliveryFeeCalculator } from '../components/DeliveryFeeCalculator';
import { formatMoney } from '../utils/money';
import { getApiErrorMessage } from '../utils/formatters';

export const Cart: React.FC = () => {
  const { items, updateQuantity, removeFromCart, clearCart, totalAmountCents } = useCart();
  const { location, estimate, resetDelivery } = useDelivery();
  const { isAuthenticated } = useAuth();
  const { notify } = useNotification();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const shippingFeeCents = estimate?.feeCents ?? 0;
  const grandTotalCents = totalAmountCents + shippingFeeCents;

  const handleCheckout = async () => {
    if (!isAuthenticated) {
      notify('Inicie sessão para concluir o seu pedido.', 'info');
      navigate('/login');
      return;
    }

    if (!location.deliveryAddress.trim()) {
      notify('Calcule a taxa e informe a morada de entrega antes de finalizar.', 'error');
      return;
    }

    setSubmitting(true);
    try {
      await api.post('/api/checkout', {
        items: items.map((item) => ({
          productId: item.product.id,
          quantity: item.quantity,
        })),
        deliveryAddress: location.deliveryAddress,
        pickupLatitude: location.pickupLatitude,
        pickupLongitude: location.pickupLongitude,
        deliveryLatitude: location.deliveryLatitude,
        deliveryLongitude: location.deliveryLongitude,
      });

      clearCart();
      resetDelivery();
      notify('Pedido realizado com sucesso!', 'success');
      navigate('/');
    } catch (err) {
      notify(getApiErrorMessage(err, 'Erro ao processar o checkout.'), 'error');
    } finally {
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="bg-white p-10 rounded-lg border border-slate-200 text-center max-w-lg mx-auto">
        <h2 className="text-lg font-bold text-slate-800 mb-2">O seu carrinho está vazio</h2>
        <p className="text-sm text-slate-500 mb-6">Explore o catálogo para adicionar produtos.</p>
        <Link
          to="/"
          className="inline-block bg-slate-900 text-white px-5 py-2.5 rounded text-xs font-semibold hover:bg-slate-800 transition"
        >
          Ver Catálogo
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Lista de Artigos */}
      <div className="lg:col-span-2 space-y-4">
        <h1 className="text-2xl font-bold text-slate-900 mb-4">O Seu Carrinho</h1>

        {items.map(({ product, quantity }) => (
          <div
            key={product.id}
            className="bg-white p-4 rounded-lg border border-slate-200 flex items-center justify-between gap-4"
          >
            <div>
              <h3 className="font-bold text-slate-800 text-sm">{product.name}</h3>
              <p className="text-xs text-slate-500">{formatMoney(product.priceCents)} / unidade</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center border border-slate-300 rounded">
                <button
                  onClick={() => updateQuantity(product.id, quantity - 1)}
                  className="px-2.5 py-1 text-slate-600 hover:bg-slate-100 text-xs font-bold"
                >
                  -
                </button>
                <span className="px-3 text-xs font-semibold">{quantity}</span>
                <button
                  onClick={() => updateQuantity(product.id, quantity + 1)}
                  disabled={quantity >= product.stock}
                  className="px-2.5 py-1 text-slate-600 hover:bg-slate-100 text-xs font-bold disabled:opacity-40"
                >
                  +
                </button>
              </div>

              <span className="font-bold text-slate-900 text-sm w-28 text-right">
                {formatMoney(product.priceCents * quantity)}
              </span>

              <button
                onClick={() => removeFromCart(product.id)}
                className="text-xs text-red-600 hover:underline ml-2"
              >
                Remover
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Estimativa de Entrega & Resumo */}
      <div className="space-y-6">
        <DeliveryFeeCalculator />

        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm space-y-3">
          <h3 className="font-bold text-slate-800 text-base border-b border-slate-100 pb-3">
            Resumo do Pedido
          </h3>

          <div className="flex justify-between text-sm text-slate-600">
            <span>Subtotal dos Produtos</span>
            <span>{formatMoney(totalAmountCents)}</span>
          </div>

          <div className="flex justify-between text-sm text-slate-600">
            <span>Taxa de Entrega</span>
            <span>{estimate ? formatMoney(shippingFeeCents) : 'Por calcular'}</span>
          </div>

          <div className="flex justify-between text-base font-bold text-slate-900 pt-3 border-t border-slate-200">
            <span>Total a Pagar</span>
            <span className="text-emerald-600">{formatMoney(grandTotalCents)}</span>
          </div>

          <button
            onClick={handleCheckout}
            disabled={submitting}
            className="w-full mt-4 bg-emerald-600 hover:bg-emerald-500 text-white py-3 rounded-lg text-sm font-bold transition disabled:opacity-50"
          >
            {submitting ? 'A processar pedido...' : 'Finalizar Compra'}
          </button>
        </div>
      </div>
    </div>
  );
};