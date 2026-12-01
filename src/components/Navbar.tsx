import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export const Navbar: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const canViewDeliveries = user && ['DELIVERY', 'ADMIN', 'SELLER'].includes(user.role);

  return (
    <nav className="bg-slate-900 text-white shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold tracking-wide text-emerald-400">
          ProgTech Store
        </Link>

        <div className="flex items-center gap-6">
          <Link to="/" className="hover:text-emerald-300 transition text-sm font-medium">
            Catálogo
          </Link>

          {canViewDeliveries && (
            <Link to="/deliveries" className="hover:text-emerald-300 transition text-sm font-medium">
              Painel de Entregas
            </Link>
          )}

          <Link to="/cart" className="relative hover:text-emerald-300 transition text-sm font-medium flex items-center gap-1">
            Carrinho
            {totalItems > 0 && (
              <span className="bg-emerald-500 text-slate-950 font-bold rounded-full w-5 h-5 flex items-center justify-center text-xs">
                {totalItems}
              </span>
            )}
          </Link>

          {isAuthenticated ? (
            <div className="flex items-center gap-4 pl-4 border-l border-slate-700">
              <span className="text-xs text-slate-300 hidden sm:inline">Olá, {user?.name}</span>
              <button
                onClick={handleLogout}
                className="bg-red-600/80 hover:bg-red-600 text-white px-3 py-1.5 rounded text-xs font-semibold transition"
              >
                Sair
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 pl-4 border-l border-slate-700">
              <Link
                to="/login"
                className="text-xs font-semibold px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 transition"
              >
                Entrar
              </Link>
              <Link
                to="/register"
                className="text-xs font-semibold px-3 py-1.5 rounded bg-emerald-600 hover:bg-emerald-500 text-slate-950 transition"
              >
                Registar
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};