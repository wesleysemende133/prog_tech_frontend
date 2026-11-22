import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/endpoints';
import type { Product } from '../api/types';
import { ErrorNote, OkNote } from '../components/Notice';
import { CATEGORIES } from '../lib/categories';
import { errorMessage } from '../lib/errors';
import { toCents } from '../lib/money';

export default function SellerNewProduct() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0].value);
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('1');
  const [imageUrl, setImageUrl] = useState('');
  const [error, setError] = useState('');
  const [created, setCreated] = useState<Product | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setCreated(null);
    const cents = toCents(price);
    if (Number.isNaN(cents)) {
      setError('Indique um preço válido, por exemplo 450 ou 450,50.');
      return;
    }
    setBusy(true);
    try {
      const p = await api.createProduct({
        name,
        description,
        category,
        image_url: imageUrl,
        price_cents: cents,
        stock: Math.max(0, Math.floor(Number(stock) || 0)),
      });
      setCreated(p);
      setName('');
      setDescription('');
      setPrice('');
      setImageUrl('');
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="narrow">
      <h1>Publicar produto</h1>
      <form onSubmit={submit} className="form">
        <label>
          Nome do produto
          <input value={name} onChange={(e) => setName(e.target.value)} required maxLength={120} />
        </label>
        <label>
          Descrição
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4} />
        </label>
        <label>
          Categoria
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </label>
        <div className="row">
          <label>
            Preço (MZN)
            <input inputMode="decimal" value={price} onChange={(e) => setPrice(e.target.value)} required />
          </label>
          <label>
            Stock
            <input type="number" min={0} value={stock} onChange={(e) => setStock(e.target.value)} required />
          </label>
        </div>
        <label>
          Endereço da imagem (opcional)
          <input type="url" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="https://" />
        </label>
        <ErrorNote message={error} />
        {created && (
          <OkNote>
            Produto publicado. <Link to={`/produto/${created.id}`}>Ver {created.name}</Link>
          </OkNote>
        )}
        <button className="btn primary lg" disabled={busy}>
          {busy ? 'A publicar…' : 'Publicar produto'}
        </button>
      </form>
    </section>
  );
}
