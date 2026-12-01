import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [department, setDepartment] = useState('all');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Redireciona para a página de produtos (/catalog) com os parâmetros de pesquisa e categoria
    const params = new URLSearchParams();
    if (searchQuery.trim()) {
      params.set('q', searchQuery.trim());
    }
    if (department !== 'all') {
      params.set('cat', department);
    }
    navigate(`/catalog?${params.toString()}`);
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-stone-50/95 backdrop-blur-md border-b border-stone-200/80 shadow-xs">
      {/* 1. Meta Bar Superior (Suave e Confortável) */}
      <div className="bg-stone-900 text-stone-300 text-[11px] border-b border-stone-800 px-4 sm:px-6 lg:px-8 py-1.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-orange-500" />
            <span className="font-medium text-stone-100">ProgTech Store Hub</span>
            <span className="text-stone-600">|</span>
            <span className="text-stone-400">Maputo & Matola</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-stone-300">Moeda: <strong className="text-white">MZN (MT)</strong></span>
          </div>
        </div>
      </div>

      {/* 2. Header Principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
        
        {/* Logótipo / Marca PT */}
        <Link to="/" className="flex items-center gap-3 group shrink-0">
          <div className="w-10 h-10 bg-stone-900 group-hover:bg-orange-600 transition-colors rounded-lg flex items-center justify-center font-bold text-white shadow-sm">
            PT
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-stone-900 text-base tracking-tight flex items-center gap-1 leading-none">
              ProgTech <span className="text-orange-600 font-semibold">Store</span>
            </span>
            <span className="text-[10px] text-stone-500 uppercase tracking-widest mt-1">
              Comércio Digital
            </span>
          </div>
        </Link>

        {/* Barra de Pesquisa com Filtro que Redireciona para /catalog */}
        <form onSubmit={handleSearch} className="hidden lg:flex flex-1 max-w-xl items-center bg-white border border-stone-200 rounded-lg overflow-hidden focus-within:border-orange-500 transition-colors shadow-2xs">
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            aria-label="Selecionar categoria de produtos"
            className="bg-stone-100 text-stone-700 text-xs font-medium px-3 py-2.5 border-r border-stone-200 focus:outline-none cursor-pointer"
          >
            <option value="all">Todas</option>
            <option value="tech">Tech</option>
            <option value="fashion">Moda</option>
          </select>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Pesquisar produtos..."
            className="flex-1 px-4 py-2.5 text-xs text-stone-900 placeholder:text-stone-400 bg-transparent focus:outline-none"
          />
          <button
            type="submit"
            className="bg-stone-900 hover:bg-stone-800 text-white font-semibold px-5 py-2.5 text-xs transition-colors"
          >
            Pesquisar
          </button>
        </form>

        {/* Carrinho & Ações */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/cart"
            className="relative flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white hover:bg-stone-100 border border-stone-200 text-stone-800 transition-colors text-xs font-semibold shadow-2xs"
          >
            <svg className="w-4 h-4 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <span>Carrinho</span>
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-orange-600 text-white font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center shadow-sm">
                {totalItems}
              </span>
            )}
          </Link>

          {user ? (
            <div className="flex items-center gap-3 pl-3 border-l border-stone-200">
              <div className="hidden sm:block text-right">
                <span className="text-xs font-bold text-stone-900 block leading-none">
                  {user.name}
                </span>
                <span className="text-[10px] text-orange-600 font-bold uppercase tracking-wider mt-0.5 block">
                  {user.role}
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="px-3 py-1.5 text-xs font-medium rounded-lg border border-stone-200 bg-white text-stone-700 hover:bg-stone-100 transition-colors"
              >
                Sair
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="px-3.5 py-1.5 text-xs font-semibold text-stone-700 hover:text-stone-900 transition-colors"
              >
                Entrar
              </Link>
              <Link
                to="/register"
                className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-stone-900 hover:bg-stone-800 text-white shadow-sm transition-colors"
              >
                Criar Conta
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* 3. Barra de Rotas Suave */}
      <div className="bg-stone-100 border-t border-stone-200/80 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between h-10 text-xs font-medium">
          <nav className="flex items-center gap-3">
            <Link
              to="/"
              className={`px-3 py-1 rounded-md transition-colors ${
                isActive('/') ? 'bg-stone-200 text-stone-900 font-bold' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Início
            </Link>

            <Link
              to="/catalog"
              className={`px-3 py-1 rounded-md transition-colors ${
                isActive('/catalog') ? 'bg-stone-200 text-stone-900 font-bold' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Produtos
            </Link>

            {user?.role === 'SELLER' && (
              <Link
                to="/seller/products"
                className={`px-3 py-1 rounded-md transition-colors ${
                  isActive('/seller/products') ? 'bg-stone-200 text-stone-900 font-bold' : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                Gerir Produtos
              </Link>
            )}

            {user?.role === 'DELIVERY' && (
              <Link
                to="/delivery/orders"
                className={`px-3 py-1 rounded-md transition-colors ${
                  isActive('/delivery/orders') ? 'bg-stone-200 text-stone-900 font-bold' : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                Entregas
              </Link>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};