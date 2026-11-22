import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../api/endpoints';
import type { Product } from '../api/types';
import { ErrorNote } from '../components/Notice';
import ProductCard from '../components/ProductCard';
import { CATEGORIES } from '../lib/categories';
import { errorMessage } from '../lib/errors';

const PAGE = 20;

export default function Home() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const category = params.get('category') ?? '';

  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const ctrl = new AbortController();
    setLoading(true);
    setError('');
    api
      .listProducts({ q, category, limit: PAGE, offset: 0 }, ctrl.signal)
      .then((list) => {
        setItems(list);
        setHasMore(list.length === PAGE);
      })
      .catch((e) => {
        if (!ctrl.signal.aborted) setError(errorMessage(e));
      })
      .finally(() => {
        if (!ctrl.signal.aborted) setLoading(false);
      });
    return () => ctrl.abort();
  }, [q, category]);

  async function loadMore() {
    setLoadingMore(true);
    try {
      const list = await api.listProducts({ q, category, limit: PAGE, offset: items.length });
      setItems((prev) => [...prev, ...list]);
      setHasMore(list.length === PAGE);
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setLoadingMore(false);
    }
  }

  function pickCategory(value: string) {
    const next = new URLSearchParams(params);
    if (value && value !== category) next.set('category', value);
    else next.delete('category');
    setParams(next);
  }

  return (
    <section>
      <div className="page-head">
        <h1>Loja</h1>
        <p className="muted">Telemóveis, acessórios, áudio, computadores e relógios inteligentes.</p>
      </div>
      <div className="chips" role="group" aria-label="Categorias">
        <button className={`chip${category ? '' : ' active'}`} aria-pressed={!category} onClick={() => pickCategory('')}>
          Tudo
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.value}
            className={`chip${category === c.value ? ' active' : ''}`}
            aria-pressed={category === c.value}
            onClick={() => pickCategory(c.value)}
          >
            {c.label}
          </button>
        ))}
      </div>

      {q && <p className="muted">Resultados para “{q}”</p>}
      <ErrorNote message={error} />

      {loading ? (
        <p className="muted">A carregar produtos…</p>
      ) : items.length === 0 && !error ? (
        <div className="empty">
          <h2>Nenhum produto encontrado</h2>
          <p>Experimente outra pesquisa ou retire o filtro de categoria.</p>
        </div>
      ) : (
        <div className="pgrid">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}

      {hasMore && !loading && (
        <div className="center">
          <button className="btn line" onClick={loadMore} disabled={loadingMore}>
            {loadingMore ? 'A carregar…' : 'Mostrar mais produtos'}
          </button>
        </div>
      )}
    </section>
  );
}
