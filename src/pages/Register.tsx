import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { useNotification } from '../context/NotificationContext';
import { getApiErrorMessage } from '../utils/formatters';

type UserRole = 'CUSTOMER' | 'SELLER' | 'DELIVERY';

interface RoleOption {
  id: UserRole;
  title: string;
  description: string;
  badge: string;
  headline: string;
  subtitle: string;
  image: string;
  icon: React.ReactNode;
}

const ROLE_OPTIONS: RoleOption[] = [
  {
    id: 'CUSTOMER',
    title: 'Cliente',
    description: 'Explorar produtos e pedir com entrega ao domicílio',
    badge: 'Experiência de Compra',
    headline: 'Tudo o que precisas, entregue à tua porta.',
    subtitle: 'Navegue pelo catálogo completo da ProgTech Store no conforto da sua casa, escolha artigos de tecnologia e receba com total comodidade em Maputo e Matola.',
    image: 'https://i.pinimg.com/736x/40/a7/9b/40a79b7445dc306e7b8cbb1d8ebfe893.jpg',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
    ),
  },
  {
    id: 'SELLER',
    title: 'Vendedor',
    description: 'Publicar produtos e gerir vendas na loja',
    badge: 'Portal do Vendedor',
    headline: 'Expanda o seu negócio no digital.',
    subtitle: 'Publique os seus produtos, gire o seu stock em tempo real e alcance centenas de clientes diariamente na nossa plataforma de comércio.',
    image: 'https://i.pinimg.com/736x/b0/87/b0/b087b0a44c2cedbf5ee1b6c82975dfc8.jpg',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    id: 'DELIVERY',
    title: 'Entregador',
    description: 'Aceitar rotas e realizar entregas na cidade',
    badge: 'Logística & Distribuição',
    headline: 'Faça parte da nossa rota de entregas.',
    subtitle: 'Aceite pedidos de entrega em Maputo e Matola, otimize os seus trajetos e colabore diretamente com a nossa rede de vendedores.',
    image: 'https://i.pinimg.com/736x/12/44/3f/12443f9911759fead64f61aa4d8f66f7.jpg',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
      </svg>
    ),
  },
];

export const Register: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<UserRole>('CUSTOMER');
  const [loading, setLoading] = useState(false);

  const { notify } = useNotification();
  const navigate = useNavigate();

  const currentRoleData = ROLE_OPTIONS.find((r) => r.id === role) || ROLE_OPTIONS[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post('/api/auth/register', {
        name,
        email,
        password,
        role,
      });

      notify('Conta criada com sucesso! Faça login para continuar.', 'success');
      navigate('/login');
    } catch (err) {
      notify(getApiErrorMessage(err, 'Erro ao criar conta.'), 'error');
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

      {/* Lado Esquerdo: Formulário de Registo (7 colunas) */}
      <div className="lg:col-span-7 bg-stone-50 px-6 sm:px-16 lg:px-24 py-20 flex flex-col justify-center">
        <div className="max-w-xl w-full mx-auto space-y-6">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-orange-600 bg-orange-50 px-2.5 py-1 rounded-md border border-orange-100">
              ProgTech Store Hub
            </span>
            <h1 className="text-3xl font-extrabold text-stone-900 tracking-tight mt-2">Criar Nova Conta</h1>
            <p className="text-xs text-stone-500 mt-1">
              Preencha os dados abaixo para se juntar à nossa plataforma de comércio digital.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Seleção de Perfil */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-600 mb-2">
                1. Selecione o seu perfil
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {ROLE_OPTIONS.map((option) => {
                  const isSelected = role === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setRole(option.id)}
                      className={`relative flex flex-col items-start text-left p-3.5 rounded-xl border transition-all duration-200 ${
                        isSelected
                          ? 'border-orange-600 bg-orange-50/40 ring-1 ring-orange-500/20'
                          : 'border-stone-200 bg-white hover:border-stone-300'
                      }`}
                    >
                      <div
                        className={`p-2 rounded-lg mb-2 transition-colors ${
                          isSelected
                            ? 'bg-orange-600 text-white'
                            : 'bg-stone-100 text-stone-700'
                        }`}
                      >
                        {option.icon}
                      </div>
                      <span
                        className={`text-xs font-bold ${
                          isSelected ? 'text-stone-900' : 'text-stone-800'
                        }`}
                      >
                        {option.title}
                      </span>
                      <span className="text-[10px] leading-tight text-stone-500 mt-1 line-clamp-2">
                        {option.description}
                      </span>

                      {isSelected && (
                        <span className="absolute top-3 right-3 w-2 h-2 rounded-full bg-orange-600" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <hr className="border-stone-200/80 my-2" />

            {/* Dados Pessoais */}
            <div className="space-y-3.5">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-600">
                2. Os seus dados
              </label>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Nome Completo
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: Wesley Semende"
                  className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl text-xs text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-orange-500/40 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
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
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Palavra-passe
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Mínimo 6 caracteres"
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
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-stone-900 hover:bg-stone-800 active:bg-stone-950 text-white py-3.5 rounded-xl text-xs font-semibold shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-3"
            >
              {loading
                ? 'A criar a sua conta...'
                : `Criar conta como ${currentRoleData.title}`}
            </button>
          </form>

          <p className="text-xs text-center text-stone-500 mt-6">
            Já tem uma conta registada?{' '}
            <Link to="/login" className="text-orange-600 font-bold hover:underline">
              Iniciar sessão
            </Link>
          </p>
        </div>
      </div>

      {/* Lado Direito: Hero Banner Dinâmico com Imagem por Perfil (5 colunas) */}
      <div className="lg:col-span-5 bg-stone-900 text-white px-8 sm:px-16 py-20 flex flex-col justify-between relative overflow-hidden">
        
        {/* Imagem de Fundo Dinâmica com Transição Suave */}
        <div className="absolute inset-0 z-0">
          <img
            key={currentRoleData.id}
            src={currentRoleData.image}
            alt={currentRoleData.title}
            className="w-full h-full object-cover object-center opacity-35 transform scale-105 transition-all duration-700 ease-in-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/85 to-stone-950/70" />
        </div>

        <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-orange-600/20 rounded-full blur-3xl pointer-events-none z-10" />
        
        {/* Conteúdo Dinâmico do Banner */}
        <div className="relative z-20 space-y-4 max-w-lg">
          <span className="inline-block px-3 py-1 rounded-full bg-orange-500/20 border border-orange-400/30 text-orange-300 text-[10px] font-semibold tracking-wider uppercase backdrop-blur-md">
            {currentRoleData.badge}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-snug transition-all duration-300">
            {currentRoleData.headline}
          </h2>
          <p className="text-xs sm:text-sm text-stone-300 leading-relaxed transition-all duration-300">
            {currentRoleData.subtitle}
          </p>
        </div>

        {/* Vantagens Dinâmicas / Info */}
        <div className="relative z-20 pt-12 border-t border-stone-800/80 space-y-5 max-w-lg">
          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-full bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 text-xs font-bold shrink-0 mt-0.5">
              ✓
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">Acesso Imediato à Plataforma</h4>
              <p className="text-[11px] text-stone-400 mt-0.5">Ferramentas adaptadas e otimizadas para o seu perfil em Moçambique.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-full bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 text-xs font-bold shrink-0 mt-0.5">
              ✓
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">Segurança & Confiabilidade</h4>
              <p className="text-[11px] text-stone-400 mt-0.5">Autenticação protegida e dados encriptados de ponta a ponta.</p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};