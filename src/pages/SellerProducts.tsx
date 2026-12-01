import React, { useEffect, useState } from 'react';
import { api } from '../api/client';
import { Product } from '../api/types';
import { useNotification } from '../context/NotificationContext';
import { getApiErrorMessage } from '../utils/formatters';

export const SellerProducts: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { notify } = useNotification();

  // Estado do formulário de novo produto
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('tech');
  const [stock, setStock] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchSellerProducts = async () => {
    try {
      const res = await api.get<Product[]>('/api/products');
      setProducts(res.data);
    } catch (err) {
      notify(getApiErrorMessage(err, 'Erro ao carregar os teus produtos.'), 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSellerProducts();
  }, []);

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price || !stock) {
      notify('Por favor, preenche os campos obrigatórios.', 'error');
      return;
    }

    setSubmitting(true);
    try {
      await api.post('/api/products', {
        name,
        description,
        price: parseFloat(price),
        category,
        stock: parseInt(stock, 10),
        imageUrl: imageUrl || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop',
      });
      notify('Produto criado com sucesso!', 'success');
      setIsModalOpen(false);
      setName('');
      setDescription('');
      setPrice('');
      setStock('');
      setImageUrl('');
      fetchSellerProducts();
    } catch (err) {
      notify(getApiErrorMessage(err, 'Erro ao criar o produto.'), 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Cabeçalho */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-stone-200 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-stone-900 tracking-tight">Gerir Produtos</h1>
          <p className="text-xs text-stone-500 mt-1">
            Adiciona e monitoriza os produtos da tua loja na ProgTech Store.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-orange-600 hover:bg-orange-700 text-white font-semibold px-4 py-2.5 rounded-lg text-xs transition-colors shadow-xs"
        >
          + Adicionar Novo Produto
        </button>
      </div>

      {/* Lista de Produtos */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white rounded-lg h-48 animate-pulse border border-stone-200/60" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-lg border border-stone-200 shadow-xs">
          <p className="text-stone-700 font-semibold text-sm">Ainda não tens produtos registados.</p>
          <p className="text-xs text-stone-400 mt-1">Clica em "Adicionar Novo Produto" para começar.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => {
            // Compatibilidade com propriedades alternativas na interface Product
            const productPrice = (p as any).price ?? (p as any).unitPrice ?? (p as any).basePrice ?? 0;
            const productStock = (p as any).stock ?? (p as any).quantity ?? 0;

            return (
              <div key={p.id} className="bg-white border border-stone-200 rounded-lg p-5 flex flex-col justify-between shadow-2xs">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-stone-100 text-stone-700 px-2 py-0.5 rounded">
                      {p.category || 'Tech'}
                    </span>
                    <span className="text-xs font-bold text-orange-600">
                      {Number(productPrice).toLocaleString()} MT
                    </span>
                  </div>
                  <h3 className="font-bold text-stone-900 text-sm line-clamp-1">{p.name}</h3>
                  <p className="text-xs text-stone-500 line-clamp-2">{p.description || 'Sem descrição.'}</p>
                </div>
                <div className="mt-4 pt-4 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
                  <span>Stock: <strong className="text-stone-900">{productStock}</strong></span>
                  <span className="text-[11px] text-stone-400">ID: {p.id}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal para Adicionar Produto */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/50 backdrop-blur-xs p-4">
          <div className="bg-white rounded-xl border border-stone-200 shadow-xl max-w-lg w-full p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-stone-200 pb-4">
              <h2 className="text-lg font-bold text-stone-900">Novo Produto</h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-stone-400 hover:text-stone-600 font-bold text-sm"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateProduct} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Nome do Produto</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: iPhone 15 Pro Max"
                  required
                  className="w-full px-3.5 py-2 text-xs rounded-lg bg-stone-50 border border-stone-200 text-stone-900 focus:outline-none focus:ring-2 focus:ring-orange-500/40"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Preço (MT)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="75000"
                    required
                    className="w-full px-3.5 py-2 text-xs rounded-lg bg-stone-50 border border-stone-200 text-stone-900 focus:outline-none focus:ring-2 focus:ring-orange-500/40"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Stock</label>
                  <input
                    type="number"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    placeholder="10"
                    required
                    className="w-full px-3.5 py-2 text-xs rounded-lg bg-stone-50 border border-stone-200 text-stone-900 focus:outline-none focus:ring-2 focus:ring-orange-500/40"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Categoria</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs rounded-lg bg-stone-50 border border-stone-200 text-stone-900 focus:outline-none focus:ring-2 focus:ring-orange-500/40 cursor-pointer"
                  >
                    <option value="tech">Tech</option>
                    <option value="fashion">Moda</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">URL da Imagem</label>
                  <input
                    type="url"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full px-3.5 py-2 text-xs rounded-lg bg-stone-50 border border-stone-200 text-stone-900 focus:outline-none focus:ring-2 focus:ring-orange-500/40"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Descrição</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  placeholder="Descreve as caraterísticas principais do produto..."
                  className="w-full px-3.5 py-2 text-xs rounded-lg bg-stone-50 border border-stone-200 text-stone-900 focus:outline-none focus:ring-2 focus:ring-orange-500/40"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-stone-200">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-medium text-stone-700 bg-stone-100 hover:bg-stone-200 rounded-lg transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-2 text-xs font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors disabled:opacity-50"
                >
                  {submitting ? 'A guardar...' : 'Guardar Produto'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};