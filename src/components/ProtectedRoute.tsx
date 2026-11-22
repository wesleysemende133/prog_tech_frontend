import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import type { Role } from '../api/types';
import { useAuth } from '../auth/AuthContext';

export default function ProtectedRoute({ roles, children }: { roles?: Role[]; children: ReactNode }) {
  const { session } = useAuth();
  const location = useLocation();

  if (!session) return <Navigate to="/entrar" state={{ from: location.pathname }} replace />;
  if (roles && !roles.includes(session.role)) {
    return (
      <section className="narrow">
        <h1>Sem permissão</h1>
        <p>A sua conta não tem acesso a esta página. Para vender, crie uma conta de vendedor.</p>
      </section>
    );
  }
  return <>{children}</>;
}
