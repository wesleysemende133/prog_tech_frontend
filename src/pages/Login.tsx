import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { AuthResponse, User } from '../api/types';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { getApiErrorMessage } from '../utils/formatters';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const { notify } = useNotification();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await api.post<AuthResponse>('/api/auth/login', { email, password });
      const { token, username, roles } = response.data;

      const primaryRole = (roles?.[0]?.replace('ROLE_', '') || 'CUSTOMER') as User['role'];
      login(token, {
        id: 0,
        name: username || email.split('@')[0],
        email,
        role: primaryRole,
      });

      notify('Sessão iniciada com sucesso!', 'success');
      navigate(primaryRole === 'DELIVERY' ? '/deliveries' : '/');
    } catch (err) {
      notify(getApiErrorMessage(err, 'Credenciais inválidas. Tente novamente.'), 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-screen min-h-screen bg-stone-50 grid grid-cols-1 lg:grid-cols-12 overflow-x-hidden relative">
      
      {/* Botão de Voltar ao Início no Canto Superior Esquerdo */}
      <div className="absolute top-6 left-6 z-30">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/95 hover:bg-stone-100 border border-stone-200 text-stone-800 text-xs font-semibold shadow-sm backdrop-blur-md transition-colors"
        >
          <svg className="w-4 h-4 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>Voltar ao Início</span>
        </Link>
      </div>

      {/* Lado Esquerdo: Formulário de Login (7 colunas) */}
      <div className="lg:col-span-7 bg-stone-50 px-6 sm:px-16 lg:px-24 py-20 flex flex-col justify-center">
        <div className="max-w-md w-full mx-auto space-y-6">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-orange-600 bg-orange-50 px-2.5 py-1 rounded-md border border-orange-100">
              ProgTech Store Hub
            </span>
            <h1 className="text-3xl font-extrabold text-stone-900 tracking-tight mt-2">
              Bem-vindo de volta
            </h1>
            <p className="text-xs text-stone-500 mt-1">
              Inicie sessão para continuar as suas compras, acompanhar encomendas ou gerir a sua loja.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="exemplo@progtech.co.mz"
                className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl text-xs text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-orange-500/40 transition"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-stone-700">
                  Palavra-passe
                </label>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 pr-14 bg-white border border-stone-200 rounded-xl text-xs text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-orange-500/40 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-stone-400 hover:text-stone-600 text-xs font-medium"
                >
                  {showPassword ? 'Ocultar' : 'Mostrar'}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-stone-900 hover:bg-stone-800 active:bg-stone-950 text-white py-3.5 rounded-xl text-xs font-semibold shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-2"
            >
              {loading ? 'A iniciar sessão...' : 'Entrar na Conta'}
            </button>
          </form>

          <div className="pt-4 border-t border-stone-200/80 text-center">
            <p className="text-xs text-stone-500">
              Ainda não tem uma conta na ProgTech Store?{' '}
              <Link to="/register" className="text-orange-600 font-bold hover:underline">
                Criar conta gratuitamente
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Lado Direito: Hero Banner Publicitário (5 colunas) */}
      <div className="lg:col-span-5 bg-stone-900 text-white px-8 sm:px-16 py-20 flex flex-col justify-between relative overflow-hidden">
        
        {/* Imagem de Fundo */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://i.pinimg.com/1200x/a7/15/9b/a7159b30564408548d04194f9244cb22.jpg"
            alt="Ofertas Exclusivas ProgTech Store"
            className="w-full h-full object-cover object-center opacity-40 transform scale-105 transition-all duration-700 ease-in-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/80 to-stone-950/65" />
        </div>

        <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-orange-600/20 rounded-full blur-3xl pointer-events-none z-10" />

        {/* Chamada Publicitária Principal */}
        <div className="relative z-20 space-y-4 max-w-lg">
          <span className="inline-block px-3 py-1 rounded-full bg-orange-500/20 border border-orange-400/30 text-orange-300 text-[10px] font-semibold tracking-wider uppercase backdrop-blur-md">
            Ofertas & Novidades Exclusivas
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-snug">
            A tecnologia que desejas, aos melhores preços do mercado.
          </h2>
          <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
            Entre agora para desbloquear promoções exclusivas, acompanhar os seus pedidos em tempo real e receber os últimos lançamentos diretamente em sua casa em Maputo e Matola.
          </p>
        </div>

        {/* Destaques / Incentivos à Compra */}
        <div className="relative z-20 pt-12 border-t border-stone-800/80 space-y-5 max-w-lg">
          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-full bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 text-xs font-bold shrink-0 mt-0.5">
              ★
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">Produtos Originais & Garantia</h4>
              <p className="text-[11px] text-stone-400 mt-0.5">
                Smartphones, acessórios e gadgets selecionados com qualidade comprovada.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-full bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 text-xs font-bold shrink-0 mt-0.5">
              ⚡
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">Entrega Rápida ao Domicílio</h4>
              <p className="text-[11px] text-stone-400 mt-0.5">
                Compre com poucos cliques e receba no conforto do seu sofá sem complicações.
              </p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};