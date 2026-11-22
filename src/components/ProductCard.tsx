import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../api/types';
import { useCart } from '../cart/CartContext';
import { categoryLabel } from '../lib/categories';
import { formatMoney } from '../lib/money';
import Art, { artForCategory } from './Art';
import Icon from './Icons';

export function Thumb({ imageUrl, category, name, className = '' }: {
  imageUrl?: string; category?: string; name: string; className?: string;
}) {
  if (imageUrl) return <img className={`thumb ${className}`} src={imageUrl} alt={name} loading="lazy" />;
  return (
    <div className={`thumb art ${className}`}>
      <Art kind={artForCategory(category)} />
    </div>
  );
}

export function StockNote({ stock }: { stock: number }) {
  if (stock === 0) return <span className="stock out">Esgotado</span>;
  if (stock <= 5) return <span className="stock low">Restam {stock} unidades</span>;
  return <span className="stock ok">Em stock</span>;
}

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const [done, setDone] = useState(false);
  const out = product.stock === 0;

  function quickAdd() {
    add({
      productId: product.id, name: product.name, priceCents: product.price_cents, currency: product.currency,
      imageUrl: product.image_url, category: product.category, stock: product.stock,
    });
    setDone(true);
    window.setTimeout(() => setDone(false), 1600);
  }

  return (
    <article className="pcard">
      <Link to={`/produto/${product.id}`} className="pcard-link">
        <div className="pcard-tile">
          <Thumb imageUrl={product.image_url} category={product.category} name={product.name} />
          {out ? <span className="tag">Esgotado</span> : product.stock <= 5 ? <span className="tag">Restam {product.stock}</span> : null}
        </div>
        <h3>{product.name}</h3>
        <p className="pcard-cat">{categoryLabel(product.category)}</p>
      </Link>
      <div className="pcard-foot">
        <span className="price">{formatMoney(product.price_cents, product.currency)}</span>
        <button className="round" onClick={quickAdd} disabled={out} aria-label={`Adicionar ${product.name} ao carrinho`}>
          <Icon name={done ? 'check' : 'plus'} />
        </button>
      </div>
    </article>
  );
}
