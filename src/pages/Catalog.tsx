import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../api/client';
import { Product } from '../api/types';
import { ProductCard } from '../components/ProductCard';
import { useNotification } from '../context/NotificationContext';
import { getApiErrorMessage } from '../utils/formatters';

export const Catalog: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const { notify } = useNotification();

  // Obter filtros atuais do URL
  const queryParam = searchParams.get('q') || '';
  const categoryParam = searchParams.get('cat') || 'all';

  // Estados locais para os inputs de filtro na própria página
  const [search, setSearch] = useState(queryParam);
  const [department, setDepartment] = useState(categoryParam);

  // Sincronizar estados locais se o URL mudar (ex: pesquisa feita pelo Header)
  useEffect(() => {
    setSearch(queryParam);
    setDepartment(categoryParam);
  }, [queryParam, categoryParam]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get<Product[]>('/api/products');
        setProducts(res.data);
      } catch (err) {
        notify(getApiErrorMessage(err, 'Erro ao carregar o catálogo de produtos.'), 'error');
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [notify]);

  // Filtrar produtos com base no termo de pesquisa e categoria do URL/estado
  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(queryParam.toLowerCase()) ||
      (p.description && p.description.toLowerCase().includes(queryParam.toLowerCase()));

    // Exemplo de lógica de categoria (ajusta se a tua API usar outra propriedade para categoria)
    const matchesCategory =
      categoryParam === 'all' || 
      (p.category && p.category.toLowerCase() === categoryParam.toLowerCase());

    return matchesSearch && matchesCategory;
  });

  const handleFilterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search.trim()) params.set('q', search.trim());
    if (department !== 'all') params.set('cat', department);
    setSearchParams(params);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Cabeçalho e Filtros Avançados na Página */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-stone-200 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-stone-900 tracking-tight">Catálogo de Produtos</h1>
          <p className="text-xs text-stone-500 mt-1">
            Explora todos os artigos disponíveis com entrega rápida em Maputo & Matola.
          </p>
        </div>

        {/* Formulário de Filtro Interno */}
        <form onSubmit={handleFilterSubmit} className="flex items-center gap-2 w-full md:w-auto">
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            aria-label="Selecionar categoria de produtos"
            className="bg-white text-stone-700 text-xs font-medium px-3 py-2.5 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-orange-500/40 cursor-pointer"
          >
            <option value="all">Todas as Categorias</option>
            <option value="tech">Tech</option>
            <option value="fashion">Moda</option>
          </select>

          <div className="relative flex-1 md:w-72">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filtrar produtos..."
              className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-white border border-stone-200 text-stone-900 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-orange-500/40"
            />
            <svg
              className="w-4 h-4 text-stone-400 absolute left-3 top-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          <button
            type="submit"
            className="bg-stone-900 hover:bg-stone-800 text-white font-semibold px-4 py-2.5 rounded-lg text-xs transition-colors shrink-0"
          >
            Filtrar
          </button>
        </form>
      </div>

      {/* Grelha de Produtos */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-white rounded-lg h-72 animate-pulse border border-stone-200/60" />
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-lg border border-stone-200 shadow-xs">
          <p className="text-stone-700 font-semibold text-sm">Nenhum produto encontrado para os filtros selecionados.</p>
          <p className="text-xs text-stone-400 mt-1">Tenta limpar a pesquisa ou escolher outra categoria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};