import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Art from './Art';
import Logo from './Logo';

export default function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  return (
    <div className="auth">
      <div className="auth-form">
        <Link to="/" className="auth-logo" aria-label="Voltar à página inicial">
          <Logo />
        </Link>
        <h1>{title}</h1>
        <p className="muted">{subtitle}</p>
        {children}
      </div>
      <aside className="auth-art">
        <Art kind="phone" className="auth-phone" />
        <p>A tecnologia que procura, num só lugar.</p>
      </aside>
    </div>
  );
}
