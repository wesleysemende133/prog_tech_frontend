import { useEffect, useState, type FormEvent } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { useCart } from '../cart/CartContext';
import { CONTACT } from '../content/landing';
import { CATEGORIES } from '../lib/categories';
import { COMPANY, STORE_NAME } from '../lib/config';
import Icon from './Icons';
import Logo from './Logo';

export default function Layout() {
  const { session, logout } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [params] = useSearchParams();
  const [q, setQ] = useState(params.get('q') ?? '');
  const [open, setOpen] = useState(false);

  useEffect(() => setQ(params.get('q') ?? ''), [params]);

  // Navegação para âncoras (#sobre, #faq...) e regresso ao topo ao mudar de página.
  useEffect(() => {
    setOpen(false);
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
    else window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  function search(e: FormEvent) {
    e.preventDefault();
    navigate(q.trim() ? `/loja?q=${encodeURIComponent(q.trim())}` : '/loja');
  }

  const canSell = session?.role === 'seller' || session?.role === 'admin';

  return (
    <>
      <div className="announce">
        <div className="wrap">
          <span>Entrega ao domicílio e apoio em português</span>
          <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noreferrer">
            Fale connosco no WhatsApp
          </a>
        </div>
      </div>

      <header className="hdr">
        <div className="wrap hdr-row">
          <Link to="/" aria-label={`${STORE_NAME}, página inicial`}>
            <Logo />
          </Link>

          <nav className={`nav${open ? ' open' : ''}`} aria-label="Principal">
            <NavLink to="/" end>Início</NavLink>
            <NavLink to="/loja">Loja</NavLink>
            <Link to="/#sobre">Sobre nós</Link>
            <Link to="/#faq">Perguntas</Link>
            {canSell && <NavLink to="/vender">Vender</NavLink>}
            {session && <NavLink to="/pedidos">Pedidos</NavLink>}
          </nav>

          <form className="hsearch" role="search" onSubmit={search}>
            <Icon name="search" size={18} />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Pesquisar produtos" aria-label="Pesquisar produtos" />
          </form>

          <div className="hactions">
            {session ? (
              <button className="iconbtn" onClick={logout} aria-label="Terminar sessão" title="Terminar sessão">
                <Icon name="user" />
              </button>
            ) : (
              <Link className="iconbtn" to="/entrar" aria-label="Entrar" title="Entrar">
                <Icon name="user" />
              </Link>
            )}
            <Link className="iconbtn" to="/carrinho" aria-label={`Carrinho, ${count} artigos`}>
              <Icon name="bag" />
              {count > 0 && <span className="badge">{count}</span>}
            </Link>
            <button className="iconbtn menubtn" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Menu">
              <Icon name={open ? 'close' : 'menu'} />
            </button>
          </div>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="footer" id="contacto">
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <Logo light />
              <p className="footer-about">
                Telemóveis, acessórios, áudio e computadores, escolhidos para o seu dia a dia. Uma loja da {COMPANY}.
              </p>
            </div>
            <div>
              <h4>Loja</h4>
              <ul>
                <li><Link to="/loja">Todos os produtos</Link></li>
                {CATEGORIES.map((c) => (
                  <li key={c.value}><Link to={`/loja?category=${c.value}`}>{c.label}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Empresa</h4>
              <ul>
                <li><Link to="/#sobre">Sobre a {COMPANY}</Link></li>
                <li><Link to="/#faq">Perguntas frequentes</Link></li>
                <li><Link to="/criar-conta">Vender connosco</Link></li>
                <li><Link to="/pedidos">Os meus pedidos</Link></li>
              </ul>
            </div>
            <div>
              <h4>Contacto</h4>
              <ul className="contact">
                <li><Icon name="phone" size={16} /> {CONTACT.phoneLabel}</li>
                <li><Icon name="mail" size={16} /> {CONTACT.email}</li>
                <li><Icon name="pin" size={16} /> {CONTACT.address}</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} {STORE_NAME}. Todos os direitos reservados.</span>
            <span>Desenvolvido por <strong>{COMPANY}</strong></span>
          </div>
        </div>
      </footer>
    </>
  );
}
