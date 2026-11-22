import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api/endpoints';
import { useAuth } from '../auth/AuthContext';
import { useCart } from '../cart/CartContext';
import Icon from '../components/Icons';
import { ErrorNote } from '../components/Notice';
import { Thumb } from '../components/ProductCard';
import Stepper from '../components/Stepper';
import { errorMessage } from '../lib/errors';
import { formatMoney } from '../lib/money';
import { uuid } from '../lib/uuid';

export default function Cart() {
  const { items, count, totalCents, currency, setQty, remove, clear } = useCart();
  const { session } = useAuth();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  // Mesma chave enquanto o carrinho não muda: repetir após uma falha de rede não cria outro pedido.
  const signature = JSON.stringify(items.map((i) => [i.productId, i.quantity]));
  const keyRef = useRef({ sig: '', key: '' });
  function currentKey() {
    if (keyRef.current.sig !== signature) keyRef.current = { sig: signature, key: uuid() };
    return keyRef.current.key;
  }

  async function checkout() {
    if (!session) {
      navigate('/entrar', { state: { from: '/carrinho' } });
      return;
    }
    setBusy(true);
    setError('');
    try {
      const order = await api.placeOrder(
        items.map((i) => ({ product_id: i.productId, quantity: i.quantity })),
        currentKey(),
      );
      clear();
      navigate('/pedidos', { state: { placed: order.id } });
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }

  if (items.length === 0) {
    return (
      <section className="empty">
        <h1>O carrinho está vazio</h1>
        <p>Escolha produtos para começar a sua compra.</p>
        <Link className="btn primary" to="/loja">Ver a loja</Link>
      </section>
    );
  }

  return (
    <>
      <h1>Carrinho <span className="muted count">({count})</span></h1>
      <div className="cart">
        <ul className="cart-lines">
          {items.map((i) => (
            <li key={i.productId}>
              <div className="cart-thumb"><Thumb imageUrl={i.imageUrl} category={i.category} name={i.name} /></div>
              <div className="cl-main">
                <Link to={`/produto/${i.productId}`}>{i.name}</Link>
                <span className="muted">{formatMoney(i.priceCents, i.currency)} cada</span>
              </div>
              <Stepper value={i.quantity} max={i.stock} onChange={(n) => setQty(i.productId, n)} label={`Quantidade de ${i.name}`} />
              <strong className="cl-total">{formatMoney(i.priceCents * i.quantity, i.currency)}</strong>
              <button className="iconbtn flat" onClick={() => remove(i.productId)} aria-label={`Remover ${i.name}`}>
                <Icon name="close" size={18} />
              </button>
            </li>
          ))}
        </ul>

        <aside className="summary">
          <h2>Resumo</h2>
          <div className="sum-row"><span>Artigos</span><span>{count}</span></div>
          <div className="sum-row total"><span>Total</span><strong>{formatMoney(totalCents, currency)}</strong></div>
          <p className="muted small">O total final é confirmado pelo servidor com os preços atuais.</p>
          <ErrorNote message={error} />
          <button className="btn primary lg block" onClick={checkout} disabled={busy}>
            {busy ? 'A processar…' : session ? 'Finalizar compra' : 'Entrar para finalizar'}
          </button>
        </aside>
      </div>
    </>
  );
}
