import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import type { Role } from '../api/types';
import { useAuth } from '../auth/AuthContext';
import AuthShell from '../components/AuthShell';
import { ErrorNote } from '../components/Notice';
import { errorMessage } from '../lib/errors';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<Role>('customer');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await register(name, email, password, role);
      navigate(role === 'seller' ? '/vender' : '/loja', { replace: true });
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthShell title="Criar conta" subtitle="Compre, venda e acompanhe tudo num só lugar.">
      <form onSubmit={submit} className="form">
        <div className="seg" role="radiogroup" aria-label="Como vai usar a loja?">
          <label className={role === 'customer' ? 'on' : ''}>
            <input type="radio" name="role" checked={role === 'customer'} onChange={() => setRole('customer')} />
            Quero comprar
          </label>
          <label className={role === 'seller' ? 'on' : ''}>
            <input type="radio" name="role" checked={role === 'seller'} onChange={() => setRole('seller')} />
            Quero vender
          </label>
        </div>
        <label>
          Nome
          <input value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" />
        </label>
        <label>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
        </label>
        <label>
          Palavra-passe (mínimo 8 caracteres)
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} minLength={8} required autoComplete="new-password" />
        </label>
        <ErrorNote message={error} />
        <button className="btn primary lg block" disabled={busy}>{busy ? 'A criar conta…' : 'Criar conta'}</button>
      </form>
      <p className="muted">
        Já tem conta? <Link to="/entrar">Entrar</Link>
      </p>
    </AuthShell>
  );
}
