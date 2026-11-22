import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api/endpoints';
import type { Product } from '../api/types';
import { useCart } from '../cart/CartContext';
import { ErrorNote, OkNote } from '../components/Notice';
import { StockNote, Thumb } from '../components/ProductCard';
import Stepper from '../components/Stepper';
import { categoryLabel } from '../lib/categories';
import { errorMessage } from '../lib/errors';
import { formatMoney } from '../lib/money';

export default function ProductDetail() {
  const { id } = useParams();
  const { add } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState('');
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const ctrl = new AbortController();
    setProduct(null);
    setError('');
    setAdded(false);
    setQty(1);
    api
      .getProduct(Number(id), ctrl.signal)
      .then(setProduct)
      .catch((e) => {
        if (!ctrl.signal.aborted) setError(errorMessage(e));
      });
    return () => ctrl.abort();
  }, [id]);

  if (error) {
    return (
      <section className="narrow">
        <ErrorNote message={error} />
        <Link to="/loja">Voltar à loja</Link>
      </section>
    );
  }
  if (!product) return <p className="muted">A carregar…</p>;

  const soldOut = product.stock === 0;

  function addToCart() {
    if (!product) return;
    add(
      {
        productId: product.id, name: product.name, priceCents: product.price_cents, currency: product.currency,
        imageUrl: product.image_url, category: product.category, stock: product.stock,
      },
      qty,
    );
    setAdded(true);
  }

  return (
    <>
      <nav className="crumbs" aria-label="Localização">
        <Link to="/loja">Loja</Link>
        <span>/</span>
        <Link to={`/loja?category=${product.category}`}>{categoryLabel(product.category)}</Link>
        <span>/</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <article className="detail">
        <div className="detail-tile">
          <Thumb imageUrl={product.image_url} category={product.category} name={product.name} />
        </div>
        <div className="detail-info">
          <h1>{product.name}</h1>
          <p className="detail-price">{formatMoney(product.price_cents, product.currency)}</p>
          <StockNote stock={product.stock} />
          {product.description && <p className="desc">{product.description}</p>}

          <div className="buy">
            <Stepper value={qty} max={Math.max(product.stock, 1)} onChange={setQty} label="Quantidade" />
            <button className="btn primary lg" onClick={addToCart} disabled={soldOut}>
              {soldOut ? 'Esgotado' : 'Adicionar ao carrinho'}
            </button>
          </div>
          {added && (
            <OkNote>
              Adicionado ao carrinho. <Link to="/carrinho">Ver carrinho</Link>
            </OkNote>
          )}
        </div>
      </article>
    </>
  );
}
