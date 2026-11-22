import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="empty">
      <h1>Página não encontrada</h1>
      <p>O endereço não existe ou foi movido.</p>
      <Link className="btn primary" to="/loja">
        Ir para a loja
      </Link>
    </section>
  );
}
