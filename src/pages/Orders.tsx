import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { api } from '../api/endpoints';
import type { Order } from '../api/types';
import { ErrorNote, OkNote } from '../components/Notice';
import { errorMessage } from '../lib/errors';
import { formatMoney } from '../lib/money';

const STATUS: Record<string, string> = {
  pending: 'Aguarda pagamento',
  paid: 'Pago',
  shipped: 'Enviado',
  delivered: 'Entregue',
  cancelled: 'Cancelado',
};

export default function Orders() {
  const placed = (useLocation().state as { placed?: number } | null)?.placed;
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const ctrl = new AbortController();
    api
      .myOrders(ctrl.signal)
      .then(setOrders)
      .catch((e) => {
        if (!ctrl.signal.aborted) setError(errorMessage(e));
      });
    return () => ctrl.abort();
  }, []);

  return (
    <section className="narrow wide">
      <h1>Os meus pedidos</h1>
      {placed && <OkNote>Pedido #{placed} criado. O próximo passo é o pagamento.</OkNote>}
      <ErrorNote message={error} />

      {!orders && !error && <p className="muted">A carregar…</p>}
      {orders && orders.length === 0 && (
        <div className="empty">
          <p>Ainda não fez nenhum pedido.</p>
          <Link className="btn primary" to="/loja">
            Ver produtos
          </Link>
        </div>
      )}
      {orders && orders.length > 0 && (
        <ul className="lines">
          {orders.map((o) => (
            <li key={o.id}>
              <div className="line-main">
                <strong>Pedido #{o.id}</strong>
                <span className="muted">{new Date(o.created_at).toLocaleDateString('pt-MZ')}</span>
              </div>
              <span className={`status ${o.status}`}>{STATUS[o.status] ?? o.status}</span>
              <strong>{formatMoney(o.total_cents, o.currency)}</strong>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
