import React, { useState } from 'react';
import { Product } from '../api/types';
import { useCart } from '../context/CartContext';
import { useNotification } from '../context/NotificationContext';
import { formatMoney } from '../utils/money';

export const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const { addToCart } = useCart();
  const { notify } = useNotification();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product, 1);
    notify(`"${product.name}" adicionado ao carrinho.`, 'success');
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  const outOfStock = product.stock <= 0;

  return (
    <div className="group bg-white rounded-lg border border-stone-200 overflow-hidden hover:shadow-lg transition-all duration-200 flex flex-col">
      {/* Imagem do Produto */}
      <div className="relative aspect-[4/3] bg-stone-100 overflow-hidden">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-stone-400 bg-stone-100">
            <svg className="w-8 h-8 mb-1 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
            <span className="text-xs font-medium">Sem imagem</span>
          </div>
        )}

        {/* Etiqueta de Stock */}
        <div className="absolute top-2.5 left-2.5">
          {outOfStock ? (
            <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-stone-900 text-white rounded">
              Esgotado
            </span>
          ) : (
            <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-white/90 text-stone-900 rounded shadow-sm">
              Disponível
            </span>
          )}
        </div>
      </div>

      {/* Detalhes e Ação */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-semibold text-stone-900 text-sm leading-snug group-hover:text-orange-600 transition-colors line-clamp-1">
            {product.name}
          </h3>
          <p className="text-xs text-stone-500 mt-1 line-clamp-2 leading-relaxed">
            {product.description || 'Produto selecionado com garantia de qualidade.'}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-stone-100">
          <div className="flex items-center justify-between mb-3">
            <div>
              <span className="text-[10px] uppercase tracking-wider text-stone-400 block font-medium">
                Preço
              </span>
              <span className="text-base font-bold text-stone-900">
                {formatMoney(product.priceCents)}
              </span>
            </div>
            <span className="text-xs text-stone-500 font-medium">
              Stock: {product.stock}
            </span>
          </div>

          <button
            onClick={handleAdd}
            disabled={outOfStock}
            className={`w-full py-2.5 rounded-md text-xs font-semibold transition-all duration-150 flex items-center justify-center gap-2 ${
              outOfStock
                ? 'bg-stone-100 text-stone-400 cursor-not-allowed'
                : added
                ? 'bg-emerald-600 text-white'
                : 'bg-stone-900 hover:bg-stone-800 text-white shadow-sm'
            }`}
          >
            {added ? 'Adicionado' : outOfStock ? 'Indisponível' : 'Adicionar ao Carrinho'}
          </button>
        </div>
      </div>
    </div>
  );
};