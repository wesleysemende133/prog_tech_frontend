import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../api/client';
import { Product } from '../api/types';
import { ProductCard } from '../components/ProductCard';
import { useNotification } from '../context/NotificationContext';
import { getApiErrorMessage } from '../utils/formatters';

// Imagens de destaque do Hero (iPhone 18 Pro Black Titanium & Glacier)
const HERO_IMAGES = [
  'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/iphone-18-pro-finish-select-202609-6-9inch-black_AV2?wid=5120&hei=2880&fmt=webp&qlt=90&.v=ODB3TEdtbk8ybkd3clM3dWVML3VCYTBPcjFUQzN2eEEzbTlaeVZmVmk4T1cvVjg4Q2h4WWRjcFAyYlBrM0N1bDFpZXI3TzRVNFlCMkNIUFdtczRsaFE3b3pFWnhZZ2g0M0pRR0pEdHVSRUhOWndGa21oeDRMUFpMS1Q1YVdyV3ZiRUNGZi8yZjV6d2tBbXEwdzJkdFZR&traceId=1',
  'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/iphone-18-pro-finish-select-202609-6-9inch-glacier_AV1?wid=5120&hei=2880&fmt=webp&qlt=90&.v=ODB3TEdtbk8ybkd3clM3dWVML3VCYTBPcjFUQzN2eEEzbTlaeVZmVmk4TTdzK3pjaGNPMUNVb2FyeGNwUlBWK3kycG5rSmFSYlFlU3JVaTlXMmliMGdUMngwVnJycmY0WkN2ZnNvOUpFNFVnM3k2cUdVeUVhOXByN2RpeVpDdnIrK2xFc3NLNmhobkRlZURZbGFRZzJB&traceId=1',
  'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1600&auto=format&fit=crop'
];

export const Home: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [searchParams, setSearchParams] = useSearchParams();
  const { notify } = useNotification();

  const search = searchParams.get('search') || '';

  const setSearch = (val: string) => {
    if (val) {
      setSearchParams({ search: val });
    } else {
      setSearchParams({});
    }
  };

  // Rotação automática do Banner Hero
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get<Product[]>('/api/products');
        setProducts(res.data);
      } catch (err) {
        notify(getApiErrorMessage(err, 'Erro ao carregar os produtos.'), 'error');
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [notify]);

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    (p.description && p.description.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="w-full pb-16 space-y-10">
      {/* Hero Banner Full Screen */}
      <section className="relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] overflow-hidden bg-stone-950 text-white py-28 px-6 md:px-16 lg:px-24 shadow-2xl -mt-6">
        <div className="absolute inset-0 z-0">
          {HERO_IMAGES.map((img, index) => (
            <div
              key={img}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentImageIndex ? 'opacity-40 scale-105' : 'opacity-0 scale-100'
              } transform transition-transform duration-[6000ms]`}
            >
              <img src={img} alt="Destaque iPhone 18 Pro" className="w-full h-full object-cover" />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/90 to-stone-950/40" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-6">
            <span className="inline-block px-4 py-1.5 rounded-full bg-orange-500/20 border border-orange-400/30 text-orange-300 text-xs font-semibold tracking-wider uppercase backdrop-blur-md">
              Novo Lançamento • iPhone 18 Pro em Maputo & Matola
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
              Tudo o que precisas, entregue à tua porta com total confiança.
            </h1>
            <p className="text-stone-300 text-base md:text-lg leading-relaxed max-w-2xl">
              Explora o nosso catálogo completo, calcula a taxa exata de entrega através da tua localização e recebe os teus artigos favoritos.
            </p>

            <div className="pt-2 max-w-lg">
              <div className="relative">
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Pesquisar iPhone 18 Pro, telemóveis, acessórios..."
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/95 backdrop-blur-md text-stone-900 placeholder:text-stone-400 text-sm font-medium shadow-2xl focus:outline-none focus:ring-4 focus:ring-orange-500/40"
                />
                <svg className="w-5 h-5 text-stone-400 absolute left-4 top-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Catálogo / Destaques */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <section>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-extrabold text-stone-900">Destaques da Loja</h2>
              <p className="text-xs text-stone-500 mt-0.5">
                {filteredProducts.length} produtos disponíveis
              </p>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl h-72 animate-pulse border border-stone-200/60" />
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-stone-200 shadow-sm">
              <p className="text-stone-700 font-semibold">Nenhum produto encontrado.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};