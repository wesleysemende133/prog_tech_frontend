import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/endpoints';
import type { Product } from '../api/types';
import Art, { artForCategory } from '../components/Art';
import Icon from '../components/Icons';
import ProductCard from '../components/ProductCard';
import { BENEFITS, CONTACT, DEMO_PRODUCTS, FAQ } from '../content/landing';
import { CATEGORIES, categoryLabel } from '../lib/categories';
import { COMPANY, STORE_NAME } from '../lib/config';

const WHATSAPP = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(`Olá! Preciso de ajuda na ${STORE_NAME}.`)}`;

export default function Landing() {
  const [products, setProducts] = useState<Product[] | null>(null);

  useEffect(() => {
    const ctrl = new AbortController();
    api
      .listProducts({ limit: 8 }, ctrl.signal)
      .then(setProducts)
      .catch(() => {
        if (!ctrl.signal.aborted) setProducts([]);
      });
    return () => ctrl.abort();
  }, []);

  const hasProducts = !!products && products.length > 0;

  return (
    <>
      {/* ---------- Herói ---------- */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1>Tecnologia que simplifica o seu dia a dia</h1>
            <p className="lead">
              Telemóveis, acessórios, áudio e computadores escolhidos pela {COMPANY}, com entrega ao domicílio e apoio em português.
            </p>
            <div className="hero-cta">
              <Link to="/loja" className="btn primary lg">Explorar a loja</Link>
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn line lg">
                <Icon name="chat" size={18} /> Falar no WhatsApp
              </a>
            </div>
            <ul className="ticks">
              <li><Icon name="check" size={18} /> Preços em meticais</li>
              <li><Icon name="check" size={18} /> Pedidos acompanhados online</li>
              <li><Icon name="check" size={18} /> Vendedores verificados</li>
            </ul>
          </div>

          <div className="hero-visual">
            <div className="hero-panel" />
            <div className="hero-sun" />
            <Art kind="watch" className="hero-watch" />
            <Art kind="audio" className="hero-buds" />
            <Art kind="phone" className="hero-phone" />
            <div className="float float-a">
              <span className="float-ic"><Icon name="truck" /></span>
              <div><strong>Entrega ao domicílio</strong><span>Acompanhe em “Pedidos”</span></div>
            </div>
            <div className="float float-b">
              <span className="float-ic sun"><Icon name="shield" /></span>
              <div><strong>Compra segura</strong><span>Total confirmado antes de pagar</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Vantagens ---------- */}
      <section className="section tight">
        <div className="wrap">
          <div className="benefits">
            {BENEFITS.map((b) => (
              <div className="benefit" key={b.title}>
                <span className="benefit-ic"><Icon name={b.icon} size={22} /></span>
                <div>
                  <h3>{b.title}</h3>
                  <p>{b.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Categorias ---------- */}
      <section className="section" id="categorias">
        <div className="wrap">
          <div className="section-head">
            <h2>Compre por categoria</h2>
            <Link to="/loja" className="more">Ver toda a loja</Link>
          </div>
          <div className="cats">
            {CATEGORIES.map((c) => (
              <Link to={`/loja?category=${c.value}`} className="cat" key={c.value}>
                <Art kind={artForCategory(c.value)} />
                <span className="cat-foot">
                  {c.label}
                  <span className="cat-go"><Icon name="arrow" size={16} /></span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Destaques ---------- */}
      <section className="section tight">
        <div className="wrap">
          <div className="section-head">
            <h2>Novidades na loja</h2>
            <Link to="/loja" className="more">Ver todos</Link>
          </div>
          {products === null ? (
            <p className="muted">A carregar produtos…</p>
          ) : hasProducts ? (
            <div className="pgrid">
              {products.slice(0, 8).map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <div className="pgrid">
              {DEMO_PRODUCTS.map((p) => (
                <article className="pcard" key={p.name}>
                  <Link to="/loja" className="pcard-link">
                    <div className="pcard-tile">
                      <div className="thumb art"><Art kind={artForCategory(p.category)} /></div>
                      <span className="tag">Em breve</span>
                    </div>
                    <h3>{p.name}</h3>
                    <p className="pcard-cat">{categoryLabel(p.category)}</p>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ---------- Faixa promocional ---------- */}
      <section className="section tight">
        <div className="wrap">
          <div className="banner">
            <div className="banner-copy">
              <h2>Carregue, proteja e ouça sem limites</h2>
              <p>Carregadores, cabos e auriculares para tirar o máximo do seu telemóvel.</p>
              <Link to="/loja?category=acessorios" className="btn sun lg">Ver acessórios</Link>
            </div>
            <div className="banner-art">
              <Art kind="charger" className="banner-a" />
              <Art kind="audio" className="banner-b" />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Sobre ---------- */}
      <section className="section" id="sobre">
        <div className="wrap about">
          <div className="about-visual">
            <Art kind="laptop" />
          </div>
          <div>
            <h2>Mais do que uma loja: uma empresa de tecnologia</h2>
            <p className="lead">
              A {COMPANY} desenvolve software e soluções digitais. A {STORE_NAME} é a nossa loja online, construída
              por quem percebe de tecnologia, para que comprar seja simples e seguro.
            </p>
            <ul className="ticks stack">
              <li><Icon name="check" size={18} /> Qualquer pessoa pode comprar, e vendedores podem publicar os seus produtos</li>
              <li><Icon name="check" size={18} /> Stock sempre atualizado, sem encomendas duplicadas</li>
              <li><Icon name="check" size={18} /> Equipa próxima para ajudar antes e depois da compra</li>
            </ul>
            <Link to="/criar-conta" className="btn dark lg">Criar conta</Link>
          </div>
        </div>
      </section>

      {/* ---------- Perguntas ---------- */}
      <section className="section tight" id="faq">
        <div className="wrap faq-grid">
          <div>
            <h2>Perguntas frequentes</h2>
            <p className="muted">Não encontrou a resposta? Fale connosco e ajudamos.</p>
          </div>
          <div className="faq">
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Chamada final ---------- */}
      <section className="section tight">
        <div className="wrap">
          <div className="cta">
            <div>
              <h2>Precisa de ajuda a escolher?</h2>
              <p>A nossa equipa responde pelo WhatsApp e ajuda a encontrar o produto certo.</p>
            </div>
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn primary lg">
              <Icon name="chat" size={18} /> Abrir conversa
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
