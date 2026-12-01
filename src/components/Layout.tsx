import React from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from './Header';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();

  // Verifica se a página atual é de autenticação (Register ou Login)
  const isAuthPage = location.pathname === '/register' || location.pathname === '/login';

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col font-sans text-stone-900 selection:bg-orange-500 selection:text-white">
      {/* O Header só aparece se NÃO estivermos na página de Registo ou Login */}
      {!isAuthPage && <Header />}

      <main className="flex-1 w-full flex flex-col">
        {children}
      </main>
    </div>
  );
};